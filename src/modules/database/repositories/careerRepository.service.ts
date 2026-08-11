import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Career } from '../../../models/career.entity';
import { SharedService } from 'src/modules/shared/shared.service';
@Injectable()
export class CareerRepository {
    constructor(
        @Inject('CAREER_REPOSITORY')
        private careersRepository: Repository<Career>,
        private sharedService: SharedService
    ) {}


    async create(request): Promise<any>{
        //save career
        const career = await this.careersRepository.create(request)
        await this.careersRepository.save(career)
        
        //return
        return career
    }

    async getAll(faculty_id?: number): Promise<Career[] | string> {
        let query;
        if (faculty_id) {
            query = this.careersRepository.find({
                where: { faculty_id },
                relations: ['image']
            });
        } else {
            query = this.careersRepository.find({
                relations: ['image']
            });
        }
        return await query;
    }


    async getById(id): Promise<Career> {
        const career = await this.careersRepository.createQueryBuilder('c')
            .innerJoinAndSelect('c.image', 'ci')
            .where(`c.id = ${id}`)
            .getOne()
        if (!career) {
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        }
        return career;
    }


    async update(id: number, request): Promise<Career> {
        await this.careersRepository.update(id, request);
        return await this.careersRepository.findOne(id, { relations: ['image'] });
    }

    async delete(id): Promise<any> {
        const career = await this.careersRepository.findOne(id);
        if (!career)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND);
        await this.careersRepository.delete(career.id);

        return career;

    }

    async getWithCorrelatives(minSubjects: number): Promise<{
        id: number;
        name: string;
        faculty_name: string;
        subjects_with_correlatives: number;
    }[]> {
        const rows = await this.careersRepository.manager.query(
            `SELECT
               c.id                          AS id,
               c.name                        AS name,
               f.title                       AS faculty_name,
               COUNT(DISTINCT sp.subject_id) AS subjects_with_correlatives
             FROM subject_parents sp
             JOIN subjects s           ON s.id  = sp.subject_id
             JOIN subject_categories sc ON sc.id = s.subject_category_id
             JOIN careers c            ON c.id  = sc.career_id
             JOIN faculties f          ON f.id  = c.faculty_id
             GROUP BY c.id, c.name, f.title
             HAVING COUNT(DISTINCT sp.subject_id) >= ?
             ORDER BY f.title, c.name`,
            [minSubjects]
        );
        return rows.map(r => ({
            id:                         Number(r.id),
            name:                       r.name,
            faculty_name:               r.faculty_name,
            subjects_with_correlatives: Number(r.subjects_with_correlatives),
        }));
    }

}