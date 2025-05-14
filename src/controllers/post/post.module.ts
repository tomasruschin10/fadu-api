import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { FirestorageService } from '../firestorage/firestorage.service';
import { UserActionService } from '../userAction/userAction.service';

@Module({
  controllers: [PostController],
  imports: [PassportModule, SharedModule],
  providers: [PostService, FirestorageService, UserActionService],
})
export class PostsModule {}
