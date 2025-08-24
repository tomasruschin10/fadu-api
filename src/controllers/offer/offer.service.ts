import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
  Inject,
  forwardRef,
} from "@nestjs/common";
import { ImageRepository } from "src/modules/database/repositories/imageRepository.service";
import { OfferRepository } from "../../modules/database/repositories/offerRepository.service";
import { FirestorageService } from "../firestorage/firestorage.service";
import { Offer } from "src/models/offer.entity";
import { UserActionService } from "../userAction/userAction.service";

@Injectable()
export class OfferService {
  constructor(
    private readonly offerRepository: OfferRepository,
    private readonly imageRepository: ImageRepository,
    private firestorageService: FirestorageService,
    private readonly userActionService: UserActionService,
  ) {}

  async create(request: any, files) {

    const imagesP = files.map(async (file) => await this.imageRepository.create(file));
    const images = await Promise.all(imagesP);
    // return images;

    // request.image_id = (await this.imageRepository.create(file)).id;
  
    const data: any = {
      title: request.title,
      offer_category_id: request.offer_category_id,
      // image_id: request.image_id,
      // images: images,
      career_id: !isNaN(parseInt(request.career_id)) ? parseInt(request.career_id) : null ,
      user_id: request.userId,
      url: request.url,
    };
    if (request?.email) {
      data.email = request.email;
    }
    if (request?.name) {
      data.name = request.name;
    }
    if (request?.description) {
      data.description = request.description;
    }
    if (request?.partner_id) {
      data.partner_id = request.partner_id;
    }
    if (request?.company) {
      data.company = request.company;
    }
    if (request?.phone) {
      data.phone = request.phone;
    }
    if (request?.order) {
      data.order = request.order;
    }

    const both_dates_present = request?.start_date && request?.end_date;
    if (both_dates_present) {
      const start_date_is_valid = this.isValidDate(request.start_date);
      const end_date_is_valid = this.isValidDate(request.end_date);

      if (start_date_is_valid && end_date_is_valid) {
        data.start_date = request.start_date;
        data.end_date = request.end_date;
      } else {
       throw new HttpException('Formato de fechas invalido', HttpStatus.BAD_REQUEST)
      }

    }

    const offer = await this.offerRepository.create(data, images);
    if (!offer) throw new BadRequestException(["incorrect data"]);
    await this.userActionService.checkAndCreateAction('UPLOAD_RESOURCE', request.userId);
    return await this.getById(offer.id);
  }
  
  async getAll(career, search, onlyAvailable: boolean) {
    const offers = await this.offerRepository.getAll(career, search, onlyAvailable);
    return offers;
  }

  async getById(id: number) {
    const offer = await this.offerRepository.getById(id);
    return offer;
  }

  async updateOfferApprovedStatus(id: number) {
    const offer = (await this.offerRepository.getById(id)) as Offer;
    const updateData = { approved: !offer.approved };
    console.log(offer, updateData);
    return await this.offerRepository.update(id, updateData);
  }

  async update(id: number, request: any, file) {
    const offer = await this.offerRepository.update(id, request);

    if (file) {
      await this.deleteFirebase(offer.image_id);
      await this.imageRepository.update(offer.image_id, file);
    }

    return await this.getById(offer.id);
  }

  async delete(id: number) {
    const offer = await this.offerRepository.delete(id);
    await this.deleteFirebase(offer.image_id);
    await this.imageRepository.delete(offer.image_id);

    return { statusCode: 200, message: "removed" };
  }

  async getWorkOffers(career, search, onlyAvailable: boolean) {
    const offers = await this.offerRepository.getWorkOffers(career, search, onlyAvailable);
    return offers;
  }

  async getCourseOffers(career, search) {
    const offers = await this.offerRepository.getCourseOffers(career, search);
    return offers;
  }
  async getAdminCourseOffers(search) {
    const offers = await this.offerRepository.getAllCourseOffers(search);
    return offers;
  }
  async getAdminWorkOffers(search) {
    const offers = await this.offerRepository.getAdminWorkOffers(search);
    return offers;
  }
  async getAdminAll(search, faculty_id: number | null) {
    const offers = await this.offerRepository.getAdminAll(search, faculty_id);
    return offers;
  }
  async deleteFirebase(image_id) {
    let image = await this.imageRepository.getById(image_id);

    image ? await this.firestorageService.remove(image.name) : null;
    return true;
  }


  private isValidDate(dateString: string): boolean {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateString.match(regex)) return false;
    const date = new Date(dateString);
    const timestamp = date.getTime();
    if (typeof timestamp !== 'number' || Number.isNaN(timestamp)) return false;
    return date.toISOString().startsWith(dateString);
  }
}
