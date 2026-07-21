import { Controller, Get, Header, Query, UseGuards } from '@nestjs/common';
import { ConsentService } from './consent.service';
import { NewsletterService } from 'src/controllers/newsletter/newsletter.service';
import { JwtAuthGuard } from 'src/controllers/auth/jwt-auth.guard';
import { AdminGuard } from 'src/controllers/auth/admin.guard';

@Controller('consent')
export class ConsentController {
  constructor(
    private readonly consentService: ConsentService,
    private readonly newsletterService: NewsletterService,
  ) {}

  @Get('opt-in')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async optIn(
    @Query('email') email: string,
    @Query('token') token: string,
  ): Promise<string> {
    return this.consentService.processOptIn(email, token);
  }

  @Get('opt-out')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async optOut(
    @Query('email') email: string,
    @Query('token') token: string,
  ): Promise<string> {
    return this.consentService.processOptOut(email, token);
  }

  @Get('generate-link')
  @UseGuards(JwtAuthGuard, AdminGuard)
  generateLink(
    @Query('email') email: string,
    @Query('type') type: 'opt-in' | 'opt-out',
  ): { url: string } {
    if (type === 'opt-in') {
      return { url: this.newsletterService.buildOptInUrl(email) };
    }
    return { url: this.newsletterService.buildOptOutUrl(email) };
  }
}
