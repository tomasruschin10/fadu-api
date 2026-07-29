import { Injectable, ForbiddenException } from '@nestjs/common';
import { StudyGroupRepository } from 'src/modules/database/repositories/studyGroupRepository.service';

@Injectable()
export class StudyGroupsService {
  constructor(private readonly studyGroupRepository: StudyGroupRepository) {}

  async joinGroup(subjectId: number, userId: number): Promise<void> {
    const group = await this.studyGroupRepository.findOrCreateGroup(subjectId);
    await this.studyGroupRepository.addMember(group.id, userId);
  }

  async leaveGroup(subjectId: number, userId: number): Promise<void> {
    await this.studyGroupRepository.removeMember(subjectId, userId);
  }

  async getGroup(subjectId: number) {
    return this.studyGroupRepository.getGroupWithMembers(subjectId);
  }

  async postMessage(groupId: number, userId: number, body: string) {
    const isMember = await this.studyGroupRepository.isMember(groupId, userId);
    if (!isMember) throw new ForbiddenException('No sos miembro de este grupo.');
    return this.studyGroupRepository.postMessage(groupId, userId, body);
  }

  async getMessages(groupId: number, userId: number, afterId?: number) {
    const isMember = await this.studyGroupRepository.isMember(groupId, userId);
    if (!isMember) throw new ForbiddenException('No sos miembro de este grupo.');
    return this.studyGroupRepository.getMessages(groupId, afterId);
  }
}
