import { HttpStatus, Injectable, HttpException, BadRequestException, Logger } from '@nestjs/common';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { ResourceCategoryRepository } from 'src/modules/database/repositories/resourceCategoryRepository.service';
import { ResourceRepository } from '../../modules/database/repositories/resourceRepository.service';
import { FirestorageService } from '../firestorage/firestorage.service';
import { Resource } from 'src/models/resource.entity';
import { NotificationService } from '../notifications/notification.service';
@Injectable()
export class ResourceService {
   private readonly logger = new Logger(ResourceService.name);

   constructor(
      private readonly resourceRepository: ResourceRepository,
      private readonly imageRepository: ImageRepository,
      private firestorageService: FirestorageService,
      private readonly notifications: NotificationService,
   ) { }

   async create(request: any, file) {
      request.image_id = (await this.imageRepository.create(file)).id

      let resource = await this.resourceRepository.create(request)
      if (!resource) throw new BadRequestException(['incorrect data'])

      resource = await this.resourceRepository.getById(resource.id)

      // Fire-and-forget: notify users currently cursando this subject (in-app only).
      this.notifyMaterialCreated(resource).catch((e) =>
         this.logger.warn(`material notify failed: ${e?.message}`),
      );

      return resource;
   }

   private async notifyMaterialCreated(resource: any) {
      const subjectId = resource?.subject_id;
      if (!subjectId) return;
      const userIds = await this.notifications.getUsersInProgressForSubject(subjectId);
      if (userIds.length === 0) return;
      const subjectName = resource?.subject?.name ?? 'una materia que cursás';
      await this.notifications.sendMany(
         userIds,
         'Nuevo material disponible',
         `Se subió material a ${subjectName}`,
         'material',
         resource.id,
         'in_app_only',
      );
   }
   async updateOfferApprovedStatus(id: number) {
      const resource = await this.resourceRepository.getById(id) as Resource;
      const updateData = { active: !resource.active};
      console.log(resource, updateData)
      return await this.resourceRepository.update(id, updateData)
   }
   async getAll() {
      const resources = await this.resourceRepository.getAll()
      return resources;
   }

   async getFirstByCareer() {
      const resources = await this.resourceRepository.getAllFirstByCareer()
      return resources;
   }

   async getAllActive() {
      const resources = await this.resourceRepository.getAllActive()
      return resources;
   }

   async getById(id: number) {
      const resource = await this.resourceRepository.getById(id)
      return resource;
   }

   async update(id: number, request: any, file) {

      let resource = await this.resourceRepository.update(id, request)

      if (file) {
         await this.deleteFirebase(resource.image_id)
         await this.imageRepository.update(resource.image_id, file)
      }

      resource = await this.resourceRepository.getById(resource.id)
      
      return resource;
   }

   async delete(id: number) {
      const resource = await this.resourceRepository.delete(id)
      await this.deleteFirebase(resource.image_id)
      await this.imageRepository.delete(resource.image_id)

      return { statusCode: 200, message: 'removed' }
   }

   async deleteFirebase(image_id) {
      let image = await this.imageRepository.getById(image_id)

      image ? await this.firestorageService.remove(image.name) : null
      return true
   }

}