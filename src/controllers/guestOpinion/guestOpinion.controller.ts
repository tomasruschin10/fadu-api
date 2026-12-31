import { Body, Controller, Get, HttpCode, Injectable, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ReviewerGuard } from './reviewer.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { GuestOpinionDto } from './guestOpinion.dto';
import { GuestOpinionService } from './guestOpinion.service';

/** Detrás del proxy todos llegan con la misma IP: se usa la del visitante. */
@Injectable()
export class VisitorThrottlerGuard extends ThrottlerGuard {
  protected getTracker(req: Record<string, any>): string {
    const forwarded = String(req.headers?.['do-connecting-ip'] || req.headers?.['x-forwarded-for'] || '');
    return forwarded.split(',')[0].trim() || req.ip;
  }
}

@ApiTags('Guest opinion')
@Controller('guest-opinion')
export class GuestOpinionController {
  constructor(private readonly service: GuestOpinionService) {}

  @UseGuards(VisitorThrottlerGuard)
  @Throttle(20, 3600)
  @Post()
  create(@Body() dto: GuestOpinionDto) {
    return this.service.create(dto);
  }

  @UseGuards(JwtAuthGuard, ReviewerGuard)
  @Get('totals')
  totals() {
    return this.service.totals();
  }

  @UseGuards(JwtAuthGuard, ReviewerGuard)
  @Get('pending')
  pending() {
    return this.service.listPending();
  }

  @UseGuards(JwtAuthGuard, ReviewerGuard)
  @HttpCode(200)
  @Post(':id/approve')
  approve(@Param('id', ParseIntPipe) id: number) {
    return this.service.approve(id);
  }

  @UseGuards(JwtAuthGuard, ReviewerGuard)
  @HttpCode(200)
  @Post(':id/reject')
  reject(@Param('id', ParseIntPipe) id: number) {
    return this.service.reject(id);
  }
}
