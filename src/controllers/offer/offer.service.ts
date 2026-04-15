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
import { WinstonLogger } from "@payk/nestjs-winston";
import { UserInteractionRepository } from "@/modules/database/repositories/userInteraction.repository";
import { NotificationService } from "../notifications/notification.service";

const WORK_OFFER_CATEGORY_ID = 1;

@Injectable()
export class OfferService {
  private readonly logger = new WinstonLogger(OfferService.name);

  constructor(
    private readonly offerRepository: OfferRepository,
    private readonly imageRepository: ImageRepository,
    private readonly userInteractionRepository: UserInteractionRepository,

    private firestorageService: FirestorageService,
    private readonly userActionService: UserActionService,
    private readonly notifications: NotificationService,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const dataInfo = data
      ? JSON.stringify(data, null, 2)
      : "No additional data";

    const logMessage = `
[INFO] ${timestamp} - ${this.constructor.name}.${method}
Message: ${message}
Data: ${dataInfo}
----------------------------------------`;

    this.logger.log(logMessage);
  }

  private logError(
    method: string,
    message: string,
    error?: any,
    context?: any,
  ) {
    const timestamp = new Date().toISOString();
    const errorMessage =
      error instanceof Error ? error.stack : JSON.stringify(error);
    const contextInfo = context
      ? JSON.stringify(context, null, 2)
      : "No additional context";

    const logMessage = `
[ERROR] ${timestamp} - ${this.constructor.name}.${method}
Message: ${message}
Error: ${errorMessage}
Context: ${contextInfo}
----------------------------------------`;

    this.logger.error(logMessage);
  }

  async create(request: any, files, faculty_id: number | null) {
    this.logInfo("create", "Starting offer creation", {
      userId: request.userId,
      offerCategoryId: request.offer_category_id,
      filesCount: files?.length || 0,
      facultyId: faculty_id,
    });

    try {
      const imagesP = files.map(
        async (file) => await this.imageRepository.create(file),
      );
      const images = await Promise.all(imagesP);

      this.logInfo("create", "Images created successfully", {
        imagesCount: images.length,
        imageIds: images.map((img) => img.id),
      });

      const data: any = {
        title: request.title,
        offer_category_id: request.offer_category_id,
        career_id: !isNaN(parseInt(request.career_id))
          ? parseInt(request.career_id)
          : null,
        user_id: request.userId,
        url: request.url,
        faculty_id: faculty_id,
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

        this.logInfo("create", "Validating dates", {
          startDate: request.start_date,
          endDate: request.end_date,
          startDateValid: start_date_is_valid,
          endDateValid: end_date_is_valid,
        });

        if (start_date_is_valid && end_date_is_valid) {
          data.start_date = request.start_date;
          data.end_date = request.end_date;
        } else {
          this.logError("create", "Invalid date format", null, {
            startDate: request.start_date,
            endDate: request.end_date,
          });
          throw new HttpException(
            "Formato de fechas invalido",
            HttpStatus.BAD_REQUEST,
          );
        }
      }

      this.logInfo("create", "Creating offer in repository", {
        offerData: data,
      });

      const offer = await this.offerRepository.create(data, images);

      if (!offer) {
        this.logError(
          "create",
          "Offer creation failed - repository returned null/undefined",
          null,
          { data },
        );
        throw new BadRequestException(["incorrect data"]);
      }

      this.logInfo("create", "Offer created successfully", {
        offerId: offer.id,
        offerTitle: offer.title,
      });

      this.logInfo("create", "Checking user action for UPLOAD_RESOURCE", {
        userId: request.userId,
      });

      const actionResult = await this.userActionService.checkAndCreateAction(
        "UPLOAD_RESOURCE",
        request.userId,
      );

      this.logInfo("create", "User action processed", {
        userId: request.userId,
        actionCreated: actionResult.created,
        actionDetails: actionResult.created
          ? actionResult.action
          : actionResult.message,
      });

      const finalOffer = await this.getById(offer.id);

      this.logInfo("create", "Offer creation completed successfully", {
        offerId: finalOffer.id,
        offerTitle: finalOffer.title,
      });

      // Fire-and-forget: in-app notification to users in the matching career
      // when this is a job offer (category id = 1).
      this.notifyJobOfferCreated(finalOffer).catch(() => undefined);

      return finalOffer;
    } catch (error) {
      this.logError("create", "Error during offer creation", error, {
        userId: request.userId,
        offerCategoryId: request.offer_category_id,
        filesCount: files?.length || 0,
      });
      throw error;
    }
  }

  private async notifyJobOfferCreated(offer: any) {
    if (!offer) return;
    if (offer.offer_category_id !== WORK_OFFER_CATEGORY_ID) return;
    let userIds: number[] = [];
    if (offer.career_id) {
      userIds = await this.notifications.getUsersInCareer(offer.career_id);
    } else if (offer.faculty_id) {
      userIds = await this.notifications.getUsersInFaculty(offer.faculty_id);
    }
    if (userIds.length === 0) return;
    await this.notifications.sendMany(
      userIds,
      "Nueva oferta laboral",
      offer.title ?? "Nueva oportunidad disponible",
      "job",
      offer.id,
      "in_app_only",
    );
  }

  async getAll(
    career: number | null,
    faculty: number | null,
    search: string,
    onlyAvailable: boolean,
  ) {
    return await this.offerRepository.getAll(
      career,
      faculty,
      search,
      onlyAvailable,
    );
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
    const offer = await this.offerRepository.getById(id);
    const images = offer?.images || [];

    await this.userInteractionRepository.deleteByOfferId(offer.id);
    await this.offerRepository.delete(offer.id);

    for (const image of images) {
      try {
        if (image?.name) {
          await this.firestorageService.remove(image.name);
        }
      } catch (error) {
        console.error("Error deleting firebase image:", error);
      }
    }

    return { statusCode: 200, message: "removed" };
  }

  async getWorkOffers(
    search: string,
    onlyAvailable: boolean,
  ) {
    return await this.offerRepository.getWorkOffers(
      search,
      onlyAvailable,
    );
  }

  async getCourseOffers(career, search) {
    const offers = await this.offerRepository.getCourseOffers(career, search);
    return offers;
  }
  async getAdminCourseOffers(search) {
    const offers = await this.offerRepository.getAllCourseOffers(search);
    return offers;
  }
  async getAdminWorkOffers(search, faculty_id: number | null) {
    const offers = await this.offerRepository.getAdminWorkOffers(
      search,
      faculty_id,
    );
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
    if (typeof timestamp !== "number" || Number.isNaN(timestamp)) return false;
    return date.toISOString().startsWith(dateString);
  }
}
