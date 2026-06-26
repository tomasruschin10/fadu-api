import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { UserSubject } from '../../../models/userSubject.entity';
import { SharedService } from 'src/modules/shared/shared.service';
@Injectable()
export class UserSubjectRepository {
    constructor(
        @Inject('USER_SUBJECT_REPOSITORY')
        private userSubjectsRepository: Repository<UserSubject>,
        private sharedService: SharedService
    ) {}


    async create(request): Promise<any>{
        //save userSubject
        const userSubject = await this.userSubjectsRepository.create(request)
        await this.userSubjectsRepository.save(userSubject)
        
        //return
        return userSubject
    }

    async getAll(id?,career_id?): Promise<UserSubject[] | any> {
      const qb = this.userSubjectsRepository.createQueryBuilder('u')
        .leftJoinAndSelect('u.extra_score', 'ue')
        .innerJoin('u.subject', 'us')
        .innerJoin('us.subjectCategory', 'usc')
        .orderBy('u.id', 'DESC');

      if (id && career_id) {
        qb.where('u.user_id = :user_id AND usc.career_id = :career_id', { user_id: id, career_id });
      } else if (id) {
        qb.where('u.user_id = :user_id', { user_id: id });
      }

      return await qb.getMany();
    }


    async getById(id): Promise<UserSubject | string> {
        const userSubject = await this.userSubjectsRepository.findOne(id)
        if (!userSubject) {
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        }
        return userSubject;
    }


    async update(id: number, request): Promise<any> {
        // console.log(request)
        let userSubject: any = await this.userSubjectsRepository.findOne(id);
        if (!userSubject)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        
        if (request.score == 0) userSubject.score = 0
        userSubject = await this.sharedService.updateObject(userSubject, request)
        // console.log(userSubject)
        await this.userSubjectsRepository.save(userSubject);

        return userSubject;
    }

    async delete(id): Promise<any> {
        const userSubject = await this.userSubjectsRepository.findOne(id);
        if (!userSubject)
            throw new HttpException('error! record not found',HttpStatus.NOT_FOUND); 
        await this.userSubjectsRepository.delete(userSubject.id);

        return userSubject;

    }

  async checkIdsAndUser(user_id: number, subject_ids: number[]) {
    if (subject_ids.length === 0) return [];

    const userSubjects = await this.userSubjectsRepository
      .createQueryBuilder('u')
      .where(`u.user_id = ${user_id} AND u.subject_id IN (${subject_ids.join(',')})`)
      .getMany()

    return userSubjects;
  }

  async checkIfExistsAllRegisters(user_id: number, subject_ids: number[]): Promise<boolean> {
    const userSubjects = await this.userSubjectsRepository
      .createQueryBuilder('u')
      .where(`u.user_id = ${user_id} AND u.subject_id IN (${subject_ids.join(',')})`)
      .getMany()
    return userSubjects.length === subject_ids.length;
  }

  async deleteByIds(user_id: number, ids: number[]): Promise<any> {

    if (ids.length === 0) return false;

    const result = await this.userSubjectsRepository
      .createQueryBuilder()
      .delete()
      .from('user_subjects')
      .where('user_id = :user_id AND subject_id IN (:...ids)', { user_id, ids })
      .execute();

    return result;
  }

  async getInProgress(userId: number): Promise<{ subjectId: number; name: string; chairs: string[] }[]> {
    const rows = await this.userSubjectsRepository
      .createQueryBuilder('us')
      .innerJoin('us.subject', 's')
      .select(['us.subject_id as subjectId', 's.name as name', 's.chairs as chairs'])
      .where('us.user_id = :userId AND us.status = :status', { userId, status: 'in_progress' })
      .getRawMany();

    return rows.map((r: any) => ({
      subjectId: Number(r.subjectId),
      name: String(r.name ?? ''),
      chairs: r.chairs
        ? String(r.chairs).split(',').map((c: string) => c.trim()).filter(Boolean)
        : [],
    }));
  }

}
