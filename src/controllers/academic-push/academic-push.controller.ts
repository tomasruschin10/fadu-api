import { Controller, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/controllers/auth/jwt-auth.guard';
import { AdminGuard } from 'src/controllers/auth/admin.guard';
import { AcademicPushService } from './academic-push.service';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('admin')
export class AcademicPushController {
  constructor(private readonly academicPushService: AcademicPushService) {}

  /**
   * POST /admin/trigger-academic-push?event_id=X&dry_run=true
   *
   * Trigger the academic push job for a specific event (or today's events).
   * Use dry_run=true to preview without actually sending.
   * Set PUSH_TEST_USER_ID env var to limit sends to a single test user.
   */
  @Post('trigger-academic-push')
  async trigger(
    @Query('event_id') eventIdStr?: string,
    @Query('dry_run') dryRunStr?: string,
  ) {
    const eventId = eventIdStr ? parseInt(eventIdStr, 10) : undefined;
    const dryRun = dryRunStr === 'true' || dryRunStr === '1';

    return this.academicPushService.triggerForDate(new Date(), dryRun, eventId);
  }
}
