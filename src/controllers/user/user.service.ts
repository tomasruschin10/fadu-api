import {forwardRef, BadRequestException, ForbiddenException, HttpStatus, Inject, Injectable} from '@nestjs/common';
import {User} from 'src/models/user.entity';
import { WinstonLogger } from '@payk/nestjs-winston';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { UserSubjectRepository } from 'src/modules/database/repositories/userSubjectRepository.service';
import { UserBlockRepository } from 'src/modules/database/repositories/userBlockRepository.service';
import { FirestorageService } from '../firestorage/firestorage.service';
import { SharedService } from 'src/modules/shared/shared.service';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { UserActionService } from '../userAction/userAction.service';
import { UserWithcounters } from './interfaces/user.interfaces';

@Injectable()
export class UserService {
    private readonly logger = new WinstonLogger(UserService.name);

    constructor(
      private readonly userRepository: UserRepository,
      private readonly referralHistoryRepository: ReferralHistoryRepository,
      private sharedService: SharedService,
      private readonly userActionService: UserActionService,
      private readonly userSubjectRepository: UserSubjectRepository,
      private readonly userBlockRepository: UserBlockRepository,
    ) {}

    async getAll(id: number, page: string, per_page: string, search: string, faculty_id: number | null, startDate?: string, endDate?: string):Promise<PaginationResponseDto<User[]>>{
      const { users, total } = await this.userRepository.getAll(id, page, per_page, search, faculty_id, startDate, endDate);
      return {
        data: User.sanitizeMany(users),
        meta: {
          current_page: +page,
          total_elements: total,
          per_page: +per_page,
          total_pages: Math.ceil(total / +per_page),
          next_page: +page < Math.ceil(total / +per_page)? +page + 1 : null,
          previous_page: +page > 1? +page - 1 : null,
        },
      }
    }

    async getAllForExport(id: number, search: string, faculty_id: number | null, startDate?: string, endDate?: string):Promise<User[]>{
      const { users } = await this.userRepository.getAllForExport(id, search, faculty_id, startDate, endDate);
      return User.sanitizeMany(users);
    }

     async findById(id:number){
        const user = await this.userRepository.findById(id)
        return User.sanitize(user);
     }

     async deleteUser(id:number) {
      const user = await this.userRepository.delete(id)
      return user;
   }

   async getUserReferralToken(id: number): Promise<string> {
    const token = await this.userRepository.getReferralToken(id)
    return token;
   }

   async saveReferral(token: string, phoneId: string): Promise<string> {
    this.logger.info(`Saving referral history for token: ${token} and phoneId: ${phoneId}`);
    await this.referralHistoryRepository.saveReferralHistory(token, phoneId);
    const user = await this.userRepository.getUserByToken(token);
    if (!user) {
      this.logger.error(`No user found for token: ${token}`);
      return 'No user found for token';
    }
    await this.userActionService.checkAndCreateAction('INVITE_FRIEND', user.id);
    return 'Referral history saved successfully!';
   }

   async search(
    search: string,
    page: string,
    per_page: string,
  ): Promise<User[] | PaginationResponseDto> {
    const users = await this.userRepository.search( page, per_page, search )

    const filters = {
      filtersQueries: [
        't.name LIKE :search',
        't.lastname LIKE :search',
        't.email LIKE :search',
        't.username LIKE :search'
      ],
      filtersValues: { search: `%${search}%` },
      joinString: ' OR '
    };

    const repositoty = this.userRepository.getRepository();
    const data = plainToClass(userDto, users, { excludeExtraneousValues: true });
    const response = await this.sharedService.formatPagination(page, per_page, data, repositoty, filters)

    return response;
  }

  async getUsersByPoints(
    page: number,
    per_page: number,
    orderby: 'referralCount' | 'opinionCount' | 'rewardRequestsCount' | 'actionPoints' | 'totalPoints',
    orderDirection: 'ASC' | 'DESC' = 'DESC',
    startDate?: string,
    endDate?: string,
  ): Promise<PaginationResponseDto<userDto[]>> {
    const data = await this.userRepository.getUsersRankedByPoints(page, per_page, orderby, orderDirection, startDate, endDate)
    const parsedData = {
      data: data.data.map(usr => plainToClass(userDto, usr, { excludeExtraneousValues: true })),
      meta: data.meta,
    }
    return parsedData;
  }

  async getUsersByPointsForExport(
    orderDirection: 'ASC' | 'DESC',
    orderby: 'referralCount' | 'opinionCount' | 'rewardRequestsCount' | 'actionPoints' | 'totalPoints',
    startDate?: string,
    endDate?: string,
  ): Promise<userDto[]> {
    const data = await this.userRepository.getUsersRankedByPointsForExport(orderDirection, orderby, startDate, endDate)
    const parsedData = data.map(usr => plainToClass(userDto, usr, { excludeExtraneousValues: true }))
    return parsedData;
  }

