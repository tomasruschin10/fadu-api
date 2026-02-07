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

}