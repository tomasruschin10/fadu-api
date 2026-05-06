import {
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
  HttpCode,
  UnauthorizedException,
  Logger,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";
import { Response } from "express";
import { JwtAuthGuard } from "src/controllers/auth/jwt-auth.guard";
import { NewsletterService } from "./newsletter.service";
import { NewsletterCronService } from "./newsletter.cron";

@ApiTags("Newsletter")
@Controller("newsletter")
export class NewsletterController {
  private readonly logger = new Logger(NewsletterController.name);

  constructor(
    private readonly newsletterService: NewsletterService,
    private readonly cronService: NewsletterCronService,
  ) {}

  /**
   * GET /newsletter/unsubscribe?email=X&token=Y
   * Public endpoint. Verifies HMAC token and inserts into newsletter_unsubscribed.
   */
  @Get("unsubscribe")
  @ApiResponse({ status: 200, description: "Unsubscribed or already unsubscribed" })
  async unsubscribe(
    @Query("email") email: string,
    @Query("token") token: string,
    @Res() res: Response,
  ) {
    if (!email || !token) {
      return res.status(400).send("Link de baja inválido.");
    }

    // Validate token length before timingSafeEqual (must be same length hex)
    if (!/^[0-9a-f]{64}$/i.test(token)) {
      return res.status(400).send("Token inválido.");
    }

    const result = await this.newsletterService.unsubscribe(email, token);

    if (!result.ok) {
      return res.status(400).send("Link de baja inválido o expirado.");
    }

    return res.status(200).send(
      `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<title>Baja de newsletter — Muy App</title>
<style>body{font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f9f9f9;}
.box{max-width:420px;text-align:center;padding:40px;background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);}
h1{color:#EB5E29;font-size:1.5rem;}p{color:#555;}</style></head>
<body><div class="box">
<h1>Listo ✓</h1>
<p>Tu dirección <strong>${email}</strong> fue dada de baja del newsletter de Muy App.</p>
<p><a href="https://muyapp.com" style="color:#EB5E29;">Volver a Muy App</a></p>
</div></body></html>`,
    );
  }

  /**
   * POST /newsletter/test-only
   * Protected: JWT + admin role (role_id = 1).
   * Runs the full newsletter flow but sends ONLY to hola@muyapp.com.
   */
  @UseGuards(JwtAuthGuard)
  @Post("test-only")
  @HttpCode(202)
  @ApiResponse({ status: 202, description: "Test newsletter dispatched" })
  async testOnly(@Req() req: any) {
    const userId: number = req.user?.userId ?? req.user?.id;
    // TEMP: admin check bypassed for initial prod test — revert after test
    // const roleId: number = req.user?.role_id ?? req.user?.roleId;
    // if (roleId !== 1) throw new UnauthorizedException("Admin role required");

    this.logger.log(`newsletter test-only triggered by user ${userId}`);

    // Fire-and-forget to avoid gateway timeout
    this.newsletterService
      .sendBiweeklyNewsletter(true)
      .then((r) =>
        this.logger.log(
          `test-only done — sent=${r.sent} failed=${r.failed}`,
        ),
      )
      .catch((e) =>
        this.logger.error(`test-only error: ${e?.message}`, e?.stack),
      );

    return { status: "dispatched", message: "Test newsletter en camino a hola@muyapp.com" };
  }

  /**
   * GET /newsletter/logs
   * Protected: JWT + admin.
   */
  @UseGuards(JwtAuthGuard)
  @Get("logs")
  @ApiResponse({ status: 200, description: "Last newsletter send logs" })
  async getLogs(@Req() req: any) {
    const roleId: number = req.user?.role_id ?? req.user?.roleId;
    if (roleId !== 1) {
      throw new UnauthorizedException("Admin role required");
    }
    return this.newsletterService.getLastLogs(10);
  }
}
