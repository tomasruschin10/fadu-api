import { HttpStatus, Injectable } from "@nestjs/common";
import { SubjectParentRepository } from "src/modules/database/repositories/subjectParentRepository.service";
import { SubjectRepository } from "../../modules/database/repositories/subjectRepository.service";
import { SubjectCategoryRepository } from "src/modules/database/repositories/subjectCategoryRepository.service";
import { BodySubjects, PayloadSubject } from "./interfaces/subject.interfaces";
import { Subject } from "src/models/subject.entity";
import { CreateSubjectDto } from "./dto/SubjectDto.dto";
import { PayloadSubjectparent } from "./interfaces/subjectParent.interface";

type ChairRankingRow = {
  subject_id: number;
  subject_name: string;
  chair: string;
  ratings_count: number;
  avg_quality: number;
  avg_cost: number;
  url: string;
};

@Injectable()
export class SubjectService {
  constructor(
    private readonly subjectCategoryRepository: SubjectCategoryRepository,
    private readonly subjectRepository: SubjectRepository,
    private readonly subjectParentRepository: SubjectParentRepository
  ) { }

  async create(request: {
    data: any[];
  }): Promise<{ statusCode: number; message: any }> {
    const created: any[] = [];

    if (!Array.isArray(request.data)) {
      throw new Error('Invalid data format. "data" should be an array.');
    }

    for (const dataItem of request.data) {
      const subjectParents: number[] = [];
      const body = {
        name: dataItem.name,
        subject_category_id: dataItem.subject_category_id,
        info: dataItem.info,
        url: dataItem.url,
        selective: dataItem.selective,
        selectiveSubjects: dataItem.selectiveSubjects,
        chairs: dataItem.chairs,
        conditions: dataItem.conditions,
        label: dataItem.label,
        prefix: dataItem.prefix,
        points: dataItem.points,
        department: dataItem.department,
      };

      /*         for (const parent of dataItem?.subjectParent) {
          if (typeof parent.key !== 'undefined' || parent.id) {
            if (typeof parent.key !== 'undefined') {
              subjectParents.push(created[parent.key].id);
            }
            if (parent.id) {
              subjectParents.push(parent.id);
            }
          }
        } */

      try {
        const subject = await this.subjectRepository.create(body);
        created.push(subject);

        // Guardar los padres
        /*           for (const subjectParent of subjectParents) {
            await this.subjectParentRepository.create({
              subject_id: subject.id,
              subject_parent_id: subjectParent
            });
          } */
      } catch (error) {
        console.error("ERROR: ", error);
      }
    }

    return { statusCode: HttpStatus.OK, message: created };
  }

  async createMany(subjects: CreateSubjectDto[]):Promise<Subject[]>  {
    const subjectParentsMap = new Map(
      subjects.map(subject => [subject.name, subject.subjectParent.map((el) => ({...el, subject_id: 0})) || [] ])
    );

    const subjectsToCreate = subjects.map(subject => ({
      ...subject,
      subjectParent: []
    }))
    const createdSubjects = await this.subjectRepository.createMany(subjectsToCreate);

    await this.createSubjectParents(createdSubjects, subjectParentsMap);
    return this.subjectRepository.getManyByIds(createdSubjects.map(s => s.id));
  }

  async getAll(career) {
    const subjects = await this.subjectRepository.getAll(career);
    return subjects;
  }

  async getMany() {
    const subjects = await this.subjectRepository.getMany();
    return subjects.map(s => ({
      ...s,
      chairs: (s.chairs || []).filter(c => !c.toLowerCase().includes('no estoy segur')),
    }));
  }

  async getById(id: number) {
    const subject = await this.subjectRepository.getById(id);
    return subject;
  }

  async getStats(subjectId: number) {
    return this.subjectRepository.getStats(subjectId);
  }

  async update(request: any) {
    const created: any[] = [];
    
    for (let i = 0; i < request.data.length; i++) {
      let subject;
      let subjectParents = []
      let body = {
        name: request.data[i].name,
        subject_category_id: request.data[i].subject_category_id,
        info: request.data[i].info,
        url: request.data[i].url,
        selective: request.data[i].selective,
        selectiveSubjects: request.data[i].selectiveSubjects,
        chairs: request.data[i].chairs,
        label: request.data[i].label,
        prefix: request.data[i].prefix,
        conditions: request.data[i].conditions,
        points: request.data[i].points,
        department: request.data[i].department,
      };

      if (request.data[i].subjectParent && request.data[i].subjectParent.length > 0) {
        for (let parent of request.data[i].subjectParent) {
          subjectParents.push(parent);
        }
      }

      if (request.data[i].id) {
        subject = await this.subjectRepository.update(request.data[i].id, body);
      } else {
        subject = await this.subjectRepository.create(body);
      }

      await this.subjectParentRepository.deleteAllBySubjectId(subject.id);

      for (let subjectParent of subjectParents) {
        await this.subjectParentRepository.create({
          subject_id: subject.id,
          subject_parent_id: subjectParent.subject_parent_id,
          orCorrelative: subjectParent.orCorrelative
        });
      }

      created.push(subject);
    }
    await this.subjectRepository.deleteMany(request.deleteData)
    return { created };
  }

