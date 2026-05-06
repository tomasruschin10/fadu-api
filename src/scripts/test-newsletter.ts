/**
 * Standalone test del newsletter — sin NestJS DI, sin TypeORM entities problemáticos.
 * Usa conexión mínima + fetch directo a OpenAI y Brevo SDK.
 * OpenAI genera SOLO textos (subject + intro). El HTML lo arma buildNewsletterHTML().
 *
 * Uso:
 *   npx ts-node -r tsconfig-paths/register src/scripts/test-newsletter.ts
 */

import "reflect-metadata";
import "src/config.loader"; // carga dotenv + config PRIMERO

import * as crypto from "crypto";
import * as mysql from "mysql2/promise";
import * as config from "config";
import { BrevoClient } from "@getbrevo/brevo";
import { buildNewsletterHTML } from "src/controllers/newsletter/newsletter.template";

// ─── Config ──────────────────────────────────────────────────────────────────
const TEST_RECIPIENT = "hola@muyapp.com";
const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const SENDER_EMAIL = "hola@muyapp.com";
const SENDER_NAME = "Muy App";
const API_BASE = "https://api.masfadu.com";
const WEB_BASE = "https://muyapp.com";

const OPENAI_KEY = process.env.OPENAI_API_KEY!;
const BREVO_KEY = process.env.BREVO_API_KEY!;
const HMAC_SECRET = process.env.NEWSLETTER_HMAC_SECRET || "change-me";

// ─── Helpers ─────────────────────────────────────────────────────────────────
const STEP = (n: number, msg: string) => console.log(`\n[PASO ${n}] ${msg}`);
const OK   = (msg: string) => console.log(`  ✓ ${msg}`);
const INFO = (msg: string) => console.log(`  → ${msg}`);

