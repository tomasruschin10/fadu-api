import { Injectable, Inject, HttpException, HttpStatus } from "@nestjs/common";
import { Repository } from "typeorm";
import { Offer } from "../../../models/offer.entity";
import { SharedService } from "src/modules/shared/shared.service";
import { ImageRepository } from "./imageRepository.service";
@Injectable()
export class OfferRepository {
  constructor(
    @Inject("OFFER_REPOSITORY")
    private offersRepository: Repository<Offer>,
    private sharedService: SharedService,
    private imageRepository: ImageRepository,
  ) {}

  // Normaliza imágenes según la nueva lógica
  private readonly normalizeImages = async <T extends Record<string, any>>(
    itemOrItems: T | T[],
  ): Promise<T | T[]> => {
    try {
      // Convertir a array si es un solo objeto
      const items = Array.isArray(itemOrItems) ? itemOrItems : [itemOrItems];

      const normalizedItems = await Promise.all(
        items.map(async (item) => {
          try {
            if (Array.isArray(item.images)) {
              if (item.images.length > 1) {
                return item; // Si tiene varias imágenes, lo dejamos igual
              } else if (item.images.length === 1) {
                return { ...item, image: item.images[0], images: undefined }; // Si tiene una imagen, cambiamos 'images' a 'image'
              }
            }

            // Si no tiene imágenes pero tiene un image_id, buscar una imagen en la BD
            if ((!item.images || item.images.length === 0) && item.image_id) {
              const fallbackImage = await this.imageRepository.getById(
                item.image_id,
              );
              return { ...item, image: fallbackImage || null };
            }

            return item;
          } catch (err) {
            console.error("Error normalizing image for item:", item, err);
            return item;
          }
        }),
      );

      // Si el input original era un solo objeto, devolver un solo objeto
      return Array.isArray(itemOrItems) ? normalizedItems : normalizedItems[0];
    } catch (err) {
      console.error("Error in normalizeImages:", err);
      return itemOrItems;
    }
  };

  async create(request: any, images): Promise<any> {
    //save offer
    const offer = this.offersRepository.create(request);
    await this.offersRepository.save(offer);

    for (let image of images) {
      await this.imageRepository.assignOffer(image.id, offer);
    }

    return await this.normalizeImages(offer);
  }

  async getAll(
    career: number | null,
    faculty: number | null,
    search: string,
    onlyAvailable: boolean,
  ): Promise<Offer[] | string> {
    const queryBuilder = this.offersRepository
      .createQueryBuilder("o")
      .innerJoinAndSelect("o.offerCategory", "oo")
      .leftJoinAndSelect("o.image", "oi")
      .leftJoinAndSelect("o.partner", "op")
      .leftJoinAndSelect("o.career", "os")
      .where("o.offer_category_id NOT IN (:...categories)", {
        categories: [1, 2],
      })
      .andWhere("o.approved = :approved", { approved: true });

    if (career && faculty) {
      queryBuilder.andWhere(
        `
      (
        o.career_id = :career
        OR (o.career_id IS NULL AND o.faculty_id = :faculty)
        OR (o.career_id IS NULL AND o.faculty_id IS NULL)
      )
      `,
        { career, faculty },
      );
    } else if (career) {
      queryBuilder.andWhere(
        `
      (
        o.career_id = :career
        OR (o.career_id IS NULL AND o.faculty_id IS NULL)
      )
      `,
        { career },
      );
    } else if (faculty) {
      queryBuilder.andWhere(
        `
      (
        (o.career_id IS NULL AND o.faculty_id = :faculty)
        OR (o.career_id IS NULL AND o.faculty_id IS NULL)
      )
      `,
        { faculty },
      );
    } else {
      queryBuilder.andWhere(
        `
      o.career_id IS NULL AND o.faculty_id IS NULL
      `,
      );
    }

    if (search) {
      const searchQuery = search.trim();
      if (searchQuery.length > 0) {
        queryBuilder.andWhere(
          "(o.description LIKE :search OR o.title LIKE :search)",
          { search: `%${searchQuery}%` },
        );
      }
    }

    if (onlyAvailable) {
      const currentDate = new Date();
      queryBuilder.andWhere(
        "((o.start_date <= :currentDate AND o.end_date >= :currentDate) OR (o.start_date IS NULL AND o.end_date IS NULL))",
        { currentDate },
      );
    }

    const offers = await queryBuilder.orderBy("o.order", "ASC").getMany();

    return (await this.normalizeImages(offers)) as Offer[];
  }

