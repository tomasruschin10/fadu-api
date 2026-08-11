import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
  Request,
  Response,
  Res,
  UseGuards,
  Put,
  Param,
  ParseIntPipe,
  Delete,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  Query,
  Headers,
  Req,
} from "@nestjs/common";

import { AdvertisementService } from "./advertisement.service";
import { ApiTags, ApiParam, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { advertisementBody } from "./interfaces/advertisement.interfaces";
import {
  advertisementDto,
  advertisementCreateDto,
  advertisementUpdateDto,
} from "./dto/AdvertisementDto.dto";
import { FirestorageService } from "../firestorage/firestorage.service";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import * as jwt from "jsonwebtoken";

@ApiTags("Advertisement")
@Controller("advertisement")
export class AdvertisementController {
  constructor(
    private advertisementService: AdvertisementService,
    private firestorageService: FirestorageService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post("create")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 400, description: "Incorrect Data" })
  @ApiResponse({
    status: 200,
    description: "Correct Registration",
    type: advertisementDto,
  })
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'image', maxCount: 1 },
    { name: 'story_image', maxCount: 1 },
  ]))
  async create(
    @Body() body: advertisementCreateDto,
    @UploadedFiles() files: { image?: Express.Multer.File[], story_image?: Express.Multer.File[] },
  ) {
    const createBody: any = body;
    const imageUploaded = await this.uploadFileRequired(files?.image?.[0]);
    const storyImageUploaded = await this.uploadFileOptional(files?.story_image?.[0]);

    const faculty_id = body["faculty_id"] ? +body["faculty_id"] : null;

    return await this.advertisementService.create(
      createBody,
      imageUploaded,
      storyImageUploaded,
      faculty_id,
    );
  }

  @Get("all/public")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: advertisementDto })
  async getAllPublic(
    @Query("faculty_id") facultyIdParam: string,
    @Query("key") key: string,
  ) {
    const facultyId = facultyIdParam ? +facultyIdParam : null;

    if (key) {
      return await this.advertisementService.getByKey(key, null, facultyId, "active");
    }

    return await this.advertisementService.getAll("active", null, facultyId);
  }

  // @UseGuards(JwtAuthGuard)
  @UseGuards(JwtAuthGuard)
  @Get("all/:active?")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: advertisementDto })
  async getAll(
    @Param("active") active: string,
    @Query("key") key: string,
    @Headers() header,
  ) {
    const data: any = jwt.decode(header.authorization.replace("Bearer ", ""));

    const careerId =
      data?.userData?.career_id ?? data?.userData?.career?.id ?? null;

    const facultyId =
      data?.userData?.faculty_id ?? data?.userData?.faculty?.id ?? null;

    if (key) {
      return await this.advertisementService.getByKey(
        key,
        careerId,
        facultyId,
        active,
      );
    }

    return await this.advertisementService.getAll(active, careerId, facultyId);
  }

  // @UseGuards(JwtAuthGuard)
  @Get(":id")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({ status: 200, description: "Correct", type: advertisementDto })
  async getById(@Param("id", ParseIntPipe) id: number) {
    return await this.advertisementService.getById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put("update/:id")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 400, description: "Incorrect Data" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({
    status: 200,
    description: "Updated Registration",
    type: advertisementDto,
  })
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'image', maxCount: 1 },
    { name: 'story_image', maxCount: 1 },
  ]))
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() req: advertisementUpdateDto,
    @UploadedFiles() files: { image?: Express.Multer.File[], story_image?: Express.Multer.File[] },
  ) {
    const updateBody: advertisementBody = req;
    const imageUploaded = await this.uploadFileOptional(files?.image?.[0]);
    const storyImageUploaded = await this.uploadFileOptional(files?.story_image?.[0]);
    return await this.advertisementService.update(id, updateBody, imageUploaded, storyImageUploaded);
  }

  @UseGuards(JwtAuthGuard)
  @Delete("delete/:id")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({
    status: 200,
    description: "Record Removed",
    type: advertisementDto,
  })
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.advertisementService.delete(id);
  }

  async uploadFileRequired(file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException(["Image file is required"]);
    }
    return await this.firestorageService.uploadFile("advertisements", file, Date.now());
  }

  async uploadFileOptional(file?: Express.Multer.File) {
    if (!file) return undefined;
    return await this.firestorageService.uploadFile("advertisements", file, Date.now());
  }
}
