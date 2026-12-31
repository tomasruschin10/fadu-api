import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { EntityManager, Repository } from 'typeorm';
import { GuestOpinion } from 'src/models/guestOpinion.entity';
import { GuestOpinionDto } from './guestOpinion.dto';
import { textProblem } from './opinionText';

/** Tope de seguridad: si se llena de spam, se frena en vez de seguir acumulando. */
const MAX_PENDING = 2000;

/** El título sale del comienzo del texto. */
export function titleFrom(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 60) return clean;
  const cut = clean.slice(0, 60);
  const space = cut.lastIndexOf(' ');
  return `${space > 20 ? cut.slice(0, space) : cut}…`;
}

@Injectable()
export class GuestOpinionService {
  constructor(@InjectRepository(GuestOpinion) private readonly repo: Repository<GuestOpinion>) {}

  async create(dto: GuestOpinionDto) {
    if (dto.website) return { ok: true };
    const problem = textProblem(dto.description);
    if (problem) throw new BadRequestException(problem);
    const [subject] = await this.repo.manager.query('SELECT id FROM subjects WHERE id = ?', [dto.subject_id]);
    if (!subject) throw new NotFoundException('subject not found');
    const { subject_id, professor, description } = dto;
    const repeated = await this.repo.findOne({ where: { subject_id, professor, description } });
    if (repeated) return { ok: true };
    if ((await this.repo.count({ where: { status: 'pending' } })) >= MAX_PENDING) {
      throw new HttpException('too many pending', HttpStatus.TOO_MANY_REQUESTS);
    }
    await this.repo.save(this.repo.create({ subject_id, professor, description, source: dto.source ?? null, status: 'pending' }));
    return { ok: true };
  }

  async listPending() {
    return this.repo.manager.query(`
      SELECT g.id, g.professor, g.description, g.source, g.created_at, g.subject_id,
             s.name AS subject_name, c.name AS career_name
      FROM guest_opinions g
      INNER JOIN subjects s ON s.id = g.subject_id
      LEFT JOIN subject_categories sc ON sc.id = s.subject_category_id
      LEFT JOIN careers c ON c.id = sc.career_id
      WHERE g.status = 'pending'
      ORDER BY g.id ASC
      LIMIT 200
    `);
  }

  /** Lo que cuenta para el test es lo publicado, no lo recibido. */
  async totals() {
    const rows = await this.repo.manager.query(
      "SELECT status, COUNT(*) AS n FROM guest_opinions WHERE source IS NULL OR source <> 'prueba' GROUP BY status",
    );
    const out = { pending: 0, approved: 0, rejected: 0 };
    for (const r of rows) out[r.status] = Number(r.n);
    return out;
  }

  async reject(id: number) {
    const res = await this.repo.update({ id, status: 'pending' }, { status: 'rejected' });
    if (!res.affected) throw new NotFoundException('not pending');
    return { ok: true };
  }

  async approve(id: number) {
    return this.repo.manager.transaction(async (em) => {
      // El cambio de estado va primero: si dos personas aprueban a la vez, publica una sola.
      const res = await em.update(GuestOpinion, { id, status: 'pending' }, { status: 'approved' });
      if (!res.affected) throw new NotFoundException('not pending');
      const [g] = await em.query('SELECT subject_id, professor, description FROM guest_opinions WHERE id = ?', [id]);
      const authorId = await this.anonymousAuthor(em, g.subject_id);
      const inserted = await em.query(
        `INSERT INTO opinions (anonymous, title, description, currentSchoolYear, student_id, subject_id, professor)
         VALUES (1, ?, ?, '', ?, ?, ?)`,
        [titleFrom(g.description), g.description, authorId, g.subject_id, g.professor],
      );
      await em.update(GuestOpinion, { id }, { opinion_id: inserted.insertId });
      await em.query('UPDATE subjects SET ai_summary_updated_at = NULL WHERE id = ?', [g.subject_id]);
      return { ok: true, opinion_id: inserted.insertId };
    });
  }

  /**
   * Las consultas de opiniones exigen un autor con foto y filtran por su facultad
   * y carrera, así que hay un autor "Anónimo" por carrera.
   */
  private async anonymousAuthor(em: EntityManager, subjectId: number): Promise<number> {
    const [c] = await em.query(
      `SELECT c.id AS career_id, c.faculty_id
       FROM subjects s
       INNER JOIN subject_categories sc ON sc.id = s.subject_category_id
       INNER JOIN careers c ON c.id = sc.career_id
       WHERE s.id = ?`,
      [subjectId],
    );
    if (!c) throw new NotFoundException('subject without career');
    const email = `anonimo-${c.career_id}@muyapp.internal`;
    const [found] = await em.query('SELECT id FROM users WHERE email = ? LIMIT 1', [email]);
    if (found) return found.id;
    const password = await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 12);
    const created = await em.query(
      `INSERT INTO users (username, email, password, name, lastname, active, isConfirm, image_id, career_id, faculty_id)
       VALUES (?, ?, ?, 'Anónimo', '', 1, 1, 1, ?, ?)`,
      [`anonimo_${c.career_id}`, email, password, c.career_id, c.faculty_id],
    );
    await em.query('INSERT INTO user_roles (user_id, role_id) VALUES (?, 2)', [created.insertId]);
    return created.insertId;
  }
}
