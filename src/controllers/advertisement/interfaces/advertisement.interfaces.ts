export interface advertisementBody {
  image: Express.Multer.File;
  url: string;
  key: string;
  career_id?: number | string | null;
  partner_id: number;
  date_start: Date;
  date_end: Date;
}
