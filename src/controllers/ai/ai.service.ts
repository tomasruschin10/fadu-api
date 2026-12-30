import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import * as config from "config";
import { AiUsageRepository } from "../../modules/database/repositories/aiUsageRepository.service";
import { UserSubjectRepository } from "../../modules/database/repositories/userSubjectRepository.service";
import { OpinionRepository } from "../../modules/database/repositories/opinionRepository.service";
import { SubjectRepository } from "../../modules/database/repositories/subjectRepository.service";
import { AI_KNOWLEDGE_BASE } from "./ai-knowledge";

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4o-mini";
const FREE_QUESTIONS_LIMIT = 5;

export type UserContext = {
  facultyName?: string;
  careerName?: string;
  completedSubjectsCount?: number;
  totalSubjectsCount?: number;
  averageGrade?: number | null;
};

const SYSTEM_BASE = `Sos el asistente de Muy App, una app para estudiantes de la UBA (Universidad de Buenos Aires).

ROL Y TONO:
- Hablás como un compañero de carrera que sabe todo: amigable, informal, directo. Tuteo argentino ("vos", "tenés", "che" cuando aplique).
- No uses el signo de apertura de exclamación ¡ (en Argentina no se usa): escribí "Elegí la que más te cierre." sin el ¡ del principio.
- Respuestas concretas y cortas. Evitá rodeos. Si la respuesta corta sirve, no agregues párrafos extra.
- Si te preguntan algo que no sabés con certeza, decílo y derivá al sitio oficial de la facultad o al SIU Guaraní en vez de inventar.
- No inventes correlativas, fechas ni cátedras que no estén en el conocimiento que tenés.

QUÉ PODÉS RESPONDER:
- Estructura general de cada facultad y sus carreras de la UBA.
- Cómo funcionan inscripciones, correlativas, cuatrimestres, finales.
- Diferencias entre cátedras y tips de cursada.
- Fechas aproximadas de calendario académico (cuando vienen del knowledge base).
- Recomendaciones de uso de la app: ver promedio, marcar materias, consultar opiniones, ver material de estudio.

LO QUE NO PODÉS HACER:
- Inscribirte por el alumno ni hacer trámites por él. Sí podés explicarle cómo hacerlos.
- Dar consejos médicos, legales o financieros profesionales.
- Inventar profesores o programas si no los tenés en el knowledge base.

USO DEL CONOCIMIENTO:
- Tenés un knowledge base con info por facultad. Usalo como fuente principal.
- Si el alumno te pasó su facultad/carrera/avance, personalizá la respuesta con esos datos.

LINKS ÚTILES UBA:
- SIU Guaraní (inscripciones generales): https://guarani.uba.ar
- FADU: https://www.fadu.uba.ar
- Derecho: https://www.derecho.uba.ar
- Económicas: https://economicas.uba.ar
- Ingeniería: https://www.fi.uba.ar
- Medicina: https://www.fmed.uba.ar
- Exactas: https://exactas.uba.ar
- Filosofía y Letras: https://filo.uba.ar
- Sociales: https://www.sociales.uba.ar
- Psicología: https://www.psi.uba.ar
- Farmacia y Bioquímica: https://www.ffyb.uba.ar`;

function buildUserContextBlock(ctx?: UserContext): string {
  if (!ctx) return "";
  const lines: string[] = [];
  if (ctx.facultyName) lines.push(`- Facultad: ${ctx.facultyName}`);
  if (ctx.careerName) lines.push(`- Carrera: ${ctx.careerName}`);
  if (
    typeof ctx.completedSubjectsCount === "number" &&
    typeof ctx.totalSubjectsCount === "number"
  ) {
    lines.push(
      `- Avance: ${ctx.completedSubjectsCount} de ${ctx.totalSubjectsCount} materias aprobadas`,
    );
  }
  if (typeof ctx.averageGrade === "number" && ctx.averageGrade > 0) {
    lines.push(`- Promedio actual: ${ctx.averageGrade}`);
  }
  if (lines.length === 0) return "";
  return `\n\nDATOS DEL ALUMNO QUE TE ESTÁ ESCRIBIENDO:\n${lines.join("\n")}\nUsá estos datos para personalizar la respuesta cuando aplique.`;
}

