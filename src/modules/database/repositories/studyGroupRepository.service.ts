import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { StudyGroup } from 'src/models/studyGroup.entity';
import { StudyGroupMember } from 'src/models/studyGroupMember.entity';
import { GroupMessage } from 'src/models/groupMessage.entity';
import { GroupMessageReport } from 'src/models/groupMessageReport.entity';

const CHAT_PAGE_SIZE = 50;
const AUTO_HIDE_THRESHOLD = 3;
const VALID_REPORT_REASONS = new Set(['spam', 'offensive', 'false_info', 'copyright', 'other']);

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
    @Inject('GROUP_MESSAGE_REPORT_REPOSITORY')
    private readonly reportRepo: Repository<GroupMessageReport>,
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
    last_message_at: Date | null;
    members: Array<{
      user_id: number;
      cursing: boolean;
    }>;
  } | null> {
    const semester = currentSemester();
    const group = await this.groupRepo.findOne({ where: { subject_id: subjectId, semester } });
    if (!group) return null;

    const [rows, lastMsgRows]: [any[], any[]] = await Promise.all([
      this.memberRepo.query(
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
      ),
      this.memberRepo.query(
        `SELECT MAX(created_at) AS last_message_at FROM group_messages WHERE group_id = ? AND hidden = 0`,
        [group.id],
      ),
    ]);

    if (rows.length < 2) return null;

    return {
      group_id: group.id,
      subject_id: group.subject_id,
      semester: group.semester,
      last_message_at: lastMsgRows[0]?.last_message_at ?? null,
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
      rows = await this.messageRepo.query(
        `SELECT gm.id, gm.group_id, gm.user_id, gm.body, gm.created_at,
                u.name, u.lastname, u.email
         FROM group_messages gm
         JOIN users u ON u.id = gm.user_id
         WHERE gm.group_id = ? AND gm.id > ? AND gm.hidden = 0
         ORDER BY gm.id ASC
         LIMIT 200`,
        [groupId, afterId],
      );
    } else {
      rows = await this.messageRepo.query(
        `SELECT * FROM (
           SELECT gm.id, gm.group_id, gm.user_id, gm.body, gm.created_at,
                  u.name, u.lastname, u.email
           FROM group_messages gm
           JOIN users u ON u.id = gm.user_id
           WHERE gm.group_id = ? AND gm.hidden = 0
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

  async getGroupMemberIds(groupId: number): Promise<number[]> {
    const rows = await this.memberRepo.find({ where: { group_id: groupId } });
    return rows.map((r) => r.user_id);
  }

  async getMyGroups(userId: number): Promise<Array<{
    group_id: number;
    subject_id: number;
    subject_name: string;
    member_count: number;
  }>> {
    const semester = currentSemester();
    const rows: any[] = await this.memberRepo.query(
      `SELECT
         sg.id        AS group_id,
         sg.subject_id,
         s.name       AS subject_name,
         COUNT(m2.id) AS member_count
       FROM study_group_members m1
       JOIN study_groups sg          ON sg.id  = m1.group_id
       JOIN subjects s               ON s.id   = sg.subject_id
       JOIN study_group_members m2   ON m2.group_id = sg.id
       WHERE m1.user_id = ?
         AND sg.semester = ?
       GROUP BY sg.id, sg.subject_id, s.name
       HAVING member_count >= 2
       ORDER BY sg.id ASC`,
      [userId, semester],
    );

    return rows.map((r) => ({
      group_id: Number(r.group_id),
      subject_id: Number(r.subject_id),
      subject_name: String(r.subject_name),
      member_count: Number(r.member_count),
    }));
  }

  async reportMessage(
    groupId: number,
    messageId: number,
    userId: number,
    reason: string,
  ): Promise<{ already_reported: boolean; auto_hidden: boolean; total_reports: number }> {
    if (!VALID_REPORT_REASONS.has(reason)) {
      throw new Error('invalid_reason');
    }

    // El mensaje debe pertenecer al grupo (evitar reportes cross-group)
    const msg = await this.messageRepo.findOne({ where: { id: messageId, group_id: groupId } });
    if (!msg) throw new Error('not_found');

    const existing = await this.reportRepo.findOne({ where: { message_id: messageId, user_id: userId } });
    if (existing) return { already_reported: true, auto_hidden: false, total_reports: 0 };

    const report = this.reportRepo.create({ message_id: messageId, user_id: userId, reason });
    await this.reportRepo.save(report);

    const totalReports = await this.reportRepo.count({ where: { message_id: messageId } });

    let autoHidden = false;
    if (totalReports >= AUTO_HIDE_THRESHOLD && !msg.hidden) {
      await this.messageRepo.update(messageId, { hidden: 1 });
      autoHidden = true;
    }

    return { already_reported: false, auto_hidden: autoHidden, total_reports: totalReports };
  }
}
