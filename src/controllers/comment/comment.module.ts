import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { CommentController } from './comment.controller';
import { CommentService } from './comment.service';
import { UserActionService } from '../userAction/userAction.service';

@Module({
  controllers: [CommentController],
  imports: [PassportModule, SharedModule],
  providers: [CommentService, UserActionService],
})
export class CommentsModule {}