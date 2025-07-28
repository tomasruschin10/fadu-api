import { Faculty } from "src/models/faculty.entity";

export type PayloadFaculty = Pick<Faculty, 'title' | 'description' | 'image_id'>

export type PayloadUpdateFaculty = Partial<PayloadFaculty>