  async getById(id): Promise<Offer | null> {
    const offer = await this.offersRepository
      .createQueryBuilder("o")
      .innerJoinAndSelect("o.offerCategory", "oo")
      .leftJoinAndSelect("o.images", "oi")
      .leftJoinAndSelect("o.partner", "op")
      .leftJoinAndSelect("o.career", "oc")
      .where(`o.id = ${id}`)
      .getOne();
    if (!offer) {
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    }
    return (await this.normalizeImages(offer)) as Offer;
  }

  async update(id: number, request): Promise<any> {
    let offer = await this.offersRepository.findOne(id);
    if (!offer)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);

    offer = await this.sharedService.updateObject(offer, request);
    console.log("updateObject ", request, offer);
    await this.offersRepository.save(offer);

    return (await this.normalizeImages(offer)) as Offer;
  }

  async delete(id): Promise<any> {
    const offer = await this.offersRepository.findOne(id);
    if (!offer)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    await this.offersRepository.delete(offer.id);

    return (await this.normalizeImages(offer)) as Offer;
  }

  async getWorkOffers(
    career: number | null,
    faculty: number | null,
    search: string,
    onlyAvailable: boolean,
  ): Promise<Offer[] | string> {
    try {
      const queryBuilder = this.offersRepository
        .createQueryBuilder("o")
        .innerJoinAndSelect("o.offerCategory", "oo")
        .leftJoinAndSelect("o.images", "oi")
        .leftJoinAndSelect("o.partner", "op")
        .leftJoinAndSelect("o.career", "oc")
        .where("o.offer_category_id = 1")
        .andWhere("o.approved = 1");

      if (career && faculty) {
        queryBuilder.andWhere(
          `
        (
          o.career_id = :career
          OR (o.career_id IS NULL AND o.faculty_id = :faculty)
          OR (o.career_id IS NULL AND o.faculty_id IS NULL)
        )
        `,
          { career, faculty },
        );
      } else if (career) {
        queryBuilder.andWhere(
          `
        (
          o.career_id = :career
          OR (o.career_id IS NULL AND o.faculty_id IS NULL)
        )
        `,
          { career },
        );
      } else if (faculty) {
        queryBuilder.andWhere(
          `
        (
          (o.career_id IS NULL AND o.faculty_id = :faculty)
          OR (o.career_id IS NULL AND o.faculty_id IS NULL)
        )
        `,
          { faculty },
        );
      } else {
        queryBuilder.andWhere(
          `
        o.career_id IS NULL AND o.faculty_id IS NULL
        `,
        );
      }

      if (search) {
        const searchQuery = search.trim();
        if (searchQuery.length > 0) {
          queryBuilder.andWhere(
            "(o.description LIKE :search OR o.title LIKE :search)",
            { search: `%${searchQuery}%` },
          );
        }
      }

      if (onlyAvailable) {
        const currentDate = new Date();
        queryBuilder.andWhere(
          "((o.start_date <= :currentDate AND o.end_date >= :currentDate) OR (o.start_date IS NULL AND o.end_date IS NULL))",
          { currentDate },
        );
      }

      const offers = await queryBuilder.orderBy("o.id", "DESC").getMany();

      return (await this.normalizeImages(offers)) as Offer[];
    } catch (error) {
      console.error("Error in getWorkOffers:", error);
      throw new Error("getWorkOffers error: " + (error?.message || error));
    }
  }

  async getCourseOffers(
    career: string,
    search: string,
  ): Promise<Offer[] | string> {
    let query = this.offersRepository
      .createQueryBuilder("o")
      .innerJoinAndSelect("o.offerCategory", "oo")
      .leftJoinAndSelect("o.image", "oi")
      .leftJoinAndSelect("o.partner", "op")
      .leftJoinAndSelect("o.career", "oc")
      .where("o.offer_category_id = :categoryId AND o.approved = :approved", {
        categoryId: 2,
        approved: 1,
      });

    if (career) {
      query = query.andWhere("o.career_id = :careerId", { careerId: career });
    }

    if (search) {
      query = query.andWhere(
        "(o.description LIKE :search OR o.title LIKE :search)",
        { search: `%${search}%` },
      );
    }

    query = query.orderBy("o.id", "DESC");

    try {
      const offers = await query.getMany();
      return (await this.normalizeImages(offers)) as Offer[];
    } catch (error) {
      return "Error retrieving course offers.";
    }
  }

  async getAdminAll(
    search: string,
    faculty_id: null | number,
  ): Promise<Offer[]> {
    const queryBuilder = this.offersRepository
      .createQueryBuilder("o")
      .innerJoinAndSelect("o.offerCategory", "oo")
      .leftJoinAndSelect("o.images", "oi")
      .leftJoinAndSelect("o.partner", "op")
      .leftJoinAndSelect("o.career", "os")
      .where("o.offer_category_id NOT IN (:...categories)", {
        categories: [1, 2],
      });

    if (faculty_id) {
      queryBuilder.andWhere("o.faculty_id = :facultyId", {
        facultyId: faculty_id,
      });
    }

    if (search) {
      const searchQuery = search.trim();
      if (searchQuery.length > 0) {
        queryBuilder.andWhere(
          "(o.description LIKE :search OR o.title LIKE :search)",
          { search: `%${searchQuery}%` },
        );
      }
    }

    const offers = await queryBuilder.orderBy("o.order", "ASC").getMany();

    return (await this.normalizeImages(offers)) as Offer[];
  }

  async getAdminWorkOffers(
    search: string,
    faculty_id: number | null,
  ): Promise<Offer[] | string> {
    try {
      const queryBuilder = this.offersRepository
        .createQueryBuilder("o")
        .innerJoinAndSelect("o.offerCategory", "oo")
        .leftJoinAndSelect("o.images", "oi")
        .leftJoinAndSelect("o.partner", "op")
        .leftJoinAndSelect("o.career", "oc")
        .where("o.offer_category_id = 1");

      if (faculty_id) {
        queryBuilder.andWhere("o.faculty_id = :faculty_id", { faculty_id });
      }
      if (search) {
        queryBuilder.andWhere(
          "(o.description LIKE :search OR o.title LIKE :search)",
          { search: `%${search}%` },
        );
      }

      const offers = await queryBuilder.orderBy("o.id", "DESC").getMany();

      return (await this.normalizeImages(offers)) as Offer[];
    } catch (error) {
      console.error("Error in getAdminWorkOffers:", error);
      return "Error retrieving admin work offers.";
    }
  }
  async getAllCourseOffers(search: string): Promise<Offer[] | string> {
    let query = this.offersRepository
      .createQueryBuilder("o")
      .innerJoinAndSelect("o.offerCategory", "oo")
      .leftJoinAndSelect("o.image", "oi")
      .leftJoinAndSelect("o.partner", "op")
      .leftJoinAndSelect("o.career", "oc")
      .where("o.offer_category_id = :categoryId", { categoryId: 2 });

    if (search) {
      query = query.andWhere(
        "(o.description LIKE :search OR o.title LIKE :search)",
        { search: `%${search}%` },
      );
    }

    query = query.orderBy("o.id", "DESC");

    try {
      const offers = await query.getMany();
      return (await this.normalizeImages(offers)) as Offer[];
    } catch (error) {
      console.error(error);
      return "Error retrieving course offers.";
    }
  }
}
