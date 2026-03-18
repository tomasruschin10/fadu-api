import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpStatus,
  HttpException,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
  Req,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { PromotionService } from "./promotion.service";
import { Promotion } from "../../models/promotion.entity";
import {
  CreatePromotionDto,
  ResponsePromotionDto,
  UpdatePromotionDto,
} from "./dto/promotion.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { FileInterceptor } from "@nestjs/platform-express";
import { FirestorageService } from "../firestorage/firestorage.service";

@ApiTags("Promotions")
@Controller("promotions")
export class PromotionController {
  constructor(
    private readonly promotionService: PromotionService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Post("create")
  // @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Create a new promotion" })
  @ApiResponse({
    status: 201,
    description: "The promotion has been successfully created.",
    type: Promotion,
  })
  @UseInterceptors(FileInterceptor("image"))
  async create(
    @Body() createPromotionDto: CreatePromotionDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req,
  ): Promise<ResponsePromotionDto> {
    const fileUploaded = await this.uploadFile(file);
    const faculty_id = req["facultyId"];
    createPromotionDto.faculty_id = faculty_id || null;
    return this.promotionService.create(createPromotionDto, fileUploaded);
  }

  @Get("all")
  @ApiOperation({ summary: "Get all promotions" })
  @ApiResponse({
    status: 200,
    description: "Return all promotions.",
    type: [Promotion],
  })
  async findAll(@Req() req): Promise<ResponsePromotionDto[]> {
    const faculty_id = req["facultyId"];
    return this.promotionService.getAll(faculty_id || null);
  }

  @Get("featured")
  @ApiOperation({ summary: "Get featured promotions" })
  @ApiResponse({
    status: 200,
    description: "Return featured promotions.",
    type: [Promotion],
  })
  async getFeatured(): Promise<ResponsePromotionDto[]> {
    return this.promotionService.getFeaturedPromotions();
  }

  @Get("active")
  @ApiOperation({ summary: "Get active promotions" })
  @ApiResponse({
    status: 200,
    description: "Return active promotions.",
    type: [Promotion],
  })
  async getActive(@Req() req): Promise<ResponsePromotionDto[]> {
    const faculty_id = req["facultyId"];
    return this.promotionService.getActivePromotions(faculty_id || null);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a promotion by id" })
  @ApiResponse({
    status: 200,
    description: "Return the promotion.",
    type: Promotion,
  })
  @ApiResponse({ status: 404, description: "Promotion not found." })
  async findOne(@Param("id") id: string): Promise<ResponsePromotionDto> {
    const promotion = await this.promotionService.getById(+id);
    if (!promotion) {
      throw new HttpException("Promotion not found", HttpStatus.NOT_FOUND);
    }
    return promotion;
  }

  @Put(":id")
  // @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Update a promotion" })
  @ApiResponse({
    status: 200,
    description: "The promotion has been successfully updated.",
    type: Promotion,
  })
  @UseInterceptors(FileInterceptor("image"))
  async update(
    @Param("id") id: string,
    @Body() updatePromotionDto: UpdatePromotionDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ResponsePromotionDto> {
    const fileUploaded = await this.uploadFile(file);
    return this.promotionService.update(+id, updatePromotionDto, fileUploaded);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Delete a promotion" })
  @ApiResponse({
    status: 200,
    description: "The promotion has been successfully deleted.",
  })
  async remove(@Param("id") id: string): Promise<void> {
    return this.promotionService.delete(+id);
  }

  @Post(":id/interact")
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Add an interaction to a promotion" })
  @ApiResponse({
    status: 200,
    description: "The interaction has been successfully added.",
  })
  async addInteraction(
    @Param("id") id: string,
    @Body("userId") userId: number,
    @Body("interactionType") interactionType: string,
  ): Promise<void> {
    return this.promotionService.addInteraction(userId, +id, interactionType);
  }

  @Get(":id/interactions")
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: "Get interactions for a promotion" })
  @ApiResponse({
    status: 200,
    description: "Return the interactions for the promotion.",
    type: [Object],
  })
  async getInteractions(@Param("id") id: string): Promise<any[]> {
    return this.promotionService.getPromotionInteractions(+id);
  }

  async uploadFile(file) {
    if (file) {
      let tm = Date.now();
      return await this.firestorageService.uploadFile("promotions", file, tm);
    } else {
      throw new BadRequestException(["Image file is required"]);
    }
  }
}
