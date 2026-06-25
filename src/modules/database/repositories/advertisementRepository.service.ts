import { Injectable, Inject, HttpException, HttpStatus } from "@nestjs/common";
import { Repository } from "typeorm";
import { Advertisement } from "../../../models/advertisement.entity";
import { SharedService } from "src/modules/shared/shared.service";
@Injectable()
export class AdvertisementRepository {
  constructor(
    @Inject("ADVERTISEMENT_REPOSITORY")
    private advertisementsRepository: Repository<Advertisement>,
    private sharedService: SharedService,
  ) {}

  async create(request): Promise<any> {
    //save advertisement
    const advertisement = await this.advertisementsRepository.create(request);
    await this.advertisementsRepository.save(advertisement);

    //return
    return advertisement;
  }

  async getAll(
    active: string,
    career: number | null,
    faculty: number | null,
  ): Promise<Advertisement[] | string> {
    const date = new Date();

    const queryBuilder = this.advertisementsRepository
      .createQueryBuilder("a")
      .innerJoinAndSelect("a.image", "ai")
      .innerJoinAndSelect("a.partner", "ap")
      .leftJoinAndSelect("a.career", "ac")
      .leftJoinAndSelect("a.story_image", "asi");

    if (active === "active") {
      queryBuilder.andWhere(
        "((a.date_start <= :date AND a.date_end >= :date) OR (a.date_start IS NULL AND a.date_end IS NULL))",
        { date },
      );
    }

    if (career && faculty) {
      queryBuilder.andWhere(
        `
      (
        a.career_id = :career
        OR (a.career_id IS NULL AND a.faculty_id = :faculty)
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { career, faculty },
      );
    } else if (career) {
      queryBuilder.andWhere(
        `
      (
        a.career_id = :career
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { career },
      );
    } else if (faculty) {
      queryBuilder.andWhere(
        `
      (
        (a.career_id IS NULL AND a.faculty_id = :faculty)
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { faculty },
      );
    } else {
      queryBuilder.andWhere(
        `
      a.career_id IS NULL AND a.faculty_id IS NULL
      `,
      );
    }

    return await queryBuilder.orderBy("a.order", "ASC").getMany();
  }

  async getByKey(
    key: string,
    career: number | null,
    faculty: number | null,
    active?: string,
  ): Promise<Advertisement[] | string> {
    const date = new Date(Date.now()).toISOString();

    const queryBuilder = this.advertisementsRepository
      .createQueryBuilder("a")
      .innerJoinAndSelect("a.image", "ai")
      .innerJoinAndSelect("a.partner", "ap")
      .leftJoinAndSelect("a.career", "ac")
      .leftJoinAndSelect("a.story_image", "asi")
      .where("a.key = :key", { key })
      .orderBy("a.order", "ASC");

    if (active === "active") {
      queryBuilder.andWhere("a.date_start <= :date AND a.date_end >= :date", {
        date,
      });
    }

    if (career && faculty) {
      queryBuilder.andWhere(
        `
      (
        a.career_id = :career
        OR (a.career_id IS NULL AND a.faculty_id = :faculty)
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { career, faculty },
      );
    } else if (career) {
      queryBuilder.andWhere(
        `
      (
        a.career_id = :career
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { career },
      );
    } else if (faculty) {
      queryBuilder.andWhere(
        `
      (
        (a.career_id IS NULL AND a.faculty_id = :faculty)
        OR (a.career_id IS NULL AND a.faculty_id IS NULL)
      )
      `,
        { faculty },
      );
    } else {
      queryBuilder.andWhere(
        `
      a.career_id IS NULL AND a.faculty_id IS NULL
      `,
      );
    }

    return await queryBuilder.getMany();
  }

  async getById(id: number): Promise<Advertisement> {
    const advertisement = await this.advertisementsRepository
      .createQueryBuilder("a")
      .innerJoinAndSelect("a.image", "ai")
      .innerJoinAndSelect("a.partner", "ap")
      .leftJoinAndSelect("a.career", "ac")
      .leftJoinAndSelect("a.promotion", "apr")
      .leftJoinAndSelect("a.story_image", "asi")
      .where("a.id = :id", { id })
      .getOne();

    if (!advertisement) {
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    }

    return advertisement;
  }

  async update(id: number, request): Promise<any> {
    let advertisement = await this.advertisementsRepository.findOne(id);
    if (!advertisement)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);

    advertisement = await this.sharedService.updateObject(
      advertisement,
      request,
    );
    advertisement.career_id =
      request.career_id == null ? null : advertisement.career_id;
    if (request.remove_story === "true") {
      advertisement.story_image_id = null;
    }

    await this.advertisementsRepository.save(advertisement);

    return advertisement;
  }

  async delete(id: number) {
    const result = await this.advertisementsRepository.delete(id);

    if (!result.affected) {
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    }

    return { message: "removed" };
  }
}
