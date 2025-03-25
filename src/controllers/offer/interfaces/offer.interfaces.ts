export interface offerBody {
    title: string;
    point: number;
    offer_category_id: number;
    career_id: number;
    description: string;
    name?:string;
    company?: string;
    phone?: string;
    url?: string;
    images: Express.Multer.File[]
    order?: number;
} 
