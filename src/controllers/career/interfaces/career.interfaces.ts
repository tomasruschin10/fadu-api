import { Career } from "src/models/career.entity"

export interface careerBody {
    name: string
    description_url: string
    image: Express.Multer.File
}

export type PayloadCareer  = Pick<Career, 'name' | 'description_url' | 'faculty_id' | 'image_id'>

export type PayloadCareerUpdate = Partial<PayloadCareer>