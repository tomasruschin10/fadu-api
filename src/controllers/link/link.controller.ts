import { Controller, Get, Param, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import { ApiTags } from "@nestjs/swagger";

const APP_STORE_URL = "https://apps.apple.com/app/id1642521024";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=dev.millionsolutions.faduapp";
const CUSTOM_SCHEME = "muyfaduapp";

const VALID_TYPES = new Set(["opinion", "materia", "subject", "oferta", "job"]);

function isAndroid(ua: string) {
  return /android/i.test(ua);
}

function isIos(ua: string) {
  return /iphone|ipad|ipod/i.test(ua);
}

@ApiTags("Link")
@Controller("link")
export class LinkController {
  @Get(":type/:id")
  redirect(
    @Param("type") type: string,
    @Param("id") id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const ua = String(req.headers["user-agent"] || "");
    const ios = isIos(ua);
    const android = isAndroid(ua);

    if (!VALID_TYPES.has(type)) {
      res.redirect(302, ios ? APP_STORE_URL : PLAY_STORE_URL);
      return;
    }

    if (ios || android) {
      const appUrl = `${CUSTOM_SCHEME}://${type}/${id}`;
      const fallback = ios ? APP_STORE_URL : PLAY_STORE_URL;
      // Tiny HTML that tries the app and falls back to the store after a beat.
      const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Abriendo Muy App…</title>
<style>
  body { background:#FFF; font-family:-apple-system,system-ui,Segoe UI,Roboto,sans-serif; padding:40px 24px; text-align:center; color:#111; }
  h1 { font-size:18px; margin-top:24px; }
  p { color:#666; font-size:14px; }
  a.btn { display:inline-block; margin-top:18px; background:#EB5E29; color:#fff; padding:14px 22px; border-radius:14px; text-decoration:none; font-weight:600; }
</style>
</head>
<body>
  <h1>Abriendo Muy App…</h1>
  <p>Si la app no se abre sola, tocá el botón.</p>
  <a class="btn" href="${appUrl}">Abrir en la app</a>
  <p style="margin-top:30px;">¿No la tenés instalada?</p>
  <a class="btn" href="${fallback}">Descargar Muy App</a>
  <script>
    setTimeout(function(){ window.location.href = ${JSON.stringify(appUrl)}; }, 50);
    setTimeout(function(){ window.location.href = ${JSON.stringify(fallback)}; }, 1800);
  </script>
</body>
</html>`;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.status(200).send(html);
      return;
    }

    // Desktop fallback → marketing landing / store.
    res.redirect(302, APP_STORE_URL);
  }

  @Get("download")
  download(@Req() req: Request, @Res() res: Response) {
    const ua = String(req.headers["user-agent"] || "");
    res.redirect(302, isAndroid(ua) ? PLAY_STORE_URL : APP_STORE_URL);
  }
}
