import { Image } from "@/models/image.entity";
import { PaidBanner } from "@/models/paidBanner.entity";

export type PayloadPaidBanner = Pick<
  PaidBanner,
  'title' | 'career_id' | 'date_start' | 'date_end' | 'faculty_id' | 'location' | 'order' | 'url'
> & { image_id?: number, image?: Image }