import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Opinion } from '../../../models/opinion.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { parseDate } from 'src/utils/helpers';
@Injectable()
export class OpinionRepository {
    constructor(
        @Inject('OPINION_REPOSITORY')
        private opinionRepository: Repository<Opinion>,
        private sharedService: SharedService
    ) { }


    async create(request): Promise<any> {
        //save opinion
        const opinion = await this.opinionRepository.create(request)
        await this.opinionRepository.save(opinion)

        //return
        return opinion
    }

    // proximamente mas de un tag
    //
    async getAll(data: any): Promise<Opinion[] | any> {
        const { query, params } = this.makeQuery(data);
    
        let sql = await this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .innerJoinAndSelect('o.student', 's')
            .select(['o.id'])
            .where(query, params)
            .distinct(true)
            .orderBy('o.id', 'DESC')
            .limit(data.limit)
            .offset(data.offset)
            .getMany();
    
        if (sql.length > 0) {
            const ids = sql.map(a => a.id);
            let finalQuery = `o.id IN (:...ids)`;
            let finalParams: any = { ids };
    
            if (data.career_id && data.career_id.trim() !== '') {
                finalQuery += ` AND s.career_id = :careerId`;
                finalParams.careerId = data.career_id;
            }
    
            if (data.startDate && data.endDate) {
                finalQuery += ` AND o.created_at BETWEEN :startDate AND :endDate`;
                finalParams.startDate = parseDate(data.startDate);
                finalParams.endDate = parseDate(data.endDate);
                finalParams.endDate.setHours(23, 59, 59, 999);
            }
    
            let queryBuilder = this.opinionRepository.createQueryBuilder('o')
                .leftJoinAndSelect('o.opinionTags', 'ot')
                .leftJoinAndSelect('ot.tag', 't')
                .innerJoinAndSelect('o.subject', 'os')
                .innerJoinAndSelect('o.student', 's')
                .innerJoinAndSelect('s.image', 'si')
                .where(finalQuery, finalParams)
                .loadRelationCountAndMap("o.answersCount", "o.answers")
                .orderBy('o.id', 'DESC');
    
            return await queryBuilder.getMany();
        }
        return [];
    }

    async getAllForExport(data: any): Promise<Opinion[] | any> {
        const { query, params } = this.makeQuery(data);
    
        let sql = await this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .innerJoinAndSelect('o.student', 's')
            .select(['o.id'])
            .where(query, params)
            .distinct(true)
            .orderBy('o.id', 'DESC')
            .getMany();
    
        if (sql.length > 0) {
            const ids = sql.map(a => a.id);
            let finalQuery = `o.id IN (:...ids)`;
            let finalParams: any = { ids };
    
            if (data.career_id && data.career_id.trim() !== '') {
                finalQuery += ` AND s.career_id = :careerId`;
                finalParams.careerId = data.career_id;
            }
    
            if (data.startDate && data.endDate) {
                finalQuery += ` AND o.created_at BETWEEN :startDate AND :endDate`;
                finalParams.startDate = parseDate(data.startDate);
                finalParams.endDate = parseDate(data.endDate);
                finalParams.endDate.setHours(23, 59, 59, 999);
            }
    
            let queryBuilder = this.opinionRepository.createQueryBuilder('o')
                .leftJoinAndSelect('o.opinionTags', 'ot')
                .leftJoinAndSelect('ot.tag', 't')
                .innerJoinAndSelect('o.subject', 'os')
                .innerJoinAndSelect('o.student', 's')
                .innerJoinAndSelect('s.image', 'si')
                .where(finalQuery, finalParams)
                .loadRelationCountAndMap("o.answersCount", "o.answers")
                .orderBy('o.id', 'DESC');
    
            return await queryBuilder.getMany();
        }
        return [];
    }
    makeQuery(data) {
        let query = "";
        let params:any = {};
    
        if (data.tags) {
            query = "(";
            data.tags.forEach((tag, index) => {
                if (index > 0) query += ' OR ';
                query += `ot.tag_id = :tag${index}`;
                params[`tag${index}`] = tag;
            });
            query += ")";
        }
    
        if (data.student_id) {
            if (query !== "") query += ' AND ';
            query += `o.student_id = :studentId`;
            params.studentId = data.student_id;
        }
    
        if (data.subject_id) {
            if (query !== "") query += ' AND ';
            query += `o.subject_id = :subjectId`;
            params.subjectId = data.subject_id;
        }
    
        if (data.search) {
            if (query !== "") query += ' AND ';
            query += `(o.description LIKE :search OR o.title LIKE :search)`;
            params.search = `%${data.search}%`;
        }
    
        if (data.career_id && data.career_id.trim() !== '') {
            if (query !== "") query += ' AND ';
            query += `s.career_id = :careerId`;
            params.careerId = data.career_id;
        }
    
        if (data.startDate && data.endDate) {
            if (query !== "") query += ' AND ';
            query += `o.created_at BETWEEN :startDate AND :endDate`;
            params.startDate = parseDate(data.startDate);
            params.endDate = parseDate(data.endDate);
            params.endDate.setHours(23, 59, 59, 999);
        }
    
        return { query, params };
    }


    async getById(id): Promise<Opinion | any> {
        const opinion =  await this.opinionRepository
        .createQueryBuilder('o')
        .leftJoinAndSelect('o.opinionTags', 'ot')
        .leftJoinAndSelect('ot.tag', 't')
        .leftJoinAndSelect('o.subject', 's')
        .loadRelationCountAndMap('s.opinionsCount', 's.opinions')
        .where(`o.id = ${id}`)
        .getOne();
      
        if (!opinion) {
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        }
        return opinion;
    }

    async findOpinion(id): Promise<Opinion | string> {
        return await this.opinionRepository.findOne(id)
    }


    async update(id: number, request): Promise<any> {
        let opinion = await this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .leftJoinAndSelect('ot.tag', 't')
            .where(`o.id = ${id}`)
            .getOne()

        if (!opinion)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);

        opinion = await this.sharedService.updateObject(opinion, request)

        await this.opinionRepository.save(opinion);

        return opinion;
    }

    async delete(id): Promise<any> {
        const opinion = await this.opinionRepository.findOne(id);
        if (!opinion)
            throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
        await this.opinionRepository.delete(opinion.id);

        return opinion;

    }

}