function buildUnsubscribeUrl(email: string): string {
  const token = crypto
    .createHmac("sha256", HMAC_SECRET)
    .update(email.toLowerCase().trim())
    .digest("hex");
  return `${API_BASE}/newsletter/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;
}

async function callOpenAI(
  userMessage: string,
  systemPrompt: string,
  maxTokens = 1200,
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90_000);
  let res: Response;
  try {
    res = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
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
    throw new Error(`OpenAI fetch error: ${e.message}`);
  }
  const data: any = await res.json();
  if (!res.ok || data?.error) {
    throw new Error(`OpenAI error ${res.status}: ${data?.error?.message}`);
  }
  return data.choices[0].message.content as string;
}

function extractJson(text: string): any {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonStr = fenced
    ? fenced[1].trim()
    : trimmed.slice(trimmed.indexOf("{"), trimmed.lastIndexOf("}") + 1);
  return JSON.parse(jsonStr);
}

// ─── Main ────────────────────────────────────────────────────────────────────
async function main() {
  // ── Check env vars ──────────────────────────────────────────────────────────
  const missing = (["OPENAI_API_KEY", "BREVO_API_KEY"] as const)
    .filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(`[ERROR] Faltan env vars: ${missing.join(", ")}`);
    process.exit(1);
  }
  OK("Env vars OK: OPENAI_API_KEY, BREVO_API_KEY, NEWSLETTER_HMAC_SECRET");

  // ── PASO 1: Conexión DB (opcional) ──────────────────────────────────────────
  STEP(1, "Conectando a MySQL...");
  const dbHost = process.env.DB_HOST || (config.get("database.host") as string) || "";
  const dbPort = parseInt(process.env.DB_PORT || String(config.get("database.port") || 3306));
  const dbUser = process.env.DB_USERNAME || (config.get("database.username") as string) || "";
  const dbPass = process.env.DB_PASSWORD || (config.get("database.password") as string) || "";
  const dbName = process.env.DB_DATABASE || (config.get("database.database") as string) || "";

  let db: mysql.Connection | null = null;
  if (dbHost && dbName) {
    try {
      db = await mysql.createConnection({
        host: dbHost, port: dbPort, user: dbUser, password: dbPass, database: dbName,
      });
      OK(`Conectado a ${dbHost}:${dbPort}/${dbName}`);
    } catch (e: any) {
      console.warn(`  ⚠ No se pudo conectar a la BD: ${e.message}`);
      console.warn("  → Usando datos de ejemplo para probar OpenAI + Brevo");
    }
  } else {
    console.warn("  ⚠ Sin credenciales de BD en .env → usando datos de ejemplo");
  }

  // ── PASO 2: Gather data ────────────────────────────────────────────────────
  STEP(2, "Consultando datos (últimos 15 días)...");

  let rawPosts: { id: number; title: string; slug: string; excerpt: string }[] = [];
  let rawSubjects: { id: number; name: string; opinionCount: number }[] = [];
  let newOpinionsCount = 0;
  let newUsersCount = 0;

  if (db) {
    const since15 = new Date(Date.now() - 15 * 24 * 3600 * 1000)
      .toISOString().slice(0, 19).replace("T", " ");
    const since30 = new Date(Date.now() - 30 * 24 * 3600 * 1000)
      .toISOString().slice(0, 19).replace("T", " ");

    const [postsRows] = await db.execute<any[]>(
      `SELECT id, title, slug, excerpt FROM blog_posts
       WHERE status = 'published' AND published_at >= ?
       ORDER BY published_at DESC LIMIT 4`,
      [since15],
    );
    const [subjectRows] = await db.execute<any[]>(
      `SELECT o.subject_id, s.name AS subject_name, COUNT(*) AS opinion_count
       FROM opinions o
       LEFT JOIN subjects s ON s.id = o.subject_id
       WHERE o.created_at >= ?
       GROUP BY o.subject_id, s.name
       ORDER BY opinion_count DESC LIMIT 3`,
      [since15],
    );
    const [[opinionsRow]] = await db.execute<any[]>(
      `SELECT COUNT(*) AS cnt FROM opinions WHERE created_at >= ?`, [since15],
    );
    const [[usersRow]] = await db.execute<any[]>(
      `SELECT COUNT(*) AS cnt FROM users WHERE created_at >= ?`, [since30],
    );

    rawPosts = postsRows.map((r: any) => ({
      id: r.id,
      title: r.title,
      slug: r.slug,
      excerpt: r.excerpt,
    }));
    rawSubjects = (subjectRows as any[]).map((r) => ({
      id: r.subject_id,
      name: r.subject_name ?? `Materia #${r.subject_id}`,
      opinionCount: Number(r.opinion_count),
    }));
    newOpinionsCount = Number(opinionsRow.cnt);
    newUsersCount    = Number(usersRow.cnt);
    OK(`[BD real] Posts: ${rawPosts.length} | Materias: ${rawSubjects.length}`);
  } else {
    rawPosts = [
      { id: 70, title: "Teoría General del Derecho en Derecho UBA", slug: "teoria-general-del-derecho-uba-guia", excerpt: "Todo lo que necesitás saber antes de cursar." },
      { id: 76, title: "Anatomía en Medicina UBA: guía para estudiantes", slug: "anatomia-medicina-uba-guia", excerpt: "Guía completa sobre Anatomía en Medicina UBA." },
    ];
    rawSubjects = [
      { id: 101, name: "Análisis Matemático I", opinionCount: 12 },
      { id: 205, name: "Derecho Civil", opinionCount: 8 },
      { id: 312, name: "Anatomía", opinionCount: 6 },
    ];
    newOpinionsCount = 47;
    newUsersCount = 23;
    OK("[MOCK] Usando datos de ejemplo (sin acceso a BD)");
  }

  // Build structured data with URLs
  const postsForPrompt = rawPosts.map((p) => ({
    title: p.title,
    excerpt: p.excerpt,
    url: `${WEB_BASE}/blog/${p.slug}`,
  }));
  const subjectsForPrompt = rawSubjects.map((s) => ({
    name: s.name,
    opinionsCount: s.opinionCount,
    url: `${WEB_BASE}/materia/${s.id}`,
  }));

  rawPosts.forEach((p) => INFO(`Post: "${p.title.slice(0, 70)}"`));
  rawSubjects.forEach((s) => INFO(`Materia: ${s.name} → ${s.opinionCount} opiniones`));
  OK(`Opiniones nuevas: ${newOpinionsCount} | Usuarios nuevos: ${newUsersCount}`);

  // ── PASO 3: Generar contenido con OpenAI ──────────────────────────────────
  STEP(3, "Generando subject + intro con OpenAI (gpt-4o-mini, 1200 tokens)...");

  const systemPrompt = `Sos el equipo de contenidos de Muy App, una app para estudiantes de la UBA (Universidad de Buenos Aires).
Generás newsletters quincenales para usuarios activos de la app.
Tono: cercano, informal, tuteo argentino ("vos", "tenés", "che" cuando aplique). Conciso y útil.

FORMATO DE RESPUESTA — SOLO JSON, sin bloques de código, sin texto extra:
{
  "subject": "Asunto del email (máximo 60 caracteres, directo y atractivo)",
  "intro": "Párrafo de bienvenida de 2-3 oraciones. Mencioná las estadísticas clave. Sin saludos genéricos.",
  "posts": [array de posts con title, excerpt y url EXACTAMENTE como te los paso — no los modifiques],
  "topSubjects": [array de materias con name, opinionsCount y url EXACTAMENTE como te los paso — no los modifiques]
}

IMPORTANTE: Copiá posts[] y topSubjects[] del input sin modificar ningún campo. Solo generá subject e intro.`;

  const userMessage = [
    "Generá el newsletter quincenal de Muy App con estos datos:",
    "",
    "📊 ESTADÍSTICAS DE LA COMUNIDAD:",
    `- Opiniones nuevas (últimos 15 días): ${newOpinionsCount}`,
    `- Nuevos estudiantes (últimos 30 días): ${newUsersCount}`,
    "",
    "📚 POSTS (copiá exactamente en posts[]):",
    JSON.stringify(postsForPrompt, null, 2),
    "",
    "🔥 MATERIAS ACTIVAS (copiá exactamente en topSubjects[]):",
    JSON.stringify(subjectsForPrompt, null, 2),
    "",
    "Respondé SOLO con el JSON.",
  ].join("\n");

  const t0 = Date.now();
  const rawText = await callOpenAI(userMessage, systemPrompt, 1200);
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  OK(`OpenAI respondió en ${elapsed}s`);

  let parsed: any;
  try {
    parsed = extractJson(rawText);
  } catch (e: any) {
    console.error("[ERROR] No se pudo parsear el JSON de OpenAI:");
    console.error(rawText.slice(0, 800));
    if (db) await db.end();
    process.exit(1);
  }

  const subject = String(parsed?.subject ?? "Novedades de Muy App").slice(0, 150);
  const intro   = String(parsed?.intro ?? "");
  const posts: Array<{ title: string; excerpt: string; url: string }> =
    Array.isArray(parsed?.posts) ? parsed.posts : postsForPrompt;
  const topSubjects: Array<{ name: string; opinionsCount: number; url: string }> =
    Array.isArray(parsed?.topSubjects) ? parsed.topSubjects : subjectsForPrompt;

  console.log("\n--- JSON de OpenAI ---");
  console.log(JSON.stringify({ subject, intro }, null, 2));
  console.log(`posts[]: ${posts.length} items`);
  console.log(`topSubjects[]: ${topSubjects.length} items`);
  console.log("---\n");

  // ── PASO 4: Armar HTML con template fijo ──────────────────────────────────
  STEP(4, "Armando HTML con buildNewsletterHTML()...");
  const unsubUrl = buildUnsubscribeUrl(TEST_RECIPIENT);
  const html = buildNewsletterHTML({ subject, intro, posts, topSubjects, unsubscribeUrl: unsubUrl });

  OK(`HTML generado: ${html.length} chars`);
  console.log("\n--- HTML PREVIEW (primeros 800 chars) ---");
  console.log(html.slice(0, 800));
  console.log("---\n");

  // ── PASO 5: Enviar via Brevo ───────────────────────────────────────────────
  STEP(5, `Enviando email a ${TEST_RECIPIENT} via Brevo...`);
  const t1 = Date.now();
  const brevoClient = new BrevoClient({ apiKey: BREVO_KEY });
  let messageId: string | undefined;
  try {
    const result = await brevoClient.transactionalEmails.sendTransacEmail({
      sender:      { email: SENDER_EMAIL, name: SENDER_NAME },
      to:          [{ email: TEST_RECIPIENT, name: "Equipo Muy App" }],
      subject,
      htmlContent: html,
      headers: {
        "List-Unsubscribe": `<${unsubUrl}>`,
        "X-Mailer": "MuyApp Newsletter Test",
      },
    });
    const elapsed2 = ((Date.now() - t1) / 1000).toFixed(1);
    messageId = (result as any)?.body?.messageId ?? (result as any)?.messageId ?? "N/A";
    OK(`Brevo aceptó el email en ${elapsed2}s`);
    OK(`messageId: ${messageId}`);
  } catch (e: any) {
    console.error("[ERROR] Brevo sendTransacEmail falló:");
    console.error(e?.message);
    if (e?.body) console.error("Brevo body:", JSON.stringify(e.body, null, 2));
    if (db) await db.end();
    process.exit(1);
  }

  // ── PASO 6: Insertar en newsletter_logs ────────────────────────────────────
  STEP(6, "Insertando registro en newsletter_logs...");
  if (db) {
    try {
      const [insertResult] = await db.execute<any>(
        `INSERT INTO newsletter_logs (recipients_count, success_count, fail_count, content_preview)
         VALUES (?, ?, ?, ?)`,
        [1, 1, 0, subject.slice(0, 497)],
      );
      OK(`Row insertada — id=${insertResult.insertId}`);
      const [[logRow]] = await db.execute<any[]>(
        `SELECT * FROM newsletter_logs WHERE id = ?`, [insertResult.insertId],
      );
      INFO(`  sent_at:          ${logRow.sent_at}`);
      INFO(`  success_count:    ${logRow.success_count}`);
      INFO(`  content_preview:  "${logRow.content_preview}"`);
    } catch (e: any) {
      console.warn(`  ⚠ No se pudo insertar en newsletter_logs: ${e.message}`);
    }
  } else {
    OK("[MOCK] Sin BD — se omite inserción en newsletter_logs");
  }

  // ── Resumen final ──────────────────────────────────────────────────────────
  console.log("\n" + "═".repeat(65));
  console.log("TEST NEWSLETTER — COMPLETADO");
  console.log("═".repeat(65));
  console.log(`  Subject:      "${subject}"`);
  console.log(`  Destinatario: ${TEST_RECIPIENT}`);
  console.log(`  messageId:    ${messageId}`);
  console.log(`  Estado:       ✓ Email enviado con template fijo`);
  console.log("═".repeat(65) + "\n");

  if (db) await db.end();
}

main().catch((err) => {
  console.error("\n[FATAL]", err?.message ?? err);
  if (err?.stack) console.error(err.stack);
  process.exit(1);
});
