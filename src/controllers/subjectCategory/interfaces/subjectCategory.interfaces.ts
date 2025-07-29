import { SubjectCategory } from "src/models/subjectCategory.entity";

export interface subjectCategoryBody {
    name: string;
    career_id: number;
    faculty_id: number;
}

export type PayloadSubjectCategory = Pick<SubjectCategory, 'name' | 'career_id' | 'faculty_id' | 'description' | 'year'>;

export type PayloadUpdateSubjectCategory = Partial<PayloadSubjectCategory>;