import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { StudyGroup } from 'src/models/studyGroup.entity';
import { StudyGroupMember } from 'src/models/studyGroupMember.entity';

function currentSemester(): string {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const year = now.getFullYear();
  return month <= 7 ? `${year}-1` : `${year}-2`;
}

@Injectable()
export class StudyGroupRepository {
  constructor(
    @Inject('STUDY_GROUP_REPOSITORY')
    private readonly groupRepo: Repository<StudyGroup>,
    @Inject('STUDY_GROUP_MEMBER_REPOSITORY')
    private readonly memberRepo: Repository<StudyGroupMember>,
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
      username: string;
      name: string;
      avatar: string | null;
      cursing: boolean;
      joined_at: Date;
    }>;
  } | null> {
    const semester = currentSemester();
    const group = await this.groupRepo.findOne({ where: { subject_id: subjectId, semester } });
    if (!group) return null;

    const rows: any[] = await this.memberRepo.query(
      `SELECT
         sgm.user_id,
         sgm.joined_at,
         u.username,
         u.name,
         u.avatar,
         (
           SELECT COUNT(*) > 0
           FROM user_subjects us
           WHERE us.user_id = sgm.user_id
             AND us.subject_id = ?
             AND us.status = 'in_progress'
         ) AS cursing
       FROM study_group_members sgm
       INNER JOIN users u ON u.id = sgm.user_id
       WHERE sgm.group_id = ?
       ORDER BY sgm.joined_at ASC`,
      [subjectId, group.id],
    );

    if (rows.length < 2) return null;

    return {
      group_id: group.id,
      subject_id: group.subject_id,
      semester: group.semester,
      members: rows.map((r) => ({
        user_id: Number(r.user_id),
        username: r.username,
        name: r.name,
        avatar: r.avatar || null,
        cursing: Boolean(Number(r.cursing)),
        joined_at: r.joined_at,
      })),
    };
  }
}