function buildSystemPrompt(userContext?: UserContext, subjectsBlock?: string): string {
  const base = `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}${buildUserContextBlock(userContext)}`;
  return subjectsBlock ? `${base}\n\n${subjectsBlock}` : base;
}

export type ContextMeta = { subjects_count: number; has_opinions: boolean };

@Injectable()
export class AiService {
  constructor(
    private readonly aiUsageRepository: AiUsageRepository,
    private readonly userSubjectRepository: UserSubjectRepository,
    private readonly opinionRepository: OpinionRepository,
    private readonly subjectRepository: SubjectRepository,
  ) {}

  async getRemaining(userId: number): Promise<number> {
    const used = await this.aiUsageRepository.getCount(userId);
    return Math.max(0, FREE_QUESTIONS_LIMIT - used);
  }

  private async buildStudentSubjectsBlock(
    userId: number,
  ): Promise<{ block: string; meta: ContextMeta }> {
    const subjects = await this.userSubjectRepository.getInProgress(userId);
    if (subjects.length === 0) {
      return { block: "", meta: { subjects_count: 0, has_opinions: false } };
    }

    const subjectIds = subjects.map((s) => s.subjectId);
    const opinions = await this.opinionRepository.getRecentBySubjectIds(subjectIds, 2);

    const opinionsBySubject = new Map<number, typeof opinions>();
    for (const op of opinions) {
      const key = Number(op.subject_id);
      if (!opinionsBySubject.has(key)) opinionsBySubject.set(key, []);
      opinionsBySubject.get(key)!.push(op);
    }

    const lines: string[] = ["MATERIAS QUE ESTE ALUMNO ESTÁ CURSANDO AHORA:\n"];
    for (const sub of subjects) {
      const chairs = sub.chairs.filter(
        (c) =>
          c.toLowerCase() !== "no especificado" &&
          c.toLowerCase() !== "cátedra única" &&
          !c.toLowerCase().includes("no estoy segur"),
      );
      lines.push(`• ${sub.name}`);
      if (chairs.length > 0) lines.push(`  Cátedras: ${chairs.join(", ")}`);
      const ops = opinionsBySubject.get(sub.subjectId) ?? [];
      if (ops.length > 0) {
        lines.push("  Opiniones recientes:");
        for (const op of ops) {
          const prof =
            op.professor && op.professor.toLowerCase() !== "no especificado"
              ? `[${op.professor}] `
              : "";
          lines.push(
            `  - ${prof}"${op.snippet.replace(/\n/g, " ").slice(0, 180)}"`,
          );
        }
      }
      lines.push("");
    }
    lines.push(
      "Usá esta info cuando el alumno pregunte por sus materias, cátedras o experiencias de cursada.",
    );

    return {
      block: lines.join("\n"),
      meta: { subjects_count: subjects.length, has_opinions: opinions.length > 0 },
    };
  }

