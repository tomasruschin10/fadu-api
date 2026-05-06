/**
 * Fixed HTML email template for the Muy App biweekly newsletter.
 * Table-based layout, inline CSS — compatible with Gmail, Apple Mail, Outlook.
 * Dark mode: forced light via meta + @media overrides.
 */

export interface NewsletterTemplateData {
  subject: string;
  intro: string;
  posts: Array<{ title: string; excerpt: string; url: string }>;
  topSubjects: Array<{ name: string; opinionsCount: number; url: string }>;
  unsubscribeUrl: string;
}

const ORANGE = "#EB5E29";
const ORANGE_DARK = "#D85A26";
const BG_OUTER = "#F4F4F4";
const BG_WHITE = "#FFFFFF";
const BG_CARD = "#FAFAFA";
const TEXT_DARK = "#1A1A1A";
const TEXT_GRAY = "#666666";
const TEXT_LIGHT = "#999999";
const BORDER_COLOR = "#E8E8E8";

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPostCard(post: { title: string; excerpt: string; url: string }): string {
  return `
      <!-- Post card -->
      <tr>
        <td style="padding:0 0 12px 0;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0"
                 style="border:1px solid ${BORDER_COLOR};border-radius:8px;background-color:${BG_CARD};overflow:hidden;">
            <tr>
              <td style="padding:18px 20px 14px 20px;">
                <a href="${esc(post.url)}" target="_blank"
                   style="font-size:16px;font-weight:700;color:${TEXT_DARK};text-decoration:none;display:block;margin-bottom:6px;line-height:1.4;">
                  ${esc(post.title)}
                </a>
                <p style="margin:0 0 14px 0;font-size:14px;color:${TEXT_GRAY};line-height:1.5;">
                  ${esc(post.excerpt)}
                </p>
                <a href="${esc(post.url)}" target="_blank"
                   style="display:inline-block;background-color:${ORANGE};color:#ffffff;font-size:13px;font-weight:600;
                          padding:7px 16px;border-radius:20px;text-decoration:none;">
                  Leer más →
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>`;
}

function buildSubjectItem(
  s: { name: string; opinionsCount: number; url: string },
  idx: number,
): string {
  const isLast = false; // caller decides border
  return `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid ${BORDER_COLOR};">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="vertical-align:middle;">
                <span style="font-size:16px;margin-right:6px;">${idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"}</span>
                <a href="${esc(s.url)}" target="_blank"
                   style="font-size:15px;font-weight:600;color:${TEXT_DARK};text-decoration:none;">
                  ${esc(s.name)}
                </a>
              </td>
              <td style="text-align:right;vertical-align:middle;white-space:nowrap;">
                <span style="display:inline-block;background-color:#FFF0EB;color:${ORANGE};
                             font-size:12px;font-weight:700;padding:3px 10px;border-radius:20px;">
                  ${s.opinionsCount} opiniones
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>`;
}

