import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Opinion } from '../../../models/opinion.entity';
import { SharedService } from 'src/modules/shared/shared.service';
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
    async getAll(data): Promise<Opinion[] | any> {
        let query = this.makeQuery(data)
        let sql = await this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .innerJoinAndSelect('o.student', 's')
            .select(['o.id'])
            .where(query)
            .distinct(true)
            .orderBy('o.id', 'DESC')
            .limit(data.limit)
            .offset(data.offset)
            .getMany()


        if (sql.length > 0) {

            const ids = sql.map(a => a.id).join(',')
            query = `o.id IN (${ids})`
      
            if (data.career_id && data.career_id.trim() !== '') {
              query += ` AND s.career_id = ${data.career_id}`
            }

            return await this.opinionRepository.createQueryBuilder('o')
                .leftJoinAndSelect('o.opinionTags', 'ot')
                .leftJoinAndSelect('ot.tag', 't')
                .innerJoinAndSelect('o.subject', 'os')
                .innerJoinAndSelect('o.student', 's')
                .innerJoinAndSelect('s.image', 'si')
                .where(query)
                .loadRelationCountAndMap("o.answersCount", "o.answers")
                .orderBy('o.id', 'DESC')
                .getMany()
        }
        return []
    }

    makeQuery(data) {

        let query = ""
        if (data.tags) {
            query = "("
            for (let tag of data.tags) {
                if (query != "(") query += ' OR '
                query += `ot.tag_id = ${tag}`
            }
            query += ")"
        }

        if (data.student_id) {
            if (query != "") query += ' AND '
            query += `o.student_id = ${data.student_id}`
        }
        if (data.subject_id) {
            if (query != "") query += ' AND '
            query += `o.subject_id = ${data.subject_id}`
        }
        if (data.search) {
            if (query != "") query += ' AND '
            query += `(o.description LIKE '%${data.search}%' OR o.title LIKE '%${data.search}%')`
        }
        if (data.career_id && data.career_id.trim() !== '') {
            if (query != "") query += ' AND '
            query += ` s.career_id = ${data.career_id}`
        }

        return query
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
