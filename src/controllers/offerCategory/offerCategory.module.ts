import { Module } from '@nestjs/common';
import { OfferCategoryService } from './offerCategory.service';
import { PassportModule } from '@nestjs/passport';
import {OfferCategoryController} from "./offerCategory.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { CareerService } from '../career/career.service';

@Module({
    controllers: [OfferCategoryController],
    imports: [PassportModule,
         SharedModule],
    providers: [OfferCategoryService, CareerService],
})
export class OfferCategoryModule {}
