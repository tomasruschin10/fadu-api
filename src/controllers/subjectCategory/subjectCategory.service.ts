import { HttpStatus, Injectable, HttpException, BadRequestException } from '@nestjs/common';
import { UserSubjectRepository } from 'src/modules/database/repositories/userSubjectRepository.service';
import { SubjectCategoryRepository } from '../../modules/database/repositories/subjectCategoryRepository.service';
import { CareerRepository } from 'src/modules/database/repositories/careerRepository.service';
import { PayloadSubjectCategory, PayloadUpdateSubjectCategory, subjectCategoryBody } from './interfaces/subjectCategory.interfaces';
@Injectable()
export class SubjectCategoryService {

   constructor(
      private readonly subjectCategoryRepository: SubjectCategoryRepository,
      private readonly userSubjectRepository: UserSubjectRepository,
      private readonly careerRepository: CareerRepository,
   ) { }

   async create(body: subjectCategoryBody) {

      const subjectCategory = await this.subjectCategoryRepository.create(body)
      if (!subjectCategory) throw new BadRequestException(['incorrect data'])

      return subjectCategory;
   }

   async getAll(data, id) {
      const subjectCategorys = await this.subjectCategoryRepository.getAll(id)
      const limits = id ? await this.careerRepository.getById(id).then(c => c?.limits ?? null).catch(() => null) : null;

      if (data.userData.userRole && data.userData.userRole[0] && data.userData.userRole[0].role_id == 2) {
        const studentRes = await this.addStudentExtraInfo(data.userData, subjectCategorys)
        return { limits, ...studentRes };
      }
      return { limits, data: subjectCategorys };
   }

    async getById(id: number) {
      const subjectCategory = await this.subjectCategoryRepository.getById(id)
      return subjectCategory;
    }

  async update(id: number, request: PayloadUpdateSubjectCategory) {
    const subjectCategory = await this.subjectCategoryRepository.getById(id);
    const payload = Object.assign(subjectCategory, request);
    const updatedSubjectCategory = await this.subjectCategoryRepository.update(id, payload)
    return updatedSubjectCategory;
  }

  async delete(id: number) {
    const subjectCategory = await this.subjectCategoryRepository.delete(id)


    return { statusCode: 200, message: 'removed' }
  }

