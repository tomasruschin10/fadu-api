import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { PassportModule } from '@nestjs/passport';
import {UserController} from "./user.controller";
import { JwtModule } from '@nestjs/jwt';
import * as config from "config";
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserActionService } from '../userAction/userAction.service';

@Module({
    controllers: [UserController],
    imports: [PassportModule,
        // JwtModule.register({
        //     secret: config.get("keys.jwtKey"),
        //     signOptions: { expiresIn: config.get("globals.expJWT") },
        // }),
         SharedModule],
    providers: [UserService, UserActionService],
})
export class UserModule {}
