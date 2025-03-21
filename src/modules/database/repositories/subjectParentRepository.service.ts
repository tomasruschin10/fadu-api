import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository, FindManyOptions } from "typeorm";
import { SubjectParent } from '../../../models/subjectParent.entity';
import { SharedService } from 'src/modules/shared/shared.service';
@Injectable()
export class SubjectParentRepository {
    constructor(
        @Inject('SUBJECT_PARENT_REPOSITORY')
        private subjectParentsRepository: Repository<SubjectParent>,
        private sharedService: SharedService
    ) {}


    async create(request): Promise<any>{
        //save subjectParent
        const subjectParent = await this.subjectParentsRepository.create(request)
        await this.subjectParentsRepository.save(subjectParent)
        
        //return
        return subjectParent
    }

    async getAll(): Promise<SubjectParent[] | string> {
        return await this.subjectParentsRepository.createQueryBuilder('s')
            .getMany()
    }


    async getById(id): Promise<SubjectParent | any> {
        const subjectParent = await this.subjectParentsRepository.createQueryBuilder('s')
            .where(`s.id = ${id}`)
            .getOne()
        if (!subjectParent) {
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        }
        return subjectParent;
    }


    async update(id: number, request): Promise<any> {
        let subjectParent = await this.subjectParentsRepository.findOne(id);
        if (!subjectParent)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        
        subjectParent = await this.sharedService.updateObject(subjectParent, request)

        await this.subjectParentsRepository.save(subjectParent);

        return subjectParent;
    }

    async delete(id): Promise<any> {
        const subjectParent = await this.subjectParentsRepository.findOne(id);
        if (!subjectParent)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        await this.subjectParentsRepository.delete(subjectParent.id);

        return subjectParent;

    }

    async deleteMany(data, id): Promise<any> {
        try {
            await this.subjectParentsRepository.createQueryBuilder()
                .delete()
                .where(`subject_id = ${id} AND subject_parent_id IN(${data})`)
                .execute()
        } catch (error) {
            
        }

        return 'success';

    }

    async deleteAllBySubjectId(subjectId: number): Promise<void> {
        try {
            await this.subjectParentsRepository.createQueryBuilder()
                .delete()
                .where("subject_id = :subjectId", { subjectId })
                .execute();
        } catch (error) {
            // Manejo de errores si es necesario
            console.error("Error deleting subjectParents by subjectId:", error);
            throw new HttpException("Failed to delete subjectParents by subjectId", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

  async getAllParentDependencies(subjectId: number): Promise<SubjectParent[]> {
    const subjectParents = await this.subjectParentsRepository
      .createQueryBuilder('s')
      .where('s.subject_parent_id = :subjectId', { subjectId })
      .getMany();

    return subjectParents;
  }
}
