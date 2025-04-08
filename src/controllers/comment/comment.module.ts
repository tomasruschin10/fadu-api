import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { CommentController } from './comment.controller';
import { CommentService } from './comment.service';

@Module({
  controllers: [CommentController],
  imports: [PassportModule, SharedModule],
  providers: [CommentService],
})
export class CommentsModule {}