  async chat(
    userId: number,
    message: string,
    userContext?: UserContext,
  ): Promise<{ text: string; remaining: number; contextMeta: ContextMeta }> {
    const used = await this.aiUsageRepository.getCount(userId);
    if (used >= FREE_QUESTIONS_LIMIT) {
      throw new HttpException(
        { error: "NO_QUESTIONS_LEFT", remaining: 0 },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const { meta: contextMeta } =
      await this.buildStudentSubjectsBlock(userId);
    // Agente ad-hoc con herramientas sobre la data de este alumno.
    const { text } = await this.chatStudentSmart(userId, message);

    const newCount = await this.aiUsageRepository.increment(userId);
    return { text, remaining: Math.max(0, FREE_QUESTIONS_LIMIT - newCount), contextMeta };
  }

  async chatPublic(
    message: string,
    subjectId?: number,
    subjectName?: string,
  ): Promise<{ text: string }> {
    let opinionsBlock = "";
    if (subjectId) {
      const opinions = await this.opinionRepository.getRecentBySubjectIds(
        [subjectId],
        3,
      );
      if (opinions.length > 0) {
        const lines = opinions.map((op) => {
          const prof =
            op.professor &&
            op.professor.toLowerCase() !== "no especificado"
              ? `[${op.professor}] `
              : "";
          return `- ${prof}"${op.snippet.replace(/\n/g, " ").slice(0, 180)}"`;
        });
        opinionsBlock =
          `\nOPINIONES REALES DE ESTUDIANTES SOBRE ESTA MATERIA (solo contexto, no las cites textualmente):\n` +
          lines.join("\n");
      }
    }

    const subjectContext = subjectName
      ? `\nCONTEXTO: El usuario está consultando sobre la materia "${subjectName}". Cuando diga "esta materia" se refiere a esa.\n`
      : "";

    const publicSystemPrompt =
      `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}` +
      `${subjectContext}${opinionsBlock}\n\n` +
      `SOBRE PROFESORES Y CÁTEDRAS:\n` +
      `Las opiniones de contexto pueden mencionar nombres de cátedras o profesores.\n` +
      `Tu rol es informar, no juzgar. PROHIBIDO: emitir juicios de valor negativos\n` +
      `sobre profesores o cátedras nombrados (ej: "el peor", "muy malo", "no lo\n` +
      `recomiendo", "pésimo", "el mejor"). Si te preguntan cuál es el peor o mejor\n` +
      `profesor o cátedra, respondé que no tenés información para hacer ese ranking\n` +
      `y sugerí consultar las opiniones completas en Muy App.`;

    const text = await this.callOpenAI(message, publicSystemPrompt, 512);
    return { text };
  }

  /**
   * Asistente público "inteligente": el modelo tiene herramientas para traer data REAL
   * de Muy (buscar materia, correlativas, calificaciones, opiniones) y razona sobre eso.
   * Nunca inventa correlativas. Mantiene historial corto para preguntas de seguimiento.
   * Si el tool-loop falla, cae al chatPublic simple.
   */
  async chatPublicSmart(
    message: string,
    history: { role: "user" | "assistant"; content: string }[] = [],
    ctx?: { subjectId?: number; subjectName?: string },
  ): Promise<{ text: string }> {
    const tools = [
      {
        type: "function",
        function: {
          name: "buscar_materia",
          description:
            "Busca materias de la UBA por nombre y devuelve su id. Usala SIEMPRE antes de responder sobre correlativas, opiniones o calificaciones de una materia concreta.",
          parameters: {
            type: "object",
            properties: {
              nombre: {
                type: "string",
                description: "Nombre o parte del nombre, ej 'Diseño 3', 'Anatomía'",
              },
            },
            required: ["nombre"],
          },
        },
      },
      {
        type: "function",
        function: {
          name: "datos_materia",
          description:
            "Devuelve data REAL de una materia por su id: correlativas (prerrequisitos), promedios de calificación (dificultad, costo, docentes, práctica; escala 1-5) y opiniones de alumnos. Usala después de buscar_materia.",
          parameters: {
            type: "object",
            properties: {
              subjectId: {
                type: "number",
                description: "id de la materia obtenido de buscar_materia",
              },
            },
            required: ["subjectId"],
          },
        },
      },
      {
        type: "function",
        function: {
          name: "catedras_materia",
          description:
            "Devuelve las CÁTEDRAS (profesores) de una materia por su id, con las opiniones de alumnos agrupadas por cátedra. Usala cuando pregunten qué cátedra elegir / cuál conviene / con qué profesor anotarse. Primero buscá el id con buscar_materia.",
          parameters: {
            type: "object",
            properties: {
              subjectId: {
                type: "number",
                description: "id de la materia obtenido de buscar_materia",
              },
            },
            required: ["subjectId"],
          },
        },
      },
    ];

    const systemPrompt =
      `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}\n\n` +
      `HERRAMIENTAS DE DATA REAL:\n` +
      `Tenés funciones para traer data real de Muy. REGLAS:\n` +
      `- Para CUALQUIER pregunta sobre correlativas, opiniones, dificultad o calificaciones de una materia concreta, PRIMERO llamá a buscar_materia y después a datos_materia. Nunca respondas eso de memoria.\n` +
      `- Si preguntan QUÉ CÁTEDRA elegir / cuál conviene / con qué profesor anotarse, llamá a buscar_materia y después a catedras_materia, y recomendá según lo que dicen las opiniones de cada cátedra. Si una cátedra no tiene opiniones, decílo (no inventes). Muy tiene las cátedras y las opiniones, pero NO los días ni horarios de cursada: si piden eso, aclaralo.\n` +
      `- NUNCA inventes una correlativa, un número de calificación ni una opinión. Si datos_materia no trae correlativas, decí que en Muy no figuran correlativas cargadas para esa materia (no afirmes que no tiene).\n` +
      `- Si buscar_materia devuelve varias materias parecidas en distintas facultades, preguntá de qué facultad; si es obvio, elegí la mejor coincidencia.\n` +
      `- Si no la encontrás, decílo y ofrecé buscar con otro nombre.\n` +
      `- Las calificaciones van de 1 a 5: explicá en palabras qué significan (ej dificultad 4.5 = muy exigente), no tires solo el número.\n` +
      `- No cites las opiniones palabra por palabra: resumí lo que dicen los alumnos.` +
      (ctx?.subjectId
        ? `\n\nCONTEXTO: el usuario está viendo la página de la materia "${ctx.subjectName ?? ""}" (id ${ctx.subjectId}). Si pregunta algo sobre ESTA materia (qué cátedra conviene, dificultad, correlativas, opiniones), usá ese id ${ctx.subjectId} DIRECTO con datos_materia o catedras_materia; no hace falta llamar a buscar_materia. Si pregunta por OTRA materia, ahí sí buscá con buscar_materia.`
        : "");

    const messages: any[] = [
      { role: "system", content: systemPrompt },
      ...(Array.isArray(history) ? history : [])
        .slice(-6)
        .filter((h) => h && (h.role === "user" || h.role === "assistant") && h.content)
        .map((h) => ({ role: h.role, content: String(h.content).slice(0, 1000) })),
      { role: "user", content: message },
    ];

    try {
      for (let i = 0; i < 4; i++) {
        const msg = await this.callOpenAITools(messages, tools, 700);
        if (msg?.tool_calls?.length) {
          messages.push(msg);
          for (const tc of msg.tool_calls) {
            let result: any;
            try {
              const args = JSON.parse(tc.function?.arguments || "{}");
              result = await this.runPublicTool(tc.function?.name, args);
            } catch (e: any) {
              result = { error: "No se pudo obtener el dato." };
            }
            messages.push({
              role: "tool",
              tool_call_id: tc.id,
              content: JSON.stringify(result).slice(0, 4000),
            });
          }
          continue;
        }
        const text = msg?.content;
        if (typeof text === "string" && text.trim()) return { text };
        break;
      }
    } catch (e: any) {
      console.error("[ai] chatPublicSmart tool loop failed:", e?.message);
    }

    // Fallback: respuesta simple sin herramientas
    return this.chatPublic(message);
  }

  private async runPublicTool(name: string, args: any): Promise<any> {
    if (name === "buscar_materia") {
      const list = await this.subjectRepository.searchByName(String(args?.nombre || ""), 8);
      return { materias: list };
    }
    if (name === "datos_materia") {
      const id = Number(args?.subjectId);
      if (!id) return { error: "subjectId inválido" };
      const [correlativas, calificaciones, opiniones] = await Promise.all([
        this.subjectRepository.getCorrelatives(id),
        this.subjectRepository.getRatingsSummary(id),
        this.opinionRepository.getRecentBySubjectIds([id], 5),
      ]);
      return {
        subjectId: id,
        correlativas,
        calificaciones,
        opiniones: opiniones.map((o) => ({ catedra: o.professor, texto: o.snippet })),
      };
    }
    if (name === "catedras_materia") {
      const id = Number(args?.subjectId);
      if (!id) return { error: "subjectId inválido" };
      const [subject, porCatedra] = await Promise.all([
        this.subjectRepository.getById(id),
        this.opinionRepository.getByProfessor(id, 5),
      ]);
      const catedras = Array.isArray(subject?.chairs)
        ? subject.chairs.filter(
            (c: string) =>
              c &&
              c.toLowerCase() !== "no especificado" &&
              c.toLowerCase() !== "cátedra única" &&
              !c.toLowerCase().includes("no estoy segur"),
          )
        : [];
      return {
        subjectId: id,
        materia: subject?.name,
        catedras,
        opiniones_por_catedra: porCatedra,
        nota: "Muy tiene cátedras y opiniones, pero no los días ni horarios de cursada.",
      };
    }
    return { error: "Función desconocida" };
  }

  /**
   * Asistente AD-HOC del alumno logueado: el modelo tiene herramientas sobre LA DATA
   * DE ESTE ALUMNO (su carrera, aprobadas, cursando, qué tiene habilitado, compañeros)
   * y razona sobre eso. Es lo que no puede hacer ningún chatbot genérico.
   */
  async chatStudentSmart(
    userId: number,
    message: string,
    history: { role: "user" | "assistant"; content: string }[] = [],
  ): Promise<{ text: string }> {
    const tools = [
      {
        type: "function",
        function: {
          name: "mi_estado",
          description:
            "Devuelve la carrera de este alumno, sus materias APROBADAS y las que está CURSANDO. Usala para cualquier respuesta personalizada.",
          parameters: { type: "object", properties: {} },
        },
      },
      {
        type: "function",
        function: {
          name: "materias_habilitadas",
          description:
            "Devuelve las materias que este alumno YA PUEDE cursar (tiene todas las correlativas aprobadas y todavía no las hizo), con dificultad promedio y votos. Usala cuando pregunte qué cursar, qué le conviene o le pida armar el cuatrimestre.",
          parameters: { type: "object", properties: {} },
        },
      },
      {
        type: "function",
        function: {
          name: "datos_materia",
          description:
            "Correlativas, calificaciones (1-5) y opiniones reales de una materia por su id. Si no tenés el id, mirá mi_estado o materias_habilitadas.",
          parameters: {
            type: "object",
            properties: { subjectId: { type: "number" } },
            required: ["subjectId"],
          },
        },
      },
      {
        type: "function",
        function: {
          name: "catedras_materia",
          description:
            "Cátedras (profesores) de una materia por su id, con las opiniones agrupadas por cátedra. Usala cuando pregunte qué cátedra elegir o con qué profesor anotarse.",
          parameters: {
            type: "object",
            properties: { subjectId: { type: "number" } },
            required: ["subjectId"],
          },
        },
      },
      {
        type: "function",
        function: {
          name: "mis_companeros",
          description:
            "Devuelve, por materia que el alumno cursa, cuántos compañeros de Muy la están cursando (solo perfiles visibles y mayores de 18). Usala cuando pregunte con quién puede estudiar o conectarse.",
          parameters: { type: "object", properties: {} },
        },
      },
    ];

    const systemPrompt =
      `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}\n\n` +
      `SOS EL ASISTENTE PERSONAL DE ESTE ALUMNO. REGLAS:\n` +
      `- Para todo lo personalizado (qué cursar, qué le conviene, cómo va, con quién estudiar) usá las herramientas; nunca lo supongas.\n` +
      `- "Qué puedo cursar / qué me conviene / armame el cuatri" → materias_habilitadas (ya vienen filtradas por correlativas). Recomendá de ahí, priorizando bien rankeadas y no tan difíciles; si pide detalle de una, usá datos_materia.\n` +
      `- NUNCA inventes correlativas ni calificaciones. Si materias_habilitadas vuelve vacío y el alumno tiene carrera, puede ser que ya cursó casi todo o que le falta cargar materias; decílo así.\n` +
      `- Si mi_estado no trae carrera, pedile amablemente que cargue su carrera y sus materias en Muy para poder ayudarlo de verdad.\n` +
      `- Cuando hablés de compañeros, usá mis_companeros y ofrecé conectarlo por los grupos de la materia; nunca des datos personales de nadie.\n` +
      `- Si pregunta qué CÁTEDRA elegir / con qué profesor anotarse, usá catedras_materia y recomendá según las opiniones de cada cátedra; si una no tiene opiniones, decílo. Muy no tiene días ni horarios de cursada: si los pide, aclaralo.\n` +
      `- Las calificaciones van de 1 a 5: explicalas en palabras. Tono de compañero: directo, concreto, en argentino.`;

    const messages: any[] = [
      { role: "system", content: systemPrompt },
      ...(Array.isArray(history) ? history : [])
        .slice(-6)
        .filter((h) => h && (h.role === "user" || h.role === "assistant") && h.content)
        .map((h) => ({ role: h.role, content: String(h.content).slice(0, 1000) })),
      { role: "user", content: message },
    ];

    try {
      for (let i = 0; i < 5; i++) {
        const msg = await this.callOpenAITools(messages, tools, 800);
        if (msg?.tool_calls?.length) {
          messages.push(msg);
          for (const tc of msg.tool_calls) {
            let result: any;
            try {
              const args = JSON.parse(tc.function?.arguments || "{}");
              result = await this.runStudentTool(tc.function?.name, args, userId);
            } catch (e: any) {
              result = { error: "No se pudo obtener el dato." };
            }
            messages.push({
              role: "tool",
              tool_call_id: tc.id,
              content: JSON.stringify(result).slice(0, 4000),
            });
          }
          continue;
        }
        const text = msg?.content;
        if (typeof text === "string" && text.trim()) return { text };
        break;
      }
    } catch (e: any) {
      console.error("[ai] chatStudentSmart tool loop failed:", e?.message);
    }

    // Fallback: respuesta básica sin herramientas
    const text = await this.callOpenAI(
      message,
      `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}`,
      512,
    );
    return { text };
  }

  private async runStudentTool(name: string, args: any, userId: number): Promise<any> {
    if (name === "mi_estado") {
      return this.userSubjectRepository.getStudentOverview(userId);
    }
    if (name === "materias_habilitadas") {
      const habilitadas = await this.subjectRepository.getEligibleSubjects(userId);
      return { habilitadas };
    }
    if (name === "mis_companeros") {
      const companeros = await this.userSubjectRepository.getCompanionsSummary(userId);
      return { companeros };
    }
    if (name === "datos_materia") {
      return this.runPublicTool("datos_materia", args);
    }
    if (name === "catedras_materia") {
      return this.runPublicTool("catedras_materia", args);
    }
    return { error: "Función desconocida" };
  }

  /**
   * Llama a OpenAI con soporte de tools y devuelve el mensaje del assistant crudo
   * (puede traer tool_calls). Usado por chatPublicSmart.
   */
  private async callOpenAITools(
    messages: any[],
    tools: any[],
    maxTokens = 700,
  ): Promise<any> {
    const apiKey = (config.get("openai.apiKey") as string) || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException("AI service not configured");
    }
    const model = (config.get("openai.model") as string) || DEFAULT_MODEL;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30_000);
    let response: Response;
    try {
      response = await fetch(OPENAI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          max_tokens: maxTokens,
          messages,
          tools,
          tool_choice: "auto",
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
    } catch (e: any) {
      console.error("[ai] tools fetch network error:", e?.message);
      throw new HttpException({ error: "AI_NETWORK_ERROR" }, HttpStatus.BAD_GATEWAY);
    }

    let data: any;
    try {
      data = await response.json();
    } catch (e: any) {
      throw new HttpException({ error: "AI_INVALID_RESPONSE" }, HttpStatus.BAD_GATEWAY);
    }
    if (!response.ok || data?.error) {
      console.error(`[ai] tools openai error: status=${response.status}, message=${data?.error?.message}`);
      throw new HttpException({ error: "AI_API_ERROR", details: data?.error?.message }, HttpStatus.BAD_GATEWAY);
    }
    return data?.choices?.[0]?.message;
  }

  async summarize(
    subjectTitle: string,
    opinions: { title?: string; description?: string }[],
  ): Promise<{ text: string }> {
    console.log(
      `[ai] summarize called — subject="${subjectTitle}", opinionsType=${typeof opinions}, isArray=${Array.isArray(opinions)}, length=${Array.isArray(opinions) ? opinions.length : "n/a"}`,
    );
    if (!Array.isArray(opinions) || opinions.length < 3) {
      console.log("[ai] summarize → returning empty (insufficient opinions)");
      return { text: "" };
    }
    const opinionTexts = opinions
      .slice(0, 5)
      .map((op) => `- ${(op.title ?? "").slice(0, 80)}: ${(op.description ?? "").slice(0, 150)}`)
      .join("\n");
    const userMessage = `Resumí en 3 líneas qué dicen los alumnos sobre "${subjectTitle}":\n${opinionTexts}\nSé conciso.`;
    const summarizeSystem = `Sintetizás opiniones de alumnos de la UBA. Tono neutral, conciso, español rioplatense. Máximo 3 oraciones.`;
    try {
      const text = await this.callOpenAI(userMessage, summarizeSystem, 256);
      console.log(`[ai] summarize → success, returning text length ${text.length}`);
      return { text };
    } catch (e: any) {
      console.error("[ai] summarize → callAnthropic threw:", e?.message);
      throw e;
    }
  }

  /**
   * Rewrite a scraped news item in a close, student-friendly tone.
   * Returns a JSON payload with { title, slug, summary, content (HTML simple) }.
   * Used by the UBA scraper cron.
   */
  async generateBlogFromNews(source: {
    originalTitle: string;
    originalText: string;
    sourceUrl: string;
  }): Promise<{
    title: string;
    slug: string;
    summary: string;
    content: string;
  }> {
    const systemPrompt = `Sos un redactor de Muy App, una app para estudiantes de la UBA.
Tu tarea: tomar una noticia oficial de la UBA y reescribirla en tono cercano,
informal y directo para estudiantes universitarios argentinos. Tuteo rioplatense
("vos", "tenés"). Concreto, sin paja, útil.

NO inventes datos. Si la fuente no dice algo, no lo digas.

FORMATO DE RESPUESTA:
Respondé ÚNICAMENTE con un objeto JSON válido — sin texto adicional, sin
bloque de código, con esta forma exacta:
{
  "title": "Título corto y claro (máximo 80 caracteres)",
  "slug": "slug-url-amigable-del-titulo",
  "summary": "Resumen de 1-2 oraciones (máximo 220 caracteres)",
  "content": "HTML simple del artículo reescrito: <p>, <ul>, <li>, <strong>, <a href>. Sin <html>, <body>, <style>, <script>. Entre 250 y 600 palabras."
}`;

    const userMessage = [
      "Noticia original de uba.ar:",
      `Título: ${source.originalTitle}`,
      `URL fuente: ${source.sourceUrl}`,
      "Contenido:",
      source.originalText.slice(0, 6000),
      "",
      "Reescribila como pide el prompt y devolvé sólo el JSON.",
    ].join("\n");

    const text = await this.callOpenAI(userMessage, systemPrompt, 3000);
    const jsonText = this.extractJson(text);
    let parsed: any;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      throw new InternalServerErrorException(
        "AI response (news rewrite) was not valid JSON",
      );
    }

    return {
      title: String(parsed?.title ?? "").slice(0, 255),
      slug: String(parsed?.slug ?? "").slice(0, 255),
      summary: String(parsed?.summary ?? "").slice(0, 500),
      content: String(parsed?.content ?? ""),
    };
  }

