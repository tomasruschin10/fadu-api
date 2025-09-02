import { HttpStatus, Injectable, HttpException, BadRequestException } from '@nestjs/common';
import { OfferCategoryRepository } from '../../modules/database/repositories/offerCategoryRepository.service';
import { CareerService } from '../career/career.service';
import { CareerRepository } from '@/modules/database/repositories/careerRepository.service';
@Injectable()
export class OfferCategoryService {

    constructor(
        private readonly offerCategoryRepository: OfferCategoryRepository,
        private careerRepository: CareerRepository
    ) {}

    async create(request: any){

      const offerCategory = await this.offerCategoryRepository.create(request)
      if (!offerCategory) throw new BadRequestException(['incorrect data'])     

      return offerCategory;
   }

   async getAll(career_id, search){
      const career = await this.careerRepository.getById(career_id)
      const offerCategorys = await this.offerCategoryRepository.getAll(career_id, search, career.faculty_id)
      return offerCategorys;
   }

   async getById(id:number){
      const offerCategory = await this.offerCategoryRepository.getById(id)
      return offerCategory;
   }

   async update(id:number, request: any){

      const offerCategory = await this.offerCategoryRepository.update(id, request)

      return offerCategory;
   }

   async delete(id: number){
      const offerCategory = await this.offerCategoryRepository.delete(id)


      return {statusCode: 200, message: 'removed'}
   }

     

}