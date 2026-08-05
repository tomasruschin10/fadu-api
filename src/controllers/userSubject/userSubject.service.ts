import { HttpStatus, Injectable, HttpException, BadRequestException } from '@nestjs/common';
import { SubjectParentRepository } from 'src/modules/database/repositories/subjectParentRepository.service';
import { SubjectRepository } from 'src/modules/database/repositories/subjectRepository.service';
import { UserSubjectRepository } from '../../modules/database/repositories/userSubjectRepository.service';
import { UserActionService } from '../userAction/userAction.service';
import { StudyGroupsService } from '../study-groups/study-groups.service';
@Injectable()
export class UserSubjectService {

   constructor(
      private readonly userSubjectRepository: UserSubjectRepository,
      private readonly subjectRepository: SubjectRepository,
      private readonly subjectParentRepository: SubjectParentRepository,
      private readonly userActionService: UserActionService,
      private readonly studyGroupsService: StudyGroupsService,

   ) { }

   async create(request: any) {
      if (request.score && request.score != 0) {
         request.finish = 1
         request.status = 'approved'
      } else if (!request.status) {
         // No score and no explicit status — treat as in_progress
         request.status = 'in_progress'
      }

      // Upsert: if a row already exists for (user_id, subject_id), update it instead of inserting
      let existing: any = null;
      if (request.user_id && request.subject_id) {
        const rows = await this.userSubjectRepository
          .checkIdsAndUser(+request.user_id, [+request.subject_id])
          .catch(() => []);
        // Pick the most recent row (highest id) in case there are pre-existing duplicates
        if (rows.length > 0) {
          existing = rows.sort((a: any, b: any) => b.id - a.id)[0];
        }
      }

      let userSubject: any;
      if (existing) {
        userSubject = await this.userSubjectRepository.update(existing.id, request);
      } else {
        userSubject = await this.userSubjectRepository.create(request);
      }
      if (!userSubject) throw new BadRequestException(['incorrect data'])

      if (request.status === 'approved') {
         await this.userActionService.checkAndCreateAction("ADD_SUBJECT_NOTE", userSubject.user_id, userSubject.subject_id)
         await this.userActionService.checkIfYearIsCompleteAndCreateAction(userSubject.user_id, userSubject.subject_id)
      }
      if (request.status === 'in_progress' && !existing) {
        this.studyGroupsService.joinGroup(userSubject.subject_id, userSubject.user_id).catch(() => {});
      }
      return userSubject;
   }

   async getAll() {
      const userSubjects = await this.userSubjectRepository.getAll()
      return userSubjects;
   }

   async getById(id: number) {
      const userSubject = await this.userSubjectRepository.getById(id)
      return userSubject;
   }

   async update(id: number, request: any) {
      if (request.score && request.score != 0) {
         request.finish = 1
         request.status = 'approved'
      }
      const userSubject = await this.userSubjectRepository.update(id, request)

      return userSubject;
   }

   async delete(id: number) {
      const userSubject = await this.userSubjectRepository.delete(id);
      // Fire-and-forget: sacar al usuario del grupo de estudio al desmarcar la materia
      if (userSubject?.subject_id && userSubject?.user_id) {
        this.studyGroupsService.leaveGroup(userSubject.subject_id, userSubject.user_id).catch(() => {});
      }
      return { statusCode: 200, message: 'removed' };
   }

  async checkParent(user_id: number, subject_id: number) {
    const subjects = await this.getSubjectsAndParents(user_id, [subject_id]);
    return subjects;
  }

  private async getSubjectsAndParents(user_id: number, subject_ids: number[]): Promise<any[]> {
    // Get all parent dependencies for the given subject IDs
    const parentDependencies = await Promise.all(
      subject_ids.map(id => this.subjectParentRepository.getAllParentDependencies(id))
    ).then(results => results.flat());

    const parent_dependencies_ids = parentDependencies.map((item) => item.subject_id);

    // Get user subjects based on the parent dependencies IDs
    const userSubjects = await this.userSubjectRepository.checkIdsAndUser(user_id, parent_dependencies_ids);
    const userSubjectsIds = userSubjects.map((item) => item.subject_id);

    // Get the subjects based on the user subjects IDs
    const subjects = await this.subjectRepository.getByIds(userSubjectsIds);

    // If there are no more parent dependencies, return the subjects
    if (parent_dependencies_ids.length === 0) {
      return subjects;
    }

    // Recursively get the parents of the current subjects
    const parentSubjects = await this.getSubjectsAndParents(user_id, parent_dependencies_ids);

    // Add the parents attribute to each subject
    const test = subjects.map(subject => {
      return {...subject, parent: parentSubjects.filter(parent => parent_dependencies_ids.includes(subject.id)) } // subject.parents = parentSubjects.filter(parent => parent_dependencies_ids.includes(subject.id));
    });

    return test;
  }

  async deleteWithParents(user_id: number, subject_id: number) {
    const subjects = await this.getSubjectsAndParents(user_id, [subject_id]);

    const idsArray = subjects.reduce((acc, subject) => {
      acc.push(subject.id);
      subject.parent.forEach(parent => acc.push(parent.id));
      return acc;
    }, []);

    const allSubjectIds = [...idsArray, subject_id];

    // Fetch the user_subject rows before deleting so we have subject_id for leaveGroup
    const rows = await this.userSubjectRepository
      .checkIdsAndUser(user_id, allSubjectIds)
      .catch(() => []);

    await this.userSubjectRepository.deleteByIds(user_id, allSubjectIds);

    // Fire-and-forget: leave study groups for every deleted subject
    for (const row of rows) {
      if (row.subject_id && row.user_id) {
        this.studyGroupsService.leaveGroup(row.subject_id, row.user_id).catch(() => {});
      }
    }

    return { statusCode: 200, message: 'removed' };
  }

}
