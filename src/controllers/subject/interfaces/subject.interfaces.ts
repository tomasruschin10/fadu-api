import { Subject } from "src/models/subject.entity";

export interface subjectBody {
    data: Array<subBody>;
} 

export interface subjectUpdateBody {
    data: Array<subBody>;
    deleteData: Array<number>;
} 

interface subBody {
    name: string
    subject_category_id: number
    subjectParent?: Array<subjectParent>
}
interface subjectParent {
    key: number
    id: number
}

export type BodySubjects = {
    data: Array<PayloadSubject>
}

export type PayloadSubject = Pick<Subject, 'name' |'subject_category_id' | 'chairs' | 'faculty_id' | 'info' | 'label' | 'selective' | 'url' | 'selectiveSubjects' | 'subjectParent'>;

export type PayloadUpdateSubject = Partial<PayloadSubject>;