   async addStudentExtraInfo(userData, data) {
      let res = { data: [], total: null, on: null, prom: null, count: null };
      let on = 0;
      let points = 0;
      let count = 0;
      let total = 0;
    
      let userSubjects = await this.userSubjectRepository.getAll(userData.id, userData.career_id);
    
      for (let i = 0; i < data.length; i++) {
        let cat = data[i];
        // set categoty data
        let category = {
          id: cat.id,
          name: cat.name,
          description: cat.description,
          career_id: cat.career_id,
          subject: [],
          available: cat.available || i == 0,
        };
        let allFinished = true;
    
        for (let j = 0; j < cat.subject.length; j++) {
          let sub = cat.subject[j];
          // Among possible duplicate rows, prefer the one with score > 0 (approved);
          // otherwise take the most recent (highest id). getAll already orders by id DESC.
          const _candidates = userSubjects.filter((a) => a.subject_id == sub.id);
          let userSub = _candidates.find((a) => a.score > 0) ?? _candidates[0] ?? null;
          let subjectCompleted = true;
          let subject = {
            id: sub.id,
            name: sub.name,
            prefix: sub.prefix,
            info: sub.info,
            selective: sub.selective,
            selectiveSubjects: sub.selectiveSubjects,
            chairs: sub.chairs,
            conditions: sub.conditions,
            label: sub.label,
            points: sub.points,
            department: sub.department,
            subject_category_id: sub.subject_category_id,
            opinionsCount: sub.opinionsCount,
            available: false,
            completed: false,
            userSubject: null,
            subjectParents: [],
            countRequirements: (sub.countRequirements || []).map((cr: any) => ({
              id: cr.id,
              type: cr.type,
              quantity: cr.quantity,
              scope: cr.scope,
              category_id: cr.category_id,
              category_ids: cr.category_ids,
              description: cr.description,
              met: false,
              have: 0,
            })),
          };
          total++;
    
          // Set userSubject data
          if (userSub) {
            subject.userSubject = {
              id: userSub.id,
              user_id: userSub.user_id,
              subject_id: userSub.subject_id,
              score: userSub.score,
              finish: userSub.finish,
              extra_score: userSub.extra_score,
              status: userSub.status,
              chair: userSub.chair,
            };
            if (subject.userSubject.score) {
              points += subject.userSubject.score;
              count++;
            }
            if (subject.userSubject.score >= 4) {
              on++;
              subject.completed = true;
            } else {
              subjectCompleted = false;
            }
          } else {
            subjectCompleted = false;
          }
    
          // Apply subject parents and orCorrelative conditions
          if (i == 0 && sub.subjectParent.length == 0) {
            subject.available = true;
          } else {
            let allParentsCompleted = true;
            for (let parent of sub.subjectParent) {
              let userParentSub = userSubjects.find((a) => a.subject_id == parent.parent.id);
              let parentCompleted = true;
              if (!userParentSub || userParentSub.score < 4) {
                parentCompleted = false;
                subjectCompleted = false;
                allParentsCompleted = false;
              }
    
              // Handle orCorrelative within each parent
              let orCorrelatives = [];
              if (parent.orCorrelative && parent.orCorrelative.length > 0) {
                let allOrCorrelativesCompleted = true;
                for (let corId of parent.orCorrelative) {
                  let userCorSub = userSubjects.find((a) => a.subject_id == corId);
                  let corCompleted = true;
                  if (!userCorSub || userCorSub.score < 4) {
                    corCompleted = false;
                    allOrCorrelativesCompleted = false;
                  }
                  orCorrelatives.push({
                    id: corId,
                    completed: corCompleted,
                  });
                }
                if (!allOrCorrelativesCompleted) {
                  parentCompleted = false;
                  allParentsCompleted = false;
                }
              }
    
              subject.subjectParents.push({
                id: parent.parent.id,
                name: parent.parent.name,
                completed: parentCompleted,
                orCorrelative: orCorrelatives, 
              });
            }
            subject.available = !!(allParentsCompleted);
          }

          if (subject.countRequirements.length > 0) {
            const approvedSubs = userSubjects.filter((us: any) => us.score >= 4);
            const allSubjects = data.flatMap((c: any) => c.subject || []);
            let allCountReqsMet = true;
            for (const cr of subject.countRequirements) {
              let have = 0;
              if (cr.type === 'min_credits') {
                const getSubPoints = (us: any) => {
                  const matchSub = allSubjects.find((s: any) => s.id === us.subject_id);
                  return matchSub?.points || 0;
                };
                if (cr.scope === 'any' || cr.scope === 'career') {
                  have = approvedSubs.reduce((sum: number, us: any) => sum + getSubPoints(us), 0);
                } else if (cr.scope === 'category') {
                  const catIds: number[] = cr.category_ids?.length > 0 ? cr.category_ids : cr.category_id ? [cr.category_id] : [];
                  const catSet = new Set(catIds);
                  have = approvedSubs.reduce((sum: number, us: any) => {
                    const matchSub = allSubjects.find((s: any) => s.id === us.subject_id);
                    return matchSub && catSet.has(matchSub.subject_category_id) ? sum + (matchSub.points || 0) : sum;
                  }, 0);
                }
              } else {
                if (cr.scope === 'any' || cr.scope === 'career') {
                  have = approvedSubs.length;
                } else if (cr.scope === 'category') {
                  const catIds: number[] = cr.category_ids?.length > 0 ? cr.category_ids : cr.category_id ? [cr.category_id] : [];
                  if (catIds.length > 0) {
                    const catSet = new Set(catIds);
                    have = approvedSubs.filter((us: any) => {
                      const matchSub = allSubjects.find((s: any) => s.id === us.subject_id);
                      return matchSub && catSet.has(matchSub.subject_category_id);
                    }).length;
                  }
                }
              }
              cr.have = have;
              cr.met = have >= cr.quantity;
              if (!cr.met) allCountReqsMet = false;
            }
            if (!allCountReqsMet) subject.available = false;
          }

          category.subject.push(subject);
          if (!subjectCompleted) {
            allFinished = false;
          }
        }
        if (allFinished && data[i + 1]) {
          data[i + 1]['available'] = true;
        }
        res.data.push(category);
      }
    
      if (points && count) {
        res.prom = parseFloat((points / count).toFixed(2));
      }
      res.total = total;
      res.on = on;
      res.count = count;
      return res;
    }
    

}