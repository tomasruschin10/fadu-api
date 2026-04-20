import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { SubjectCategory } from '../../../models/subjectCategory.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { subjectCategoryBody } from 'src/controllers/subjectCategory/interfaces/subjectCategory.interfaces';
@Injectable()
export class SubjectCategoryRepository {
    constructor(
        @Inject('SUBJECT_CATEGORY_REPOSITORY')
        private subjectCategorysRepository: Repository<SubjectCategory>,
        private sharedService: SharedService
    ) { }


    async create(request: subjectCategoryBody): Promise<SubjectCategory> {
        //save subjectCategory
        const subjectCategory = await this.subjectCategorysRepository.create(request)
        await this.subjectCategorysRepository.save(subjectCategory)
        //return
        return subjectCategory
    }

    async getAll(id): Promise<SubjectCategory[] | any> {
        const qb = this.subjectCategorysRepository.createQueryBuilder('s')
            .leftJoinAndSelect('s.subject', 'ss')
            .leftJoinAndSelect('ss.subjectParent', 'ssp')
            .leftJoinAndSelect('ssp.parent', 'ssps')
            .leftJoinAndSelect('ss.countRequirements', 'cr')
            .loadRelationCountAndMap('ss.opinionsCount', 'ss.opinions');

        if (id) {
            qb.where('s.career_id = :id', { id });
        }

        return await qb.getMany();
    }

    async getById(id): Promise<SubjectCategory> {
        const subjectCategory = await this.subjectCategorysRepository.findOne(id)
        if (!subjectCategory) {
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        }
        return subjectCategory;
    }


    async update(id: number, request): Promise<any> {

        await this.subjectCategorysRepository.update(id, request);
        const subjectCategory = await this.subjectCategorysRepository.findOne(id);
        return subjectCategory;
    }

    async delete(id): Promise<any> {
        const subjectCategory = await this.subjectCategorysRepository.findOne(id);
        if (!subjectCategory)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        await this.subjectCategorysRepository.delete(subjectCategory.id);

        return subjectCategory;

    }

}