  async delete(id: number) {
    const subject = await this.subjectRepository.delete(id);

    return { statusCode: 200, message: "removed" };
  }

  private async createSubjectParents(
    createdSubjects: Subject[],
    subjectParentsMap: Map<string, PayloadSubjectparent[]>
  ): Promise<void> {
    for (const createdSubject of createdSubjects) {
      const parents = subjectParentsMap.get(createdSubject.name) || [];
      for (const parent of parents) {
        await this.subjectParentRepository.create({
          subject_id: createdSubject.id,
          subject_parent_id: parent.subject_parent_id,
          orCorrelative: parent.orCorrelative || [] // Usamos el orCorrelative del DTO o un array vacío por defecto
        });
      }
    }
  }

  async editOne(subjectId: number, payload:any) {
    const subject = await this.subjectRepository.getById(subjectId);
    Object.assign(subject, payload)
    await this.subjectRepository.update(subjectId, subject);
    return subject;
  }

  /** ⚠️ PERMANENTE — ver controller */
  async getChairsForSitemap() {
    return this.subjectRepository.getChairsForSitemap();
  }

  async getCorrelatives(subjectId: number) {
    return this.subjectRepository.getCorrelatives(subjectId);
  }

  // TODO-TEMPORAL: borrar una vez extraídas las URLs para Search Console
  async getTopChairs() {
    // Slugify replicada exactamente desde faduweb/src/lib/faculty-slug.ts → slugify()
    const slugify = (input: string): string =>
      (input || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const rows = await this.subjectRepository.getTopChairs();
    return rows.map(r => ({
      subject_id:    Number(r.subject_id),
      subject_name:  r.subject_name,
      professor:     r.professor,
      opinion_count: Number(r.opinion_count),
      url:           `https://muyapp.com/catedra/${r.subject_id}/${slugify(r.professor)}`,
    }));
  }

  // Ranking público por facultad: TOP/BOTTOM 10 cátedras por calidad docente.
  // Usado por la página /rankings/catedras-mejor-y-peor-2027 (linkable asset).
  async getChairRankingByFaculty(): Promise<Array<{
    faculty_id: number;
    faculty_name: string;
    top: Array<ChairRankingRow>;
    bottom: Array<ChairRankingRow>;
    total_rated_chairs: number;
  }>> {
    const slugify = (input: string): string =>
      (input || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const rows = await this.subjectRepository.getChairRankingByFaculty();

    // Agrupo por faculty_id
    const byFaculty = new Map<number, {
      faculty_name: string;
      chairs: Array<ChairRankingRow>;
    }>();

    for (const r of rows) {
      const facId = Number(r.faculty_id);
      if (!byFaculty.has(facId)) {
        byFaculty.set(facId, { faculty_name: r.faculty_name, chairs: [] });
      }
      byFaculty.get(facId)!.chairs.push({
        subject_id:    Number(r.subject_id),
        subject_name:  r.subject_name,
        chair:         r.chair,
        ratings_count: Number(r.ratings_count),
        avg_quality:   Number(r.avg_quality),
        avg_cost:      Number(r.avg_cost),
        url:           `https://muyapp.com/catedra/${r.subject_id}/${slugify(r.chair)}`,
      });
    }

    const result = [];
    for (const [faculty_id, data] of byFaculty) {
      const sorted = [...data.chairs].sort((a, b) => b.avg_quality - a.avg_quality);
      result.push({
        faculty_id,
        faculty_name: data.faculty_name,
        top:    sorted.slice(0, 10),
        bottom: sorted.slice(-10).reverse(),
        total_rated_chairs: data.chairs.length,
      });
    }
    result.sort((a, b) => a.faculty_id - b.faculty_id);
    return result;
  }

  async getCursandoCount(ids: number[]): Promise<Record<number, number>> {
    if (ids.length === 0) return {};
    const rows = await this.subjectRepository.getCursandoCountBatch(ids);
    const result: Record<number, number> = {};
    for (const r of rows) {
      result[r.subject_id] = Number(r.count);
    }
    return result;
  }

  async getOpinionCount(ids: number[]): Promise<Record<number, number>> {
    if (ids.length === 0) return {};
    const rows = await this.subjectRepository.getOpinionCountBatch(ids);
    const result: Record<number, number> = {};
    for (const r of rows) {
      result[r.subject_id] = Number(r.count);
    }
    return result;
  }

  async getStatsBulk(ids: number[]): Promise<Record<number, {
    count: number;
    avg_quality: number;
    avg_practical: number;
    avg_requirement: number;
    avg_cost: number;
  }>> {
    if (ids.length === 0) return {};
    const rows = await this.subjectRepository.getStatsBulk(ids);
    const result: Record<number, {
      count: number;
      avg_quality: number;
      avg_practical: number;
      avg_requirement: number;
      avg_cost: number;
    }> = {};
    for (const r of rows) {
      result[r.subject_id] = {
        count:           Number(r.count),
        avg_quality:     Number(r.avg_quality),
        avg_practical:   Number(r.avg_practical),
        avg_requirement: Number(r.avg_requirement),
        avg_cost:        Number(r.avg_cost),
      };
    }
    return result;
  }

}
