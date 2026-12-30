import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Opinion } from '../../../models/opinion.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { parseDate } from 'src/utils/helpers';
import { OpinionQueryParams } from '@/controllers/opinion/interfaces/opinion.interfaces';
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
    async getAll(data: any, faculty_id: number | null, blockedUserIds: number[] = []): Promise<Opinion[] | any> {
        const { query, params } = this.makeQuery(data);

        let sqlQueryBuilder = this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .innerJoinAndSelect('o.student', 's')
            .select(['o.id'])
            .where(query, params)
            .distinct(true)
            .orderBy('o.id', 'DESC')
            .limit(data.limit)
            .offset(data.offset);

        // Skip faculty filter when querying across faculties (CBC unification)
        if (faculty_id !== null && faculty_id !== undefined && !data.subject_ids) {
            sqlQueryBuilder.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
        }

        if (blockedUserIds.length > 0) {
            sqlQueryBuilder.andWhere('s.id NOT IN (:...blockedUserIds)', { blockedUserIds });
        }
        
        let sql = await sqlQueryBuilder.getMany();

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
                .leftJoinAndSelect('os.subjectCategory', 'osc')
                .innerJoinAndSelect('o.student', 's')
                .innerJoinAndSelect('s.image', 'si')
                .where(finalQuery, finalParams)
                .loadRelationCountAndMap("o.answersCount", "o.answers")
                .orderBy('o.id', 'DESC');

            return await queryBuilder.getMany();
        }
        return [];
    }

    async getAllForWeb(data: OpinionQueryParams, subjectsToFilter: number[] | null, faculty_id: number | null): Promise<{ total: number; opinions: Opinion[] }> {
        const { query, params } = this.makeQuery(data);
        const page = parseInt(data.page) || 1;
        const per_page = parseInt(data.per_page) || 10;

        // Consulta para obtener el total de resultados
        const totalQuery = this.opinionRepository.createQueryBuilder('o')
            .leftJoin('o.opinionTags', 'ot')
            .innerJoin('o.student', 's')
            .where(query, params)
            .select(['o.id'])
            .distinct(true);

        // Consulta paginada para obtener las opiniones
        let opinionQuery = this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .leftJoinAndSelect('ot.tag', 't')
            .innerJoinAndSelect('o.subject', 'os')
            .innerJoinAndSelect('o.student', 's')
            .innerJoinAndSelect('s.image', 'si')
            .where(query, params)
            .loadRelationCountAndMap("o.answersCount", "o.answers")
            .orderBy('o.id', 'DESC')
            .skip((page - 1) * per_page)
            .take(per_page);

        // Filtrar por faculty_id si está presente
        if (faculty_id !== null && !isNaN(faculty_id)) {
            totalQuery.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
            opinionQuery.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
        }

        if (data.career_id && data.career_id.trim() !== '') {
            opinionQuery = opinionQuery.andWhere('s.career_id = :careerId', { careerId: data.career_id });
        }

        if (data.startDate && data.endDate) {
            opinionQuery = opinionQuery.andWhere('o.created_at BETWEEN :startDate AND :endDate', {
                startDate: parseDate(data.startDate),
                endDate: parseDate(data.endDate).setHours(23, 59, 59, 999)
            });
        }

        // Filtro semanal
        if (data.filter === 'weekly') {
            const now = new Date();
            const dayOfWeek = now.getDay();
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - dayOfWeek);
            startOfWeek.setHours(0, 0, 0, 0);
            
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            endOfWeek.setHours(23, 59, 59, 999);
            
            totalQuery.andWhere('o.created_at BETWEEN :weekStart AND :weekEnd', {
                weekStart: startOfWeek,
                weekEnd: endOfWeek
            });
            opinionQuery = opinionQuery.andWhere('o.created_at BETWEEN :weekStart AND :weekEnd', {
                weekStart: startOfWeek,
                weekEnd: endOfWeek
            });
        }

        const [total, opinions] = await Promise.all([
            totalQuery.getCount(),
            opinionQuery.getMany()
        ]);

        return { total, opinions };
    }

    async getAllForExport(data: any, faculty_id: number | null): Promise<Opinion[] | any> {
        const { query, params } = this.makeQuery(data);

        let sqlQueryBuilder = this.opinionRepository.createQueryBuilder('o')
            .leftJoinAndSelect('o.opinionTags', 'ot')
            .innerJoinAndSelect('o.student', 's')
            .select(['o.id'])
            .where(query, params)
            .distinct(true)
            .orderBy('o.id', 'DESC');
        
        // Filtrar por faculty_id si está presente
        if (faculty_id !== null && !isNaN(faculty_id)) {
            sqlQueryBuilder.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
        }
        
        let sql = await sqlQueryBuilder.getMany();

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

            // Añadir filtro de facultad a la consulta final si está presente
            if (faculty_id !== null && !isNaN(faculty_id)) {
                finalQuery += ` AND s.faculty_id = :facultyId`;
                finalParams.facultyId = faculty_id;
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
    
        if (data.subject_ids && Array.isArray(data.subject_ids)) {
            if (query !== "") query += ' AND ';
            query += `o.subject_id IN (:...subjectIds)`;
            params.subjectIds = data.subject_ids;
        } else if (data.subject_id) {
            if (query !== "") query += ' AND ';
            query += `o.subject_id = :subjectId`;
            params.subjectId = data.subject_id;
        }
    
        if (data.search) {
            if (query !== "") query += ' AND ';
            query += `(o.description LIKE :search OR o.title LIKE :search)`;
            params.search = `%${data.search}%`;
        }

        if (data.professor) {
            if (query !== "") query += ' AND ';
            query += `LOWER(o.professor) = LOWER(:professor)`;
            params.professor = data.professor;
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

    /**
     * Opinions whose description reaches `minLength` chars — good enough to
     * carry an indexable page on its own. Returns id + subject_id + subject
     * name + length so faduweb can build /opinion/:id canonical URLs and the
     * sitemap. No PII, no body.
     */
    async getSitemapPublic(
        minLength: number,
    ): Promise<{ id: number; subject_id: number; subject_name: string; length: number }[]> {
        const rows: any[] = await this.opinionRepository.manager.query(`
            SELECT o.id, o.subject_id, s.name AS subject_name, CHAR_LENGTH(o.description) AS length
            FROM opinions o
            INNER JOIN subjects s ON s.id = o.subject_id
            WHERE o.description IS NOT NULL
              AND CHAR_LENGTH(o.description) >= ${minLength}
            ORDER BY o.id DESC
        `);
        return rows.map((r) => ({
            id: Number(r.id),
            subject_id: Number(r.subject_id),
            subject_name: String(r.subject_name ?? ''),
            length: Number(r.length ?? 0),
        }));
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

    async getRecentBySubjectIds(
        subjectIds: number[],
        limitPerSubject = 2,
    ): Promise<{ subject_id: number; professor: string; snippet: string }[]> {
        if (subjectIds.length === 0) return [];

        const rows: any[] = await this.opinionRepository.manager.query(`
            SELECT subject_id, professor, SUBSTR(description, 1, 200) AS snippet
            FROM opinions
            WHERE subject_id IN (${subjectIds.join(',')})
              AND description IS NOT NULL AND description != ''
            ORDER BY subject_id, id DESC
        `);

        // Group in JS and cap at limitPerSubject per subject
        const map = new Map<number, typeof rows>();
        for (const row of rows) {
            const key = Number(row.subject_id);
            if (!map.has(key)) map.set(key, []);
            const arr = map.get(key)!;
            if (arr.length < limitPerSubject) arr.push(row);
        }
        return Array.from(map.values()).flat();
    }

    /**
     * Opiniones de una materia agrupadas por cátedra/profesor.
     * Sirve para que el asistente recomiende qué cátedra conviene según lo
     * que escribieron otros alumnos. No hay rating numérico por cátedra:
     * devolvemos los textos para que el modelo los lea y resuma.
     */
    async getByProfessor(
        subjectId: number,
        maxPerProfessor = 5,
    ): Promise<{ catedra: string; cantidad: number; opiniones: { titulo: string; texto: string }[] }[]> {
        const rows: any[] = await this.opinionRepository.manager.query(`
            SELECT professor, title, SUBSTR(description, 1, 320) AS snippet
            FROM opinions
            WHERE subject_id = ${Number(subjectId)}
              AND description IS NOT NULL AND description != ''
            ORDER BY id DESC
        `);

        const groups = new Map<string, { catedra: string; cantidad: number; opiniones: { titulo: string; texto: string }[] }>();
        for (const row of rows) {
            const raw = (row.professor || '').toString().trim();
            const key = raw && !/no estoy segur/i.test(raw) ? raw : 'Sin cátedra indicada';
            if (!groups.has(key)) groups.set(key, { catedra: key, cantidad: 0, opiniones: [] });
            const g = groups.get(key)!;
            g.cantidad++;
            if (g.opiniones.length < maxPerProfessor) {
                g.opiniones.push({
                    titulo: (row.title || '').toString().trim(),
                    texto: (row.snippet || '').toString().trim(),
                });
            }
        }

        return Array.from(groups.values()).sort((a, b) => b.cantidad - a.cantidad);
    }

}