export function buildNewsletterHTML(data: NewsletterTemplateData): string {
  const postCards = data.posts.map((p) => buildPostCard(p)).join("");

  const subjectItems = data.topSubjects
    .map((s, i) => buildSubjectItem(s, i))
    .join("");

  const hasPosts = data.posts.length > 0;
  const hasSubjects = data.topSubjects.length > 0;

  return `<!DOCTYPE html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>${esc(data.subject)}</title>
  <!--[if mso]>
  <noscript><xml><o:OfficeDocumentSettings>
    <o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch>
  </o:OfficeDocumentSettings></xml></noscript>
  <![endif]-->
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }
    /* Force light mode */
    @media (prefers-color-scheme: dark) {
      .email-outer { background-color: #f4f4f4 !important; }
      .email-body  { background-color: #ffffff !important; }
      .post-card   { background-color: #fafafa !important; border-color: #e8e8e8 !important; }
      .text-dark   { color: #1a1a1a !important; }
      .text-gray   { color: #666666 !important; }
      .text-light  { color: #999999 !important; }
      .btn-orange  { background-color: ${ORANGE} !important; color: #ffffff !important; }
      .badge-orange{ background-color: #fff0eb !important; color: ${ORANGE} !important; }
      .section-bg  { background-color: #ffffff !important; }
    }
    @media only screen and (max-width: 620px) {
      .email-body   { width: 100% !important; }
      .mobile-pad   { padding-left: 16px !important; padding-right: 16px !important; }
    }
  </style>
</head>
<body class="email-outer" style="margin:0;padding:0;background-color:${BG_OUTER};font-family:Arial,Helvetica,sans-serif;">

  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${BG_OUTER};">
    ${esc(data.intro.slice(0, 120))}
  </div>

  <!-- Outer wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background-color:${BG_OUTER};padding:20px 0;">
    <tr>
      <td align="center" valign="top">

        <!-- Email body -->
        <table class="email-body" width="600" cellpadding="0" cellspacing="0" border="0"
               style="max-width:600px;width:100%;background-color:${BG_WHITE};border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.06);">

          <!-- ── HEADER ────────────────────────────────── -->
          <tr>
            <td style="background-color:${ORANGE};padding:28px 32px;text-align:center;">
              <a href="https://muyapp.com" target="_blank" style="text-decoration:none;">
                <span style="font-size:28px;font-weight:900;color:#ffffff;letter-spacing:-0.5px;">Muy App</span>
              </a>
              <p style="margin:6px 0 0 0;font-size:13px;color:rgba(255,255,255,0.85);">
                Newsletter quincenal para estudiantes de la UBA
              </p>
            </td>
          </tr>

          <!-- ── INTRO ─────────────────────────────────── -->
          <tr>
            <td class="mobile-pad section-bg" style="padding:28px 32px 20px 32px;background-color:${BG_WHITE};">
              <p class="text-dark" style="margin:0;font-size:16px;color:${TEXT_DARK};line-height:1.65;">
                ${esc(data.intro).replace(/\n/g, "<br>")}
              </p>
            </td>
          </tr>

          ${hasPosts ? `
          <!-- ── DIVIDER ───────────────────────────────── -->
          <tr>
            <td style="padding:0 32px;">
              <hr style="border:none;border-top:1px solid ${BORDER_COLOR};margin:0;">
            </td>
          </tr>

          <!-- ── BLOG POSTS ─────────────────────────────── -->
          <tr>
            <td class="mobile-pad section-bg" style="padding:24px 32px 8px 32px;background-color:${BG_WHITE};">
              <h2 style="margin:0 0 16px 0;font-size:18px;font-weight:700;color:${TEXT_DARK};">
                ✍&nbsp; Lo nuevo en el blog
              </h2>
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                ${postCards}
              </table>
            </td>
          </tr>
          ` : ""}

          ${hasSubjects ? `
          <!-- ── DIVIDER ───────────────────────────────── -->
          <tr>
            <td style="padding:4px 32px 0 32px;">
              <hr style="border:none;border-top:1px solid ${BORDER_COLOR};margin:0;">
            </td>
          </tr>

          <!-- ── TOP SUBJECTS ───────────────────────────── -->
          <tr>
            <td class="mobile-pad section-bg" style="padding:24px 32px 20px 32px;background-color:${BG_WHITE};">
              <h2 style="margin:0 0 4px 0;font-size:18px;font-weight:700;color:${TEXT_DARK};">
                🔥&nbsp; Materias más activas esta quincena
              </h2>
              <p class="text-gray" style="margin:0 0 14px 0;font-size:13px;color:${TEXT_GRAY};">
                Las materias con más opiniones nuevas en los últimos 15 días
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                ${subjectItems}
              </table>
            </td>
          </tr>
          ` : ""}

          <!-- ── CTA ───────────────────────────────────── -->
          <tr>
            <td style="background-color:${ORANGE};padding:32px;text-align:center;">
              <p style="margin:0 0 16px 0;font-size:16px;font-weight:700;color:#ffffff;line-height:1.4;">
                Opiniones reales de estudiantes UBA,<br>todo en un solo lugar.
              </p>
              <a href="https://muyapp.com" target="_blank"
                 class="btn-orange"
                 style="display:inline-block;background-color:#ffffff;color:${ORANGE};font-size:16px;
                        font-weight:800;padding:14px 36px;border-radius:30px;text-decoration:none;
                        letter-spacing:0.2px;">
                Abrí Muy App
              </a>
            </td>
          </tr>

          <!-- ── FOOTER ─────────────────────────────────── -->
          <tr>
            <td style="background-color:#F8F8F8;padding:20px 32px;text-align:center;
                       border-top:1px solid ${BORDER_COLOR};">
              <p class="text-light" style="margin:0 0 6px 0;font-size:12px;color:${TEXT_LIGHT};line-height:1.5;">
                Recibís este email porque estás registrado en Muy App.<br>
                © 2026 Muy App · Buenos Aires, Argentina
              </p>
              <p style="margin:0;">
                <a href="${esc(data.unsubscribeUrl)}" target="_blank"
                   style="font-size:12px;color:${TEXT_LIGHT};text-decoration:underline;">
                  Cancelar suscripción
                </a>
              </p>
            </td>
          </tr>

        </table>
        <!-- /Email body -->

      </td>
    </tr>
  </table>
  <!-- /Outer wrapper -->

</body>
</html>`;
}