  getUserPoints(id: number): Promise<number> {
    return this.userRepository.getOpinionPoints(id);
  }

  async getProfileStats(userId: number): Promise<{
    approved_count: number;
    points: number;
    groups_count: number;
    resources_count: number;
    opinions_count: number;
    active_weeks: number;
  }> {
    const [stats, points] = await Promise.all([
      this.userRepository.getProfileStats(userId),
      this.userRepository.getOpinionPoints(userId).catch(() => 0),
    ]);
    return { ...stats, points };
  }

  private readonly URL_RE = /^https?:\/\/.{3,}/;

  private validateUrl(field: string, value: string | undefined): string | null | undefined {
    if (value === undefined) return undefined;        // not in payload → skip
    if (value === '' || value === null) return null;  // explicit clear
    if (!this.URL_RE.test(value))
      throw new BadRequestException(`El campo ${field} debe ser una URL válida (https://...)`);
    return value.slice(0, 255);
  }

  async updateProfile(
    userId: number,
    payload: {
      birthdate?: string;
      instagram?: string;
      web?: string;
      linkedin?: string;
      behance?: string;
      is_visible?: boolean;
    },
  ): Promise<any> {
    // ── Age gate ─────────────────────────────────────────────────────────────
    if (payload.is_visible === true) {
      let bdate = payload.birthdate;
      if (!bdate) {
        const stored = await this.userRepository.findById(userId);
        bdate = (stored as any)?.birthdate ?? undefined;
      }
      if (!bdate) {
        throw new BadRequestException(
          'Debés ingresar tu fecha de nacimiento para activar la visibilidad.',
        );
      }
      const birth = new Date(bdate);
      const cutoff = new Date();
      cutoff.setFullYear(cutoff.getFullYear() - 18);
      if (birth > cutoff) {
        throw new BadRequestException(
          'Debés tener al menos 18 años para activar la visibilidad.',
        );
      }
    }

    // ── Build patch ───────────────────────────────────────────────────────────
    const patch: Record<string, any> = {};
    if (payload.birthdate !== undefined) patch.birthdate = payload.birthdate || null;
    if (payload.is_visible !== undefined) patch.is_visible = payload.is_visible;

    const urlFields = ['instagram', 'web', 'linkedin', 'behance'] as const;
    for (const f of urlFields) {
      const validated = this.validateUrl(f, payload[f]);
      if (validated !== undefined) patch[f] = validated;
    }

    const updated = await this.userRepository.updateProfile(userId, patch as any);
    return User.sanitize(updated);
  }

  async clearDeviceToken(userId: number): Promise<void> {
    await this.userRepository.updateProfile(userId, { device_token: null } as any);
  }

  async getCompanionsSummary(callerId: number): Promise<{
    total_count: number;
    subjects: { subject_id: number; name: string; count: number }[];
  }> {
    const rows = await this.userSubjectRepository.getCompanionsSummary(callerId);
    const total_count = rows.length > 0 ? rows[0].total_count : 0;
    const subjects = rows.map(({ subject_id, name, count }) => ({ subject_id, name, count }));
    return { total_count, subjects };
  }

  async blockUser(blockerId: number, blockedId: number): Promise<{ message: string }> {
    if (blockerId === blockedId) {
      throw new BadRequestException('No podés bloquearte a vos mismo.');
    }
    await this.userBlockRepository.block(blockerId, blockedId);
    return { message: 'Usuario bloqueado.' };
  }

  async unblockUser(blockerId: number, blockedId: number): Promise<{ message: string }> {
    await this.userBlockRepository.unblock(blockerId, blockedId);
    return { message: 'Usuario desbloqueado.' };
  }

  async getBlockedUsers(userId: number): Promise<{ blocked_id: number; created_at: Date }[]> {
    return this.userBlockRepository.getBlocksCreatedBy(userId);
  }

  async getCompanions(callerId: number, subjectId: number): Promise<{
    subject_year: number | null;
    companions: {
      id: number;
      name: string;
      lastname_initial: string | null;
      image: string | null;
      instagram: string | null;
      web: string | null;
      linkedin: string | null;
      behance: string | null;
    }[];
  }> {
    const enrolled = await this.userSubjectRepository.isEnrolledInProgress(callerId, subjectId);
    if (!enrolled) {
      throw new ForbiddenException('No cursás esta materia.');
    }

    const rows = await this.userSubjectRepository.getCompanions(subjectId, callerId);
    const subject_year = rows.length > 0 ? (rows[0].subject_year ?? null) : null;

    const companions = await Promise.all(
      rows.map(async (r: any) => ({
        id: Number(r.id),
        name: r.name ?? null,
        lastname_initial: r.lastname_initial ?? null,
        image: r.image_name ? await FirestorageService.getFileUrl(r.image_name) : null,
        instagram: r.instagram ?? null,
        web: r.web ?? null,
        linkedin: r.linkedin ?? null,
        behance: r.behance ?? null,
      })),
    );

    return { subject_year, companions };
  }

}
