import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GuestOpinion } from 'src/models/guestOpinion.entity';
import { UserRole } from 'src/models/userRole.entity';
import { ReviewerGuard } from './reviewer.guard';
import { GuestOpinionController } from './guestOpinion.controller';
import { GuestOpinionService } from './guestOpinion.service';

@Module({
  imports: [
    PassportModule,
    ThrottlerModule.forRoot({ ttl: 3600, limit: 20 }),
    TypeOrmModule.forFeature([GuestOpinion, UserRole]),
  ],
  controllers: [GuestOpinionController],
  providers: [GuestOpinionService, ReviewerGuard],
})
export class GuestOpinionModule {}
