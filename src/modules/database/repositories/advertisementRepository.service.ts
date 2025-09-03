import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Advertisement } from '../../../models/advertisement.entity';
import { SharedService } from 'src/modules/shared/shared.service';
@Injectable()
export class AdvertisementRepository {
    constructor(
        @Inject('ADVERTISEMENT_REPOSITORY')
        private advertisementsRepository: Repository<Advertisement>,
        private sharedService: SharedService
    ) {}


    async create(request): Promise<any>{
        //save advertisement
        const advertisement = await this.advertisementsRepository.create(request)
        await this.advertisementsRepository.save(advertisement)
        
        //return
        return advertisement
    }

    async getAll(active, faculty_id: number | null): Promise<Advertisement[] | string> {
        let date = new Date(Date.now()).toISOString()
        const query = this.advertisementsRepository.createQueryBuilder('a')
            .innerJoinAndSelect('a.image', 'ai')
            .innerJoinAndSelect('a.partner', 'ap')
            .leftJoinAndSelect('a.career', 'ac')
            .where(active && active == 'active' ? `a.date_start <= '${date}' && a.date_end >= '${date}'`:'')
            .orderBy('a.order', 'ASC')
        
        if (faculty_id) {
            query.andWhere(`a.faculty_id = ${faculty_id}`)
        }

        return await query.getMany()
    }

    async getByKey(key, career_id, faculty_id: number | null): Promise<Advertisement[] | string> {
        // Create a query builder for advertisements
        const query = this.advertisementsRepository.createQueryBuilder('a')
            .innerJoinAndSelect('a.image', 'ai')
            .innerJoinAndSelect('a.partner', 'ap')
            .leftJoinAndSelect('a.career', 'ac')
            .where('a.key = :key', { key });

        query.andWhere('DATE(a.date_start) <= DATE(NOW()) AND DATE(a.date_end) >= DATE(NOW())');
        
        query.orderBy('a.order', 'ASC');

        if (career_id) {
            query.andWhere('(a.career_id = :careerId OR a.career_id IS NULL)', { careerId: career_id });
        }

        if (faculty_id) {
            query.andWhere(`a.faculty_id = :facultyId`, { facultyId: faculty_id });
        }

        return await query.getMany();
    }


    async getById(id): Promise<Advertisement | string> {
        const advertisement = await this.advertisementsRepository.createQueryBuilder('a')
            .innerJoinAndSelect('a.image', 'ai')
            .innerJoinAndSelect('a.partner', 'ap')
            .leftJoinAndSelect('a.career', 'ac')
            .leftJoinAndSelect('a.promotion', 'apr')
            .where(`a.id = ${id}`)
            .getOne()
        if (!advertisement) {
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        }
        return advertisement;
    }


    async update(id: number, request): Promise<any> {
        let advertisement = await this.advertisementsRepository.findOne(id);
        if (!advertisement)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        
        advertisement = await this.sharedService.updateObject(advertisement, request)
        advertisement.career_id = request.career_id == null ?  null : advertisement.career_id

        await this.advertisementsRepository.save(advertisement);

        return advertisement;
    }

    async delete(id): Promise<any> {
        const advertisement = await this.advertisementsRepository.findOne(id);
        if (!advertisement)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        await this.advertisementsRepository.delete(advertisement.id);

        return advertisement;

    }

}
