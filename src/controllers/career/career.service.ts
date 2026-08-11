import { HttpStatus, Injectable, HttpException, BadRequestException } from '@nestjs/common';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { CareerRepository } from '../../modules/database/repositories/careerRepository.service';
import { FirestorageService } from '../firestorage/firestorage.service';
import { PayloadCareer, PayloadCareerUpdate } from './interfaces/career.interfaces';
@Injectable()
export class CareerService {

    constructor(
        private readonly careerRepository: CareerRepository,
        private readonly imageRepository: ImageRepository,
        private firestorageService: FirestorageService
    ) {}

    async create(request: PayloadCareer, file: {url:string, name:string} | null) {
      if (file) {
         const image =(await this.imageRepository.create(file))
         request.image_id = image.id
      } else {
         request.image_id = null;
      }
      const career = await this.careerRepository.create(request)
      if (!career) throw new BadRequestException(['incorrect data'])

      return career;
   }

   async getAll(faculty_id ?: number | null) {
      return await this.careerRepository.getAll(+faculty_id || null)
   }

   async getById(id:number){
      const career = await this.careerRepository.getById(id)
      return career;
   }

   async update(id:number, request: PayloadCareerUpdate, file: {url:string, name:string} | null){
      const career = await this.careerRepository.getById(id)
      if (!career) throw new HttpException('Career not found', HttpStatus.NOT_FOUND)

      if (file) {
         if (career.image_id) {
            await this.deleteFirebase(career.image_id)
            await this.imageRepository.update(career.image_id, file)
            request.image_id = career.image_id
         } else {
            const image = await this.imageRepository.create(file)
            request.image_id = image.id
         }
      } else {
         request.image_id = career.image_id ?? null
      }
      const payload = Object.assign(career, request)
      const updatedCareer = await this.careerRepository.update(id, payload)
      return updatedCareer;
   }

   async delete(id: number){
      const career = await this.careerRepository.delete(id)
      await this.deleteFirebase(career.image_id)
      await this.imageRepository.delete(career.image_id)

      return {statusCode: 200, message: 'removed'}
   }

   async getWithCorrelatives() {
      return this.careerRepository.getWithCorrelatives(5);
   }

   async deleteFirebase(image_id) {
      let image = await this.imageRepository.getById(image_id)

      image? await this.firestorageService.remove(image.name): null
      return true
   }     

}