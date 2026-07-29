import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { StudyGroup } from 'src/models/studyGroup.entity';
import { StudyGroupMember } from 'src/models/studyGroupMember.entity';
import { GroupMessage } from 'src/models/groupMessage.entity';

const CHAT_PAGE_SIZE = 50; // mensajes por carga inicial

function formatDisplayName(name: string | null, lastname: string | null, email: string): string {
  const firstName = (name ?? '').trim().split(/\s+/)[0] || email.split('@')[0];
  const lastInitial = (lastname ?? '').trim().split(/\s+/)[0]?.[0] ?? '';
  return lastInitial ? `${firstName} ${lastInitial}.` : firstName;
}

function currentSemester(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1-12
  // Cuatrimestre 2: julio–diciembre (pre-inscripción arranca en julio, clases el 10-ago).
  // Cuatrimestre 1: enero–junio.
  return month >= 7 ? `${year}-2` : `${year}-1`;
}

@Injectable()
export class StudyGroupRepository {
  constructor(
    @Inject('STUDY_GROUP_REPOSITORY')
    private readonly groupRepo: Repository<StudyGroup>,
    @Inject('STUDY_GROUP_MEMBER_REPOSITORY')
    private readonly memberRepo: Repository<StudyGroupMember>,
    @Inject('GROUP_MESSAGE_REPOSITORY')
    private readonly messageRepo: Repository<GroupMessage>,
  ) {}

  getSemester(): string {
    return currentSemester();
  }

  async findOrCreateGroup(subjectId: number): Promise<StudyGroup> {
    const semester = currentSemester();
    let group = await this.groupRepo.findOne({ where: { subject_id: subjectId, semester } });
    if (!group) {
      group = this.groupRepo.create({ subject_id: subjectId, semester });
      group = await this.groupRepo.save(group);
    }
    return group;
  }

  async addMember(groupId: number, userId: number): Promise<void> {
    const existing = await this.memberRepo.findOne({ where: { group_id: groupId, user_id: userId } });
    if (!existing) {
      const member = this.memberRepo.create({ group_id: groupId, user_id: userId });
      await this.memberRepo.save(member);
    }
  }

  async removeMember(subjectId: number, userId: number): Promise<void> {
    const semester = currentSemester();
    const group = await this.groupRepo.findOne({ where: { subject_id: subjectId, semester } });
    if (!group) return;
    await this.memberRepo.delete({ group_id: group.id, user_id: userId });
  }

  async getGroupWithMembers(subjectId: number): Promise<{
    group_id: number;
    subject_id: number;
    semester: string;
    members: Array<{
      user_id: number;
      cursing: boolean;
    }>;
  } | null> {
    const semester = currentSemester();
    const group = await this.groupRepo.findOne({ where: { subject_id: subjectId, semester } });
    if (!group) return null;

    const rows: any[] = await this.memberRepo.query(
      `SELECT
         sgm.user_id,
         (
           SELECT COUNT(*) > 0
           FROM user_subjects us
           WHERE us.user_id = sgm.user_id
             AND us.subject_id = ?
             AND us.status = 'in_progress'
         ) AS cursing
       FROM study_group_members sgm
       WHERE sgm.group_id = ?
       ORDER BY sgm.user_id ASC`,
      [subjectId, group.id],
    );

    if (rows.length < 2) return null;

    return {
      group_id: group.id,
      subject_id: group.subject_id,
      semester: group.semester,
      members: rows.map((r) => ({
        user_id: Number(r.user_id),
        cursing: Boolean(Number(r.cursing)),
      })),
    };
  }

  async isMember(groupId: number, userId: number): Promise<boolean> {
    const row = await this.memberRepo.findOne({ where: { group_id: groupId, user_id: userId } });
    return !!row;
  }

  async postMessage(groupId: number, userId: number, body: string): Promise<{
    id: number;
    group_id: number;
    user_id: number;
    display_name: string;
    body: string;
    created_at: Date;
  }> {
    const msg = this.messageRepo.create({ group_id: groupId, user_id: userId, body });
    const saved = await this.messageRepo.save(msg);

    const rows: any[] = await this.messageRepo.query(
      'SELECT name, lastname, email FROM users WHERE id = ? LIMIT 1',
      [userId],
    );
    const u = rows[0] ?? {};
    return {
      id: saved.id,
      group_id: saved.group_id,
      user_id: saved.user_id,
      display_name: formatDisplayName(u.name ?? null, u.lastname ?? null, u.email ?? ''),
      body: saved.body,
      created_at: saved.created_at,
    };
  }

  async getMessages(groupId: number, afterId?: number): Promise<Array<{
    id: number;
    group_id: number;
    user_id: number;
    display_name: string;
    body: string;
    created_at: Date;
  }>> {
    let rows: any[];

    if (afterId != null) {
      // Polling incremental: mensajes con id > afterId (entero, sin ambigüedad de precisión)
      rows = await this.messageRepo.query(
        `SELECT gm.id, gm.group_id, gm.user_id, gm.body, gm.created_at,
                u.name, u.lastname, u.email
         FROM group_messages gm
         JOIN users u ON u.id = gm.user_id
         WHERE gm.group_id = ? AND gm.id > ?
         ORDER BY gm.id ASC
         LIMIT 200`,
        [groupId, afterId],
      );
    } else {
      // Carga inicial: últimos N mensajes en orden cronológico
      rows = await this.messageRepo.query(
        `SELECT * FROM (
           SELECT gm.id, gm.group_id, gm.user_id, gm.body, gm.created_at,
                  u.name, u.lastname, u.email
           FROM group_messages gm
           JOIN users u ON u.id = gm.user_id
           WHERE gm.group_id = ?
           ORDER BY gm.id DESC
           LIMIT ?
         ) sub
         ORDER BY sub.id ASC`,
        [groupId, CHAT_PAGE_SIZE],
      );
    }

    return rows.map((r) => ({
      id: Number(r.id),
      group_id: Number(r.group_id),
      user_id: Number(r.user_id),
      display_name: formatDisplayName(r.name ?? null, r.lastname ?? null, r.email ?? ''),
      body: r.body,
      created_at: r.created_at,
    }));
  }
}
