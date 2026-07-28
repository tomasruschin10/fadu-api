import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { ResourceCategory } from '../../../models/resourceCategory.entity';
import { SharedService } from 'src/modules/shared/shared.service';
@Injectable()
export class ResourceCategoryRepository {
    constructor(
        @Inject('RESOURCE_CATEGORY_REPOSITORY')
        private resourceCategorysRepository: Repository<ResourceCategory>,
        private sharedService: SharedService
    ) { }


    async create(request): Promise<any> {
        //save resourceCategory
        const resourceCategory = await this.resourceCategorysRepository.create(request)
        await this.resourceCategorysRepository.save(resourceCategory)

        //return
        return resourceCategory
    }

    async getAll(data: { subject?: number | string; subject_id?: number | string; search?: string }): Promise<ResourceCategory[]> {
        const subjectId = data.subject_id ?? data.subject;

        // Build the JOIN condition so active filtering happens at the join level,
        // keeping all categories in the result even when they have no matching resources.
        let joinCondition = 'rr.active = :active';
        const joinParams: Record<string, any> = { active: true };

        if (subjectId) {
            joinCondition += ' AND rr.subject_id = :subjectId';
            joinParams.subjectId = Number(subjectId);
        }

        const qb = this.resourceCategorysRepository.createQueryBuilder('r')
            .leftJoinAndSelect('r.resources', 'rr', joinCondition, joinParams)
            .leftJoinAndSelect('rr.user', 'rru')
            .leftJoinAndSelect('rr.image', 'rri')
            .orderBy('r.id', 'DESC');

        return qb.getMany();
    }


    async getById(id): Promise<ResourceCategory | any> {
        const resourceCategory = await this.resourceCategorysRepository.findOne(id)
        if (!resourceCategory) {
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        }
        return resourceCategory;
    }


    async update(id: number, request): Promise<any> {
        let resourceCategory = await this.resourceCategorysRepository.findOne(id);
        if (!resourceCategory)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);

        resourceCategory = await this.sharedService.updateObject(resourceCategory, request)

        await this.resourceCategorysRepository.save(resourceCategory);

        return resourceCategory;
    }

    async delete(id): Promise<any> {
        const resourceCategory = await this.resourceCategorysRepository.findOne(id);
        if (!resourceCategory)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        await this.resourceCategorysRepository.delete(resourceCategory.id);

        return resourceCategory;

    }

}