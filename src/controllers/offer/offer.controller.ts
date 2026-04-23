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
  UploadedFile,
  BadRequestException,
  Headers,
  Query,
  Patch,
  UploadedFiles,
  Req,
} from "@nestjs/common";

import { OfferService } from "./offer.service";
import { ApiTags, ApiParam, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { offerBody } from "./interfaces/offer.interfaces";
import { offerDto, offerCreateDto, offerUpdateDto } from "./dto/OfferDto.dto";
import { FirestorageService } from "../firestorage/firestorage.service";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import * as jwt from "jsonwebtoken";

@ApiTags("Offer")
@Controller("offer")
export class OfferController {
  constructor(
    private offerService: OfferService,
    private firestorageService: FirestorageService,
  ) {}

  @Post("create")
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FilesInterceptor("image"))
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 400, description: "Incorrect Data" })
  @ApiResponse({
    status: 200,
    description: "Correct Registration",
    type: offerDto,
  })
  async create(
    @Body() body: offerCreateDto,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    const filesUploaded = await this.uploadFiles(files);

    const createBody: any = body;
    const userId = req.user.userId;
    createBody.userId = userId;

    const faculty_id = body["faculty_id"] ? +body["faculty_id"] : null;

    return await this.offerService.create(
      createBody,
      filesUploaded,
      faculty_id,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Patch(":id/change-approved-status")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async changeApprovedStatus(@Param("id", ParseIntPipe) id: number) {
    return await this.offerService.updateOfferApprovedStatus(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get("all")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getAll(
    @Headers() header,
    @Query() query: { search: string },
    @Query("onlyAvailable") onlyAvailable: string = "false",
  ) {
    const data: any = jwt.decode(header.authorization.replace("Bearer ", ""));
    const onlyAvailableBool = onlyAvailable === "true";

    return await this.offerService.getAll(
      data.userData.career_id,
      data.userData.faculty_id,
      query.search,
      onlyAvailableBool,
    );
  }

  //@UseGuards(JwtAuthGuard)
  @Get(":id")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getById(@Param("id", ParseIntPipe) id: number) {
    return await this.offerService.getById(id);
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
    type: offerDto,
  })
  @UseInterceptors(FileInterceptor("image"))
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() req: offerUpdateDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const updateBody: offerBody = req;
    let fileUploaded = file ? await this.uploadFile(file) : null;
    return await this.offerService.update(id, updateBody, fileUploaded);
  }

  @UseGuards(JwtAuthGuard)
  @Delete("delete/:id")
  @ApiParam({ name: "id", required: true, description: "Record Identifier" })
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 404, description: "Record not found" })
  @ApiResponse({ status: 200, description: "Record Removed", type: offerDto })
  async delete(@Param("id", ParseIntPipe) id: number) {
    return await this.offerService.delete(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get("all/work")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getWorkOffers(
    @Query() query: { search: string },
    @Query("onlyAvailable") onlyAvailable: string = "false",
  ) {
    const onlyAvailableBool = onlyAvailable === "true";

    return await this.offerService.getWorkOffers(
      query.search,
      onlyAvailableBool,
    );
  }

  @Get("all/work/web")
  @ApiResponse({ status: 200, description: "Public work offers" })
  async getWorkOffersWeb() {
    return await this.offerService.getWorkOffers(undefined, true);
  }

  @UseGuards(JwtAuthGuard)
  @Get("all/course")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getCourseOffers(@Headers() header, @Query() query: { search: string }) {
    const data: any = jwt.decode(header.authorization.replace("Bearer ", ""));
    return await this.offerService.getCourseOffers(
      data.userData.career_id,
      query.search,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get("admin/all/course")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getAdminCourseOffers(
    @Headers() header,
    @Query() query: { search: string },
  ) {
    return await this.offerService.getAdminCourseOffers(query.search);
  }

  @UseGuards(JwtAuthGuard)
  @Get("admin/all/work/:faculty_id?")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getAdminWorkOffers(
    @Param("faculty_id") faculty_id: string,
    @Query() query: { search: string },
  ) {
    const facultyIdNum = faculty_id ? parseInt(faculty_id, 10) : null;
    return await this.offerService.getAdminWorkOffers(
      query.search,
      facultyIdNum,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get("all/admin")
  @ApiResponse({ status: 500, description: "Server Error" })
  @ApiResponse({ status: 200, description: "Correct", type: offerDto })
  async getAdminAll(@Query() query: { search: string }, @Req() req) {
    const faculty_id = req["facultyId"];
    return await this.offerService.getAdminAll(
      query.search,
      faculty_id || null,
    );
  }

  async uploadFile(file) {
    if (file) {
      let tm = Date.now();
      return await this.firestorageService.uploadFile("offers", file, tm);
    } else {
      throw new BadRequestException(["Image file is required", file]);
    }
  }

  async uploadFiles(files) {
    if (files) {
      let tm = Date.now();
      return await this.firestorageService.uploadFiles("offers", files, tm);
    } else {
      throw new BadRequestException(["Image file is required"]);
    }
  }
}