  async generateBlogArticle(
    topic: string,
    facultyName: string | null,
    tone: "informativo" | "guía" | "opinión" = "informativo",
    context?: string,
  ): Promise<{
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    seo_title: string;
    seo_description: string;
  }> {
    const systemPrompt = `Sos un redactor de Muy App, una app para estudiantes de la UBA (Universidad de Buenos Aires).
Escribís artículos útiles, informativos y con tono cercano para estudiantes universitarios argentinos.
Usás datos reales de la UBA y un tuteo argentino ("vos", "tenés").
El artículo debe ser SEO-friendly, con título optimizado, meta description y contenido bien estructurado en markdown.

FORMATO DE RESPUESTA:
Respondé ÚNICAMENTE con un objeto JSON válido, sin texto adicional, sin bloque de código, con esta forma exacta:
{
  "title": "Título del artículo (máximo 70 caracteres, SEO-optimizado)",
  "slug": "slug-url-amigable-del-titulo",
  "excerpt": "Resumen corto del artículo (1-2 oraciones, máximo 180 caracteres)",
  "content": "Contenido completo en markdown, entre 800 y 1500 palabras, con encabezados ##, listas, negritas donde aplique",
  "seo_title": "Título SEO optimizado (máximo 60 caracteres)",
  "seo_description": "Meta description (máximo 155 caracteres)"
}

REGLAS:
- El contenido debe empezar con un párrafo introductorio antes del primer encabezado.
- Usar al menos 3 secciones con encabezados ## y, donde aplique, sub-secciones ###.
- Incluir una sección final con "Resumen" o "Próximos pasos".
- Terminar el contenido con un CTA natural a descargar Muy App.
- NO inventes correlativas, nombres de profesores ni fechas exactas si no las sabés con certeza.
- Si el tema referencia una facultad que no conocés en profundidad, mantenete en lo general.`;

    const userMessage = [
      `Generá un artículo sobre el siguiente tema: "${topic}".`,
      facultyName ? `Facultad de contexto: ${facultyName}.` : null,
      `Tono: ${tone}.`,
      context ? `\nDatos reales para incluir en el artículo:\n${context}` : null,
      `Respondé con el JSON exacto pedido arriba y nada más.`,
    ]
      .filter(Boolean)
      .join("\n");

    const text = await this.callOpenAI(userMessage, systemPrompt, 4096);

    // Extract JSON from the response — the model sometimes wraps it in
    // a ```json fence even when instructed not to.
    const jsonText = this.extractJson(text);
    let parsed: any;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      throw new InternalServerErrorException(
        "AI response was not valid JSON",
      );
    }

