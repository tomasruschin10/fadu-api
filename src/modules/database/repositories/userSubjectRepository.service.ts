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

  async isEnrolledInProgress(userId: number, subjectId: number): Promise<boolean> {
    const row = await this.userSubjectsRepository.findOne({
      where: { user_id: userId, subject_id: subjectId, status: 'in_progress' } as any,
    });
    return !!row;
  }

  async getCompanions(subjectId: number, requestingUserId: number): Promise<any[]> {
    return this.userSubjectsRepository.manager.query(`
      SELECT
        u.id,
        u.name,
        LEFT(u.lastname, 1)   AS lastname_initial,
        u.instagram,
        u.web,
        u.linkedin,
        u.behance,
        i.name                AS image_name,
        sc.year               AS subject_year
      FROM user_subjects us
      JOIN users              u   ON u.id   = us.user_id
      JOIN subjects           sub ON sub.id = us.subject_id
      JOIN subject_categories sc  ON sc.id  = sub.subject_category_id
      LEFT JOIN images        i   ON i.id   = u.image_id
      WHERE
        us.subject_id = ?
        AND us.status = 'in_progress'
        AND us.user_id != ?
        AND u.is_visible = 1
        AND u.birthdate IS NOT NULL
        AND TIMESTAMPDIFF(YEAR, u.birthdate, CURDATE()) >= 18
    `, [subjectId, requestingUserId]);
  }

  async getCompanionsSummary(
    callerId: number,
  ): Promise<{ subject_id: number; name: string; count: number; total_count: number }[]> {
    // Query 1: per-subject companion counts (LEFT JOIN so count=0 rows are included)
    const rows: any[] = await this.userSubjectsRepository.manager.query(`
      SELECT
        s.id                     AS subject_id,
        s.name                   AS name,
        COUNT(other.user_id)     AS count
      FROM user_subjects     caller
      JOIN subjects          s      ON s.id             = caller.subject_id
      LEFT JOIN user_subjects other ON other.subject_id = caller.subject_id
                                    AND other.status    = 'in_progress'
                                    AND other.user_id  != ?
      LEFT JOIN users        u      ON u.id             = other.user_id
                                    AND u.is_visible    = 1
                                    AND u.birthdate    IS NOT NULL
                                    AND TIMESTAMPDIFF(YEAR, u.birthdate, CURDATE()) >= 18
      WHERE
        caller.user_id = ?
        AND caller.status = 'in_progress'
      GROUP BY s.id, s.name
      ORDER BY count DESC
    `, [callerId, callerId]);

    // Query 2: distinct companions across ALL in-progress subjects of the caller
    const totalRows: any[] = await this.userSubjectsRepository.manager.query(`
      SELECT COUNT(DISTINCT other.user_id) AS total_count
      FROM user_subjects  caller
      JOIN user_subjects  other ON other.subject_id = caller.subject_id
      JOIN users          u     ON u.id             = other.user_id
      WHERE
        caller.user_id  = ?
        AND caller.status   = 'in_progress'
        AND other.status    = 'in_progress'
        AND other.user_id  != ?
        AND u.is_visible    = 1
        AND u.birthdate    IS NOT NULL
        AND TIMESTAMPDIFF(YEAR, u.birthdate, CURDATE()) >= 18
    `, [callerId, callerId]);

    const total_count = Number(totalRows[0]?.total_count ?? 0);

    return rows.map((r: any) => ({
      subject_id: Number(r.subject_id),
      name: String(r.name ?? ''),
      count: Number(r.count),
      total_count,
    }));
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

  /**
   * Estado del alumno para el asistente ad-hoc: su carrera (de user_plans),
   * las materias aprobadas y las que está cursando. Usado por el agente logueado.
   */
  async getStudentOverview(userId: number): Promise<{
    careerId: number | null;
    approved: { id: number; name: string }[];
    inProgress: { id: number; name: string }[];
  }> {
    const careerRows: any[] = await this.userSubjectsRepository.manager.query(
      `SELECT COALESCE(
         u.career_id,
         (SELECT up.career_id FROM user_plans up WHERE up.user_id = u.id ORDER BY up.id DESC LIMIT 1)
       ) AS career_id
       FROM users u WHERE u.id = ?`,
      [userId],
    );
    const careerId = careerRows?.[0]?.career_id != null ? Number(careerRows[0].career_id) : null;

    const subjRows: any[] = await this.userSubjectsRepository.manager.query(
      `SELECT us.subject_id AS id, s.name AS name, us.status AS status
       FROM user_subjects us
       JOIN subjects s ON s.id = us.subject_id
       WHERE us.user_id = ? AND us.status IN ('approved','in_progress')
       ORDER BY s.name ASC`,
      [userId],
    );

    const approved = subjRows
      .filter((r) => r.status === 'approved')
      .map((r) => ({ id: Number(r.id), name: String(r.name ?? '') }));
    const inProgress = subjRows
      .filter((r) => r.status === 'in_progress')
      .map((r) => ({ id: Number(r.id), name: String(r.name ?? '') }));

    return { careerId, approved, inProgress };
  }

}
