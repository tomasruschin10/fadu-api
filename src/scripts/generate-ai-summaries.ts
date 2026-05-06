/**
 * Standalone script: genera ai_summary para todas las materias que tienen
 * 3 o más opiniones y aún no tienen resumen generado.
 *
 * Uso:
 *   npx ts-node -r tsconfig-paths/register src/scripts/generate-ai-summaries.ts
 *
 * Variables de entorno requeridas (se leen del .env):
 *   OPENAI_API_KEY
 *   DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE
 */

import "reflect-metadata";
import "src/config.loader"; // carga dotenv PRIMERO
import { createConnection, Connection, Repository } from "typeorm";
import { extendDatabaseConfig, SERVER_CONFIG } from "src/modules/database/database.providers";
import { Subject } from "src/models/subject.entity";
import { Opinion } from "src/models/opinion.entity";

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const MIN_OPINIONS = 3;
const DELAY_MS = 500;
const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = "gpt-4o-mini";

// ---------------------------------------------------------------------------
// OpenAI call — mirrors AiService.summarize()
// ---------------------------------------------------------------------------
async function callSummarize(
  subjectName: string,
  opinions: { title: string; description: string }[],
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY no configurada");

  const opinionTexts = opinions
    .slice(0, 5)
    .map(
      (op) =>
        `- ${(op.title ?? "").slice(0, 80)}: ${(op.description ?? "").slice(0, 150)}`,
    )
    .join("\n");

  const userMessage = `Resumí en 3 líneas qué dicen los alumnos sobre "${subjectName}":\n${opinionTexts}\nSé conciso.`;
  const systemPrompt =
    "Sintetizás opiniones de alumnos de la UBA. Tono neutral, conciso, español rioplatense. Máximo 3 oraciones.";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);

  let response: Response;
  try {
    response = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 256,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }

  const data: any = await response.json();

  if (!response.ok || data?.error) {
    throw new Error(
      `OpenAI error ${response.status}: ${data?.error?.message ?? JSON.stringify(data)}`,
    );
  }

  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text) {
    throw new Error("Respuesta inesperada de OpenAI: " + JSON.stringify(data).slice(0, 200));
  }

  return text;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  let connection: Connection | null = null;

  try {
    console.log("Conectando a la DB...");
    connection = await createConnection(extendDatabaseConfig(SERVER_CONFIG));
    console.log("Conexión establecida.\n");

    const subjectRepo: Repository<Subject> = connection.getRepository(Subject);
    const opinionRepo: Repository<Opinion> = connection.getRepository(Opinion);

    // 1. Traer todas las materias sin ai_summary
    const subjects = await subjectRepo
      .createQueryBuilder("s")
      .where("s.ai_summary IS NULL")
      .orderBy("s.id", "ASC")
      .getMany();

    console.log(`Materias sin ai_summary: ${subjects.length}`);

    // 2. Para cada materia, contar opiniones
    let candidates: { subject: Subject; opinions: Opinion[] }[] = [];

    console.log("Contando opiniones por materia...");
    for (const subject of subjects) {
      const opinions = await opinionRepo
        .createQueryBuilder("o")
        .select(["o.id", "o.title", "o.description"])
        .where("o.subject_id = :id", { id: subject.id })
        .orderBy("o.id", "DESC")
        .limit(5)
        .getMany();

      if (opinions.length >= MIN_OPINIONS) {
        candidates.push({ subject, opinions });
      }
    }

    console.log(
      `Materias con ${MIN_OPINIONS}+ opiniones (candidatas): ${candidates.length}\n`,
    );

    if (candidates.length === 0) {
      console.log("Nada que procesar. Saliendo.");
      return;
    }

    // 3. Generar resumen y guardar
    let processed = 0;
    let errors = 0;

    for (const { subject, opinions } of candidates) {
      processed++;
      const prefix = `[${processed}/${candidates.length}]`;

      try {
        process.stdout.write(
          `${prefix} ${subject.name} (id=${subject.id}, ${opinions.length} opiniones)... `,
        );

        const summary = await callSummarize(
          subject.name,
          opinions.map((o) => ({ title: o.title, description: o.description })),
        );

        await subjectRepo.update(subject.id, {
          ai_summary: summary,
          ai_summary_updated_at: new Date(),
        });

        console.log("OK");
      } catch (err: any) {
        errors++;
        console.log(`ERROR: ${err?.message ?? err}`);
      }

      // 4. Esperar entre llamadas para no saturar la API
      if (processed < candidates.length) {
        await new Promise((r) => setTimeout(r, DELAY_MS));
      }
    }

    console.log(
      `\nFinalizado. Procesadas: ${processed} | Errores: ${errors} | Exitosas: ${processed - errors}`,
    );
  } finally {
    if (connection?.isConnected) await connection.close();
  }
}

main().catch((err) => {
  console.error("Error fatal:", err);
  process.exit(1);
});