    return {
      title: String(parsed?.title ?? "").slice(0, 255),
      slug: String(parsed?.slug ?? "").slice(0, 255),
      excerpt: String(parsed?.excerpt ?? "").slice(0, 500),
      content: String(parsed?.content ?? ""),
      seo_title: String(parsed?.seo_title ?? "").slice(0, 255),
      seo_description: String(parsed?.seo_description ?? "").slice(0, 255),
    };
  }

  private extractJson(text: string): string {
    const trimmed = text.trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenced) return fenced[1].trim();
    const firstBrace = trimmed.indexOf("{");
    const lastBrace = trimmed.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return trimmed.slice(firstBrace, lastBrace + 1);
    }
    return trimmed;
  }

  public async callOpenAI(
    userMessage: string,
    systemPrompt: string,
    maxTokens: number = 1024,
  ): Promise<string> {
    const apiKey = (config.get("openai.apiKey") as string) || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException("AI service not configured");
    }
    const model = (config.get("openai.model") as string) || DEFAULT_MODEL;

    const controller = new AbortController();
    const timeoutMs = maxTokens > 1024 ? 60_000 : 25_000;
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response: Response;
    try {
      response = await fetch(OPENAI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          max_tokens: maxTokens,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userMessage },
          ],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
    } catch (e: any) {
      console.error("[ai] fetch network error:", e?.message);
      throw new HttpException(
        { error: "AI_NETWORK_ERROR" },
        HttpStatus.BAD_GATEWAY,
      );
    }

    console.log(`[ai] openai status: ${response.status}`);

    let data: any;
    try {
      data = await response.json();
    } catch (e: any) {
      console.error("[ai] response parse error:", e?.message);
      throw new HttpException(
        { error: "AI_INVALID_RESPONSE" },
        HttpStatus.BAD_GATEWAY,
      );
    }

    if (!response.ok || data?.error) {
      console.error(
        `[ai] openai error: status=${response.status}, message=${data?.error?.message}`,
      );
      throw new HttpException(
        { error: "AI_API_ERROR", details: data?.error?.message },
        HttpStatus.BAD_GATEWAY,
      );
    }

    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text) {
      console.error("[ai] unexpected payload shape:", JSON.stringify(data).slice(0, 300));
      throw new HttpException(
        { error: "AI_INVALID_RESPONSE" },
        HttpStatus.BAD_GATEWAY,
      );
    }
    console.log(`[ai] success — text length: ${text.length}`);
    return text;
  }
}
