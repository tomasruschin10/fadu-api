import { Controller, Get, Header, Query } from '@nestjs/common';
import { ConsentService } from './consent.service';

@Controller('consent')
export class ConsentController {
  constructor(private readonly consentService: ConsentService) {}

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
}
