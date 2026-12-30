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

    async getStats(subjectId: number): Promise<{
        approved_count: number;
        average_score: number;
        mode_score: number;
        rating_avg: number | null;
        rating_count: number;
    } | null> {
        // ── Notas aprobadas ──
        const scoreRows: { score: number; cnt: string }[] = await this.subjectsRepository.manager.query(
            `SELECT score, COUNT(*) as cnt FROM user_subjects WHERE subject_id = ? AND score > 0 AND score IS NOT NULL GROUP BY score`,
            [subjectId],
        );
        const total = scoreRows.reduce((s, r) => s + Number(r.cnt), 0);
        if (total < 5) return null;
        const avg = scoreRows.reduce((s, r) => s + r.score * Number(r.cnt), 0) / total;
        const mode = scoreRows.slice().sort((a, b) => Number(b.cnt) - Number(a.cnt))[0].score;

        // ── Promedio de valoraciones (user_subjects: qualityOfTeachers, practicalJobs, requirement, cost) ──
        // opinions no tiene columna rating — solo usamos user_subjects
        const [usRating] = await this.subjectsRepository.manager.query(
            `SELECT COUNT(*) as cnt,
                    AVG((qualityOfTeachers + practicalJobs + requirement + cost) / 4.0) as avg_r
             FROM user_subjects
             WHERE subject_id = ? AND qualityOfTeachers > 0`,
            [subjectId],
        ) as { cnt: string; avg_r: string | null }[];

        let rating_avg: number | null = null;
        let rating_count = 0;
        const usCnt = Number(usRating.cnt);
        if (usCnt > 0 && usRating.avg_r !== null) {
            rating_avg = Math.round(Number(usRating.avg_r) * 10) / 10;
            rating_count = usCnt;
        }

        return {
            approved_count: total,
            average_score: Math.round(avg * 10) / 10,
            mode_score: mode,
            rating_avg,
            rating_count,
        };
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

    // TODO-TEMPORAL: borrar endpoint GET /subject/meta/top-chairs una vez extraídas las URLs para Search Console
    async getTopChairs(): Promise<{ subject_id: number; subject_name: string; professor: string; opinion_count: number }[]> {
        return this.subjectsRepository.manager.query(`
            SELECT
                o.subject_id,
                s.name AS subject_name,
                o.professor,
                COUNT(*) AS opinion_count
            FROM opinions o
            LEFT JOIN subjects s ON s.id = o.subject_id
            WHERE o.professor IS NOT NULL
              AND o.professor != ''
              AND LOWER(o.professor) NOT LIKE '%no estoy segur%'
            GROUP BY o.subject_id, s.name, o.professor
            ORDER BY opinion_count DESC
            LIMIT 10
        `);
    }

    // Ranking de cátedras por calidad, agrupado por facultad.
    // Fuente: user_subjects (donde los estudiantes cargan ratings reales).
    // Filtros: solo cátedras con al menos 10 ratings válidos (quality > 0, chair presente).
    async getChairRankingByFaculty(): Promise<Array<{
      faculty_id: number;
      faculty_name: string;
      subject_id: number;
      subject_name: string;
      chair: string;
      ratings_count: number;
      avg_quality: number;
      avg_cost: number;
    }>> {
      return this.subjectsRepository.manager.query(`
        SELECT
          s.faculty_id,
          f.name AS faculty_name,
          us.subject_id,
          s.name AS subject_name,
          us.chair,
          COUNT(*) AS ratings_count,
          ROUND(AVG(us.qualityOfTeachers), 2) AS avg_quality,
          ROUND(AVG(us.cost), 2) AS avg_cost
        FROM user_subjects us
        JOIN subjects s ON s.id = us.subject_id
        JOIN faculties f ON f.id = s.faculty_id
        WHERE us.chair IS NOT NULL
          AND us.chair != ''
          AND LOWER(us.chair) NOT LIKE '%no estoy segur%'
          AND us.qualityOfTeachers > 0
          AND us.practicalJobs > 0
        GROUP BY s.faculty_id, f.name, us.subject_id, s.name, us.chair
        HAVING COUNT(*) >= 10
        ORDER BY s.faculty_id, avg_quality DESC
      `);
    }

    async getCursandoCountBatch(ids: number[]): Promise<{ subject_id: number; count: number }[]> {
        if (ids.length === 0) return [];
        const placeholders = ids.map(() => '?').join(', ');
        return this.subjectsRepository.manager.query(
            `SELECT subject_id, COUNT(DISTINCT user_id) AS count
             FROM user_subjects
             WHERE subject_id IN (${placeholders})
               AND status = 'in_progress'
             GROUP BY subject_id`,
            ids
        );
    }

    async getOpinionCountBatch(ids: number[]): Promise<{ subject_id: number; count: number }[]> {
        if (ids.length === 0) return [];
        const placeholders = ids.map(() => '?').join(', ');
        return this.subjectsRepository.manager.query(
            `SELECT subject_id, COUNT(*) AS count
             FROM opinions
             WHERE subject_id IN (${placeholders})
             GROUP BY subject_id`,
            ids
        );
    }

    async getStatsBulk(ids: number[]): Promise<{
        subject_id: number;
        count: number;
        avg_quality: number;
        avg_practical: number;
        avg_requirement: number;
        avg_cost: number;
    }[]> {
        if (ids.length === 0) return [];
        const placeholders = ids.map(() => '?').join(', ');
        // Deduplicamos por (user_id, subject_id) tomando el registro más reciente (MAX(id)).
        // Filtramos ceros: el botón "Omitir" del flujo guarda los cuatro campos en 0 y no
        // son calificaciones reales. Solo incluimos filas donde los cuatro campos son > 0.
        // HAVING >= 5 para no mostrar promedios de muestras insignificantes.
        return this.subjectsRepository.manager.query(
            `SELECT
               subject_id,
               COUNT(*)                         AS count,
               ROUND(AVG(qualityOfTeachers), 1) AS avg_quality,
               ROUND(AVG(practicalJobs), 1)     AS avg_practical,
               ROUND(AVG(requirement), 1)       AS avg_requirement,
               ROUND(AVG(cost), 1)              AS avg_cost
             FROM user_subjects
             WHERE id IN (
               SELECT MAX(id)
               FROM user_subjects
               WHERE subject_id IN (${placeholders})
                 AND qualityOfTeachers > 0
                 AND practicalJobs     > 0
                 AND requirement       > 0
                 AND cost              > 0
               GROUP BY user_id, subject_id
             )
             GROUP BY subject_id
             HAVING COUNT(*) >= 5`,
            ids
        );
    }

    /**
     * ⚠️ PERMANENTE — el sitemap de faduweb depende de este método.
     * faduweb/src/lib/ssr-api.ts → fetchChairsForSitemap() → GET /subject/meta/chair-stats-list
     * NO borrar sin migrar ssr-api.ts en faduweb primero.
     * Umbral: ≥1 opinión — alineado con el umbral de noindex en [slug].astro.
     */
    async getChairsForSitemap(): Promise<{ subject_id: number; subject_name: string; professor: string; opinion_count: number }[]> {
        return this.subjectsRepository.manager.query(`
            SELECT
                o.subject_id,
                s.name AS subject_name,
                o.professor,
                COUNT(*) AS opinion_count
            FROM opinions o
            LEFT JOIN subjects s ON s.id = o.subject_id
            WHERE o.professor IS NOT NULL
              AND o.professor != ''
              AND LOWER(o.professor) NOT LIKE '%no estoy segur%'
            GROUP BY o.subject_id, s.name, o.professor
            HAVING COUNT(*) >= 1
            ORDER BY opinion_count DESC
        `);
    }

    /**
     * GET /subject/meta/correlatives/:id — retorna las correlativas (prerrequisitos)
     * de una materia como array de { id, name }. Usado por faduweb/catedra/[id]/[slug].astro.
     */
    async getCorrelatives(subjectId: number): Promise<{ id: number; name: string }[]> {
        const rows: { id: number; name: string }[] = await this.subjectsRepository.manager.query(`
            SELECT sp.subject_parent_id AS id, s.name
            FROM subject_parents sp
            JOIN subjects s ON s.id = sp.subject_parent_id
            WHERE sp.subject_id = ?
            ORDER BY s.name ASC
        `, [subjectId]);
        return rows;
    }

    /**
     * Busca materias por nombre (parcial, case-insensitive). Usado por el asistente IA
     * para resolver "Diseño 3" -> { id, name, faculty }. Prioriza coincidencias más cortas.
     */
    async searchByName(q: string, limit = 8): Promise<{ id: number; name: string; faculty_id: number; faculty: string }[]> {
        const raw = (q || "").trim().toLowerCase().replace(/\s+/g, " ");
        if (!raw) return [];

        // Los alumnos escriben "Diseño 2" pero la base suele tener "Diseño II" (y viceversa).
        // Generamos variantes del numeral final para matchear igual.
        const ROMAN: Record<string, string> = { i: "1", ii: "2", iii: "3", iv: "4", v: "5", vi: "6", vii: "7", viii: "8", ix: "9", x: "10" };
        const ARABIC: Record<string, string> = { "1": "i", "2": "ii", "3": "iii", "4": "iv", "5": "v", "6": "vi", "7": "vii", "8": "viii", "9": "ix", "10": "x" };
        const variants = new Set<string>([raw]);
        const m = raw.match(/^(.*?)\s*(\b[ivx]+\b|\d+)$/);
        if (m) {
            const base = m[1].trim();
            const num = m[2];
            if (ROMAN[num]) variants.add(`${base} ${ROMAN[num]}`);
            if (ARABIC[num]) variants.add(`${base} ${ARABIC[num]}`);
        }

        const list = Array.from(variants);
        const nameWhere = list.map(() => "LOWER(s.name) LIKE ?").join(" OR ");
        const params: any[] = list.map((v) => `%${v}%`);
        // También matcheamos por prefijo exacto (ej "ICSE", "DG2"): los alumnos
        // muchas veces escriben el código de la materia, no el nombre completo.
        params.push(raw);
        params.push(limit);

        return this.subjectsRepository.manager.query(`
            SELECT s.id, s.name, s.faculty_id, f.title AS faculty
            FROM subjects s
            LEFT JOIN faculties f ON f.id = s.faculty_id
            WHERE (${nameWhere}) OR LOWER(s.prefix) = ?
            ORDER BY CHAR_LENGTH(s.name) ASC, s.name ASC
            LIMIT ?
        `, params);
    }

    /**
     * Promedios de los 4 ejes de calificación de una materia (sobre user_subjects),
     * con el total de votos. Usado por el asistente IA para dar "opiniones" cuantitativas.
     * Escala 1-5. Devuelve null en un eje si no hay votos de ese eje.
     */
    async getRatingsSummary(subjectId: number): Promise<{
        difficulty: number | null;
        cost: number | null;
        teachers: number | null;
        practical: number | null;
        votes: number;
    }> {
        const rows: any[] = await this.subjectsRepository.manager.query(`
            SELECT
              ROUND(AVG(NULLIF(us.requirement, 0)), 2)        AS difficulty,
              ROUND(AVG(NULLIF(us.cost, 0)), 2)               AS cost,
              ROUND(AVG(NULLIF(us.qualityOfTeachers, 0)), 2)  AS teachers,
              ROUND(AVG(NULLIF(us.practicalJobs, 0)), 2)      AS practical,
              COUNT(*)                                        AS votes
            FROM user_subjects us
            WHERE us.subject_id = ?
        `, [subjectId]);
        const r = rows?.[0] ?? {};
        return {
            difficulty: r.difficulty != null ? Number(r.difficulty) : null,
            cost: r.cost != null ? Number(r.cost) : null,
            teachers: r.teachers != null ? Number(r.teachers) : null,
            practical: r.practical != null ? Number(r.practical) : null,
            votes: Number(r.votes ?? 0),
        };
    }

    /**
     * MOTOR AD-HOC: materias que este alumno tiene HABILITADAS para cursar.
     * De su carrera (user_plans), las que todavía no hizo y cuyas correlativas están
     * TODAS aprobadas. Incluye promedios de dificultad/docentes y votos para rankear.
     * Verificado contra data real. Devuelve [] si el alumno no tiene carrera cargada.
     */
    async getEligibleSubjects(userId: number, limit = 40): Promise<{
        id: number;
        name: string;
        difficulty: number | null;
        teachers: number | null;
        votes: number;
    }[]> {
        const rows: any[] = await this.subjectsRepository.manager.query(`
            SELECT
              s.id,
              s.name,
              ROUND(AVG(NULLIF(x.requirement, 0)), 2)       AS difficulty,
              ROUND(AVG(NULLIF(x.qualityOfTeachers, 0)), 2) AS teachers,
              COUNT(DISTINCT x.id)                          AS votes
            FROM subjects s
            JOIN subject_categories sc ON sc.id = s.subject_category_id
            LEFT JOIN user_subjects x  ON x.subject_id = s.id
            WHERE sc.career_id = (
                SELECT COALESCE(
                  u.career_id,
                  (SELECT up.career_id FROM user_plans up WHERE up.user_id = u.id ORDER BY up.id DESC LIMIT 1)
                )
                FROM users u WHERE u.id = ?
              )
              AND s.id NOT IN (SELECT subject_id FROM user_subjects WHERE user_id = ?)
              AND NOT EXISTS (
                SELECT 1 FROM subject_parents sp
                WHERE sp.subject_id = s.id
                  AND sp.subject_parent_id NOT IN (
                    SELECT subject_id FROM user_subjects WHERE user_id = ? AND status = 'approved'
                  )
              )
            GROUP BY s.id, s.name
            ORDER BY votes DESC, s.name ASC
            LIMIT ?
        `, [userId, userId, userId, limit]);
        return rows.map((r) => ({
            id: Number(r.id),
            name: String(r.name),
            difficulty: r.difficulty != null ? Number(r.difficulty) : null,
            teachers: r.teachers != null ? Number(r.teachers) : null,
            votes: Number(r.votes ?? 0),
        }));
    }

}