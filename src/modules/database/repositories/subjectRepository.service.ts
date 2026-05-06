import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Subject } from '../../../models/subject.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { PayloadSubject } from 'src/controllers/subject/interfaces/subject.interfaces';
@Injectable()
export class SubjectRepository {
    constructor(
        @Inject('SUBJECT_REPOSITORY')
        private subjectsRepository: Repository<Subject>,
        private sharedService: SharedService
    ) {}


    async create(request): Promise<any>{
        //save subject
        const subject = await this.subjectsRepository.create(request)
        await this.subjectsRepository.save(subject)
        
        //return
        return subject
    }

    async createMany(payload: PayloadSubject[]): Promise<Subject[]> {
        //save subjects
        const subjects = await this.subjectsRepository.create(payload)
        await this.subjectsRepository.save(subjects)
        
        //return
        return subjects
    }

    async getAll(career): Promise<Subject[] | string> {
        return await this.subjectsRepository.createQueryBuilder('s')
            .innerJoinAndSelect('s.subjectCategory', 'ss')
            .where(career ? `ss.career_id = ${career}`:'')
            .loadRelationCountAndMap("s.opinionsCount", "s.opinions")
            .leftJoinAndSelect("s.subjectParent", "sp")
            .leftJoinAndSelect("sp.parent", "parent")
            .leftJoinAndSelect("s.countRequirements", "cr")
            .orderBy('s.id', 'DESC')
            .getMany()
    }

    async getMany() {
        return await this.subjectsRepository.createQueryBuilder('s')
            .innerJoinAndSelect('s.subjectCategory', 'ss')
            .loadRelationCountAndMap("s.opinionsCount", "s.opinions")
            .orderBy('s.id', 'DESC')
            .getMany()
    }

    async getManyByIds(ids: number[]):Promise<Subject[]> {
        return await this.subjectsRepository.createQueryBuilder('s')
            .where(`s.id IN (${ids.join(',')})`)
            .innerJoinAndSelect('s.subjectCategory', 'ss')
            .loadRelationCountAndMap("s.opinionsCount", "s.opinions")
            .orderBy('s.id', 'DESC')
            .getMany()
    }

    async getManyByCategory(categoryId:number): Promise<Subject[]> {
        const subjects = await this.subjectsRepository.find({ subject_category_id: categoryId });
        return subjects;
    }


    async getById(id): Promise<Subject | any> {
        const subject = await this.subjectsRepository.createQueryBuilder('s')
            .innerJoinAndSelect('s.subjectCategory', 'ss')
            .leftJoinAndSelect('s.userSubject', 'su')
            .where(`s.id = ${id}`)
            .getOne()
        if (!subject) {
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        }
        return subject;
    }


    async update(id: number, request): Promise<any> {
        let subject = await this.subjectsRepository.findOne(id);
        if (!subject)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        
        subject = await this.sharedService.updateObject(subject, request)

        await this.subjectsRepository.save(subject);

        return subject;
    }

    async delete(id): Promise<any> {
        const subject = await this.subjectsRepository.findOne(id);
        if (!subject)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        await this.subjectsRepository.delete(subject.id);

        return subject;

    }

    async deleteMany(data): Promise<any> {
        try {
            await this.subjectsRepository.createQueryBuilder().delete().where(`id IN(${data})`).execute()
        } catch (error) {
            
        }

        return 'success';

    }

    async getByIds(ids: number[]): Promise<Subject[]> {
      if (ids.length === 0) return [];

      const subjects = await this.subjectsRepository
      .createQueryBuilder('s')
      .where(`s.id IN (${ids.join(',')})`)
      .getMany()

      return subjects;
    }

    async getManyByFaculty(facultyId: number): Promise<Subject[]> {
        return await this.subjectsRepository.find({ faculty_id: facultyId });
    }

    async getChairsForSitemap(): Promise<{ subject_id: number; subject_name: string; professor: string; opinion_count: number }[]> {
        return this.subjectsRepository.manager.query(`
            SELECT
                o.subject_id,
                s.name AS subject_name,
                o.professor,
                COUNT(*) AS opinion_count
            FROM opinions o
            LEFT JOIN subjects s ON s.id = o.subject_id
            WHERE o.professor IS NOT NULL AND o.professor != ''
            GROUP BY o.subject_id, s.name, o.professor
            HAVING COUNT(*) >= 3
            ORDER BY opinion_count DESC
        `);
    }

    // TEMPORAL: borrar después del análisis SEO de cátedras
    async getChairStats(): Promise<{ catedras_total: number; catedras_con_min_3_opinions: number; total_opinions_con_professor: number }> {
        const [row1] = await this.subjectsRepository.manager.query(`
            SELECT
                COUNT(DISTINCT CONCAT(subject_id, '|', professor)) AS pares_unicos,
                COUNT(*)                                            AS total_opinions_con_professor
            FROM opinions
            WHERE professor IS NOT NULL AND professor != ''
        `);
        const [row2] = await this.subjectsRepository.manager.query(`
            SELECT COUNT(DISTINCT CONCAT(subject_id, '|', professor)) AS catedras_con_min_3
            FROM (
                SELECT subject_id, professor, COUNT(*) AS cnt
                FROM opinions
                WHERE professor IS NOT NULL AND professor != ''
                GROUP BY subject_id, professor
                HAVING cnt >= 3
            ) sub
        `);
        return {
            catedras_total:               Number(row1.pares_unicos),
            catedras_con_min_3_opinions:  Number(row2.catedras_con_min_3),
            total_opinions_con_professor: Number(row1.total_opinions_con_professor),
        };
    }
}