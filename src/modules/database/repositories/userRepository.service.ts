import {
  Injectable,
  Inject,
  HttpStatus,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { Brackets, EntityManager, Repository } from "typeorm";
import { User } from "../../../models/user.entity";
import * as bcrypt from "bcrypt";
import { RewardsRequestStatus } from "src/controllers/rewards-requests/enum/status.enum";
import { UsersPoints } from "src/controllers/user/enums/UsersPoints.enum";
import { UserAction } from "src/models/user-action.entity";
import * as moment from "moment-timezone";
import { PaginationResponseDto } from "src/modules/shared/dto/response-pagination.dto";
import { UserWithcounters } from "src/controllers/user/interfaces/user.interfaces";
import { parseDate } from "src/utils/helpers";

// Minimal shape used for authentication flows to avoid returning full entity
export interface IUserLogin {
  id: number;
  username: string;
  name: string | null;
  lastname: string | null;
  email: string;
  password: string;
  phone: string | null;
  active: boolean;
  isConfirm: boolean;
  userRole?: { role_id: number; role?: { id?: number; name?: string } }[];
  image_id?: number | null;
  faculty_id?: number | null;
  career_id?: number | null;
  career?: { id: number; name?: string; faculty_id?: number | null } | null;
  is_visible?: boolean;
  birthdate?: string | null;
}

@Injectable()
export class UserRepository {
  constructor(
    @Inject("USER_REPOSITORY")
    private usersRepository: Repository<User>,
    @Inject("ACTIONS_USER_REPOSITORY")
    private readonly userActionRepository: Repository<UserAction>,
  ) {}

  async findForLogin(uoe: string): Promise<IUserLogin | null> {
    const param = (uoe || "").trim();

    const user = await this.usersRepository.findOne({
      where: [{ username: param }, { email: param }],
      relations: ["userRole", "userRole.role", "image", "career"],
      order: { id: "DESC" },
    });

    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      name: user.name ?? null,
      lastname: user.lastname ?? null,
      email: user.email,
      phone: user.phone ?? null,
      password: user.password,
      active: !!user.active,
      isConfirm: !!user.isConfirm,
      userRole: user.userRole
        ? user.userRole.map((ur) => ({
            role_id: ur.role_id,
            role: ur.role ? { id: ur.role.id, name: ur.role.name } : undefined,
          }))
        : undefined,
      image_id: (user as any).image_id ?? null,
      faculty_id: (user as any).faculty_id ?? null,
      career_id: user.career?.id ?? (user as any).career_id ?? null,
      career: user.career
        ? { id: user.career.id, name: user.career.name, faculty_id: (user.career as any).faculty_id ?? null }
        : null,
      is_visible: user.is_visible ?? false,
      birthdate: user.birthdate ?? null,
    };
  }
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async createRaw(data: Partial<User>): Promise<User> {
    const entity = this.usersRepository.create(data);
    return this.usersRepository.save(entity);
  }

  async updatePasswordById(id: number, hashedPassword: string): Promise<void> {
    await this.usersRepository.update(id, { password: hashedPassword } as any);
  }

  async updateLastLogin(userId: number): Promise<void> {
    await this.usersRepository.update(userId, { last_login: new Date() } as any);
  }


  async findUsername(uoe: string): Promise<User> {
    const param = (uoe || "").trim();

    return this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .leftJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.image", "ui")
      .where("u.username = :param OR u.email = :param", { param })
      .orderBy("u.id", "DESC")
      .getOne();
  }

  async findUserByGoogleEmail(
    email: string,
    google_user: boolean,
  ): Promise<User> {
    const queryBuilder = this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .innerJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.image", "ui")
      .where("u.email = :email", { email });

    if (google_user) {
      queryBuilder.andWhere("u.google_user = :google_user", {
        google_user: true,
      });
    }

    return queryBuilder.orderBy("u.id", "DESC").getOne();
  }

  async findUserByAppleEmail(
    email: string,
    apple_user: boolean,
  ): Promise<User> {
    const queryBuilder = this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .innerJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.image", "ui")
      .where("u.email = :email", { email });

    if (apple_user) {
      queryBuilder.andWhere("u.apple_user = :apple_user", {
        apple_user: true,
      });
    }

    return queryBuilder.orderBy("u.id", "DESC").getOne();
  }

  async saveUser(user: User): Promise<User> {
    return this.usersRepository.save(user);
  }

  runInTransaction<T>(work: (manager: EntityManager) => Promise<T>): Promise<T> {
    return this.usersRepository.manager.transaction(work);
  }

  async registerWithManager(request: any, manager: EntityManager): Promise<User> {
    const hash = await bcrypt.hash(request.password, 12);
    const user = manager.create(User, {
      username: request.username,
      email: request.email,
      password: hash,
      name: request.name ? request.name : null,
      lastname: request.lastname ? request.lastname : null,
      phone: request.phone ? request.phone : null,
      instagram: request.instagram ? request.instagram : null,
      web: request.web ? request.web : null,
      active: request.active,
      uid: request.uid ? request.uid : null,
      career_id: request.career_id ? request.career_id : null,
      faculty_id: request.faculty_id ?? null,
      image_id: request.image_id,
      google_user: request.google_user ? request.google_user : false,
      apple_user: request.apple_user ? request.apple_user : false,
      device_token: request.device_token ? request.device_token : null,
      isConfirm: request.isConfirm ? request.isConfirm : false,
      emailConfirmationCode: request.emailConfirmationCode
        ? request.emailConfirmationCode
        : null,
      terms_accepted_at: request.terms_accepted_at ?? null,
      marketing_consent: request.marketing_consent ?? false,
      marketing_consent_at: request.marketing_consent_at ?? null,
    });
    await manager.save(user);
    return user;
  }

  async register(request) {
    const hash = await bcrypt.hash(request.password, 12);
    const user = this.usersRepository.create({
      username: request.username,
      email: request.email,
      password: hash,
      name: request.name ? request.name : null,
      lastname: request.lastname ? request.lastname : null,
      phone: request.phone ? request.phone : null,
      instagram: request.instagram ? request.instagram : null,
      web: request.web ? request.web : null,
      active: request.active,
      uid: request.uid ? request.uid : null,
      career_id: request.career_id ? request.career_id : null,
      image_id: request.image_id,
      google_user: request.google_user ? request.google_user : false,
      apple_user: request.apple_user ? request.apple_user : false,
      device_token: request.device_token ? request.device_token : null,
      isConfirm: request.isConfirm ? request.isConfirm : false,
      emailConfirmationCode: request.emailConfirmationCode
        ? request.emailConfirmationCode
        : null,
      terms_accepted_at: request.terms_accepted_at ?? null,
      marketing_consent: request.marketing_consent ?? false,
      marketing_consent_at: request.marketing_consent_at ?? null,
    });

    await this.usersRepository.save(user);
    return user;
  }

  async getAll(
    id: number,
    page: string,
    per_page: string,
    search: string,
    faculty_id: number | null,
    startDate?: string,
    endDate?: string,
  ): Promise<{ users: User[]; total: number }> {
    const offset = (parseInt(page) - 1) * parseInt(per_page);
    const queryBuilder = this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .innerJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.faculty", "uf")
      .leftJoinAndSelect("u.image", "ui")
      .where(id ? `ur.role_id = :roleId` : "1=1", id ? { roleId: id } : {})
      .andWhere(
        new Brackets((qb) => {
          qb.where("u.name LIKE :search", { search: `%${search}%` })
            .orWhere("u.lastname LIKE :search", { search: `%${search}%` })
            .orWhere("u.email LIKE :search", { search: `%${search}%` })
            .orWhere("u.username LIKE :search", { search: `%${search}%` });
        }),
      );

    // Filtrar por faculty_id si está presente
    if (faculty_id !== null && faculty_id !== undefined) {
      queryBuilder.andWhere("u.faculty_id = :faculty_id", { faculty_id });
    }

    // A&ntilde;adir filtro por fecha de creaci&oacute;n si se proporcionan ambas fechas
    if (startDate && endDate) {
      const parsedStartDate = parseDate(startDate);
      const parsedEndDate = parseDate(endDate);
      parsedEndDate.setHours(23, 59, 59, 999);
      queryBuilder.andWhere("u.created_at BETWEEN :startDate AND :endDate", {
        startDate: parsedStartDate,
        endDate: parsedEndDate,
      });
    }

    const [users, total] = await queryBuilder
      .orderBy("u.id", "DESC")
      .skip(offset)
      .take(parseInt(per_page))
      .getManyAndCount();

    return { users, total };
  }

  async getAllForExport(
    id: number,
    search: string,
    faculty_id: number | null,
    startDate?: string,
    endDate?: string,
  ): Promise<{ users: User[]; total: number }> {
    const queryBuilder = this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .innerJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.faculty", "uf")
      .leftJoinAndSelect("u.image", "ui")
      .where(id ? `ur.role_id = :roleId` : "1=1", id ? { roleId: id } : {})
      .andWhere(
        new Brackets((qb) => {
          qb.where("u.name LIKE :search", { search: `%${search}%` })
            .orWhere("u.lastname LIKE :search", { search: `%${search}%` })
            .orWhere("u.email LIKE :search", { search: `%${search}%` })
            .orWhere("u.username LIKE :search", { search: `%${search}%` });
        }),
      );

    // Filtrar por faculty_id si está presente
    if (faculty_id !== null && faculty_id !== undefined) {
      queryBuilder.andWhere("u.faculty_id = :faculty_id", { faculty_id });
    }

    if (startDate && endDate) {
      const parsedStartDate = parseDate(startDate);
      const parsedEndDate = parseDate(endDate);
      parsedEndDate.setHours(23, 59, 59, 999);
      queryBuilder.andWhere("u.created_at BETWEEN :startDate AND :endDate", {
        startDate: parsedStartDate,
        endDate: parsedEndDate,
      });
    }

    const [users, total] = await queryBuilder
      .orderBy("u.id", "DESC")
      .getManyAndCount();

    return { users, total };
  }

  async findById(id): Promise<User | string | any> {
    const user = await this.usersRepository
      .createQueryBuilder("u")
      .leftJoinAndSelect("u.userRole", "ur")
      .innerJoinAndSelect("ur.role", "r")
      .leftJoinAndSelect("u.career", "uc")
      .leftJoinAndSelect("u.image", "ui")
      .where(isNaN(id) ? `u.uid = :id` : `u.id = :id`, { id })
      .getOne();

    if (!user) {
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    }
    return User.sanitize(user);
  }

  async update(id, request): Promise<any> {
    let user = await this.usersRepository
      .createQueryBuilder("u")
      .where(isNaN(id) ? `u.uid = :id` : `u.id = :id`, { id })
      .getOne();
    if (!user)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);

    if (request.email) {
      let userEmail = await this.findUsername(request.email);
      if (userEmail && userEmail.id != id)
        throw new BadRequestException(["email is already in use"]);
    }

    if (request.password) {
      const validatePass = await bcrypt.compare(
        request.password,
        user.password,
      );
      if (!validatePass) {
        throw new BadRequestException(["incorrect current password"]);
      }

      const hash = await bcrypt.hash(request.newpassword, 12);
      request.newpassword
        ? (user.password = hash)
        : (user.password = user.password);
      delete request.password;
    }

    user = await this.updateObject(user, request);

    await this.usersRepository.save(user);

    return User.sanitize(user);
  }

  async updateObject(object, request) {
    Object.keys(object).map((key) => {
      if (request[key] || request[key] == 0) {
        if (request[key] != "") {
          object[key] = request[key];
        }
      }
    });

    return object;
  }

  async delete(id): Promise<any> {
    const user = await this.usersRepository
      .createQueryBuilder("u")
      .where(isNaN(id) ? `u.uid = :id` : `u.id = :id`, { id })
      .getOne();
    if (!user)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    await this.usersRepository.delete(user.id);

    return user;
  }

  async validateRecoveryToken(token) {
    let user = await this.usersRepository
      .createQueryBuilder("u")
      .where("u.remember_token = :token", { token })
      .getOne();

    if (!user)
      throw new HttpException(
        "error! wrong token or expired",
        HttpStatus.NOT_FOUND,
      );

    return user;
  }

  async updatePassToken(id, password, token): Promise<User | any> {
    let user = await this.usersRepository
      .createQueryBuilder("u")
      .where("u.id = :id", { id })
      .getOne();

    if (!user)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);

    if (!token || user.remember_token !== token)
      throw new HttpException("invalid or expired recovery token", HttpStatus.UNAUTHORIZED);

    let hash = await bcrypt.hash(password, 12);
    user.password = hash;
    user.remember_token = null;
    await this.usersRepository.save(user);
    return "success";
  }

  async getUsersTokens(): Promise<User[]> {
    return await this.usersRepository
      .createQueryBuilder("user")
      .where("user.device_token IS NOT NULL")
      .getMany();
  }

  async getOpinionPoints(userId: number): Promise<number> {
    const cutoffDate = moment("2025-05-01").toDate();
    const user = await this.usersRepository
      .createQueryBuilder("user")
      .leftJoinAndSelect(
        "user.opinions",
        "opinion",
        "opinion.created_at < :cutoffDate",
        { cutoffDate },
      )
      .leftJoinAndSelect(
        "user.rewardRequests",
        "rewardRequest",
        "rewardRequest.status <> :status",
        { status: RewardsRequestStatus.REJECTED },
      )
      .leftJoinAndSelect(
        "user.referralHistory",
        "referralHistory",
        "referralHistory.created_at < :cutoffDate",
        { cutoffDate },
      )
      .where("user.id = :id", { id: userId })
      .getOne();

    if (!user)
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);

    const opinoinCount = user ? user.opinionCount : 0;
    const rewardRequestsCount = user ? user.rewardRequestsCount : 0;

    const opinionsToPoints = opinoinCount * UsersPoints.DEFAULT;
    const pointsToBeDeducted = rewardRequestsCount * UsersPoints.DEFAULT;

    const pointsFromReferrals = user.referralHistory
      ? user.referralHistory.length * UsersPoints.DEFAULT
      : 0;

    const actionsByUser = await this.userActionRepository.find({
      where: { user_id: userId },
    });
    const pointsFromActions = actionsByUser.reduce(
      (acc, curr) => acc + curr.points_earned,
      0,
    );

    const total =
      pointsFromReferrals +
      opinionsToPoints +
      pointsFromActions -
      pointsToBeDeducted;

    return total;
  }

  async getProfileStats(userId: number): Promise<{
    approved_count: number;
    groups_count: number;
    resources_count: number;
    opinions_count: number;
    active_weeks: number;
  }> {
    const [approvedRows, groupRows, resourceRows, opinionRows, weekRows]: any[][] = await Promise.all([
      this.usersRepository.manager.query(
        `SELECT COUNT(DISTINCT subject_id) AS cnt FROM user_subjects WHERE user_id = ? AND score > 0`,
        [userId],
      ),
      this.usersRepository.manager.query(
        `SELECT COUNT(*) AS cnt FROM study_group_members WHERE user_id = ?`,
        [userId],
      ),
      this.usersRepository.manager.query(
        `SELECT COUNT(*) AS cnt FROM resources WHERE user_id = ?`,
        [userId],
      ),
      this.usersRepository.manager.query(
        `SELECT COUNT(*) AS cnt FROM opinions WHERE student_id = ?`,
        [userId],
      ),
      this.usersRepository.manager.query(
        `SELECT COUNT(DISTINCT YEARWEEK(created_at, 1)) AS cnt
         FROM (
           SELECT created_at FROM opinions WHERE student_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 12 WEEK)
           UNION ALL
           SELECT created_at FROM resources WHERE user_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 12 WEEK)
         ) t`,
        [userId, userId],
      ),
    ]);

    return {
      approved_count: Number(approvedRows[0]?.cnt ?? 0),
      groups_count: Number(groupRows[0]?.cnt ?? 0),
      resources_count: Number(resourceRows[0]?.cnt ?? 0),
      opinions_count: Number(opinionRows[0]?.cnt ?? 0),
      active_weeks: Number(weekRows[0]?.cnt ?? 0),
    };
  }

  async getUsersRankedByPoints(
    page: number = 1,
    per_page: number = 10,
    orderBy:
      | "referralCount"
      | "opinionCount"
      | "rewardRequestsCount"
      | "actionPoints"
      | "totalPoints"
      | "weeklyPoints"
      | "monthlyPoints" = "totalPoints",
    order: "DESC" | "ASC" = "DESC",
    startDate?: string,
    endDate?: string,
  ): Promise<PaginationResponseDto<UserWithcounters[]>> {
    const offset = (page - 1) * per_page;

    let dateFilterClause = "";
    let dateFilterParams = [];

    if (startDate && endDate) {
      dateFilterClause = "AND u.created_at BETWEEN ? AND ?";
      dateFilterParams = [
        parseDate(startDate),
        parseDate(endDate).setHours(23, 59, 59, 999),
      ];
    }

    const query = `
      SELECT 
        u.*,
        (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) as opinionCount,
        (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id) as rewardRequestsCount,
        (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) as referralCount,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0) as actionPoints,
        COALESCE(
          (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) * ?
          +
          (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) * ?
          +
          COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0)
          -
          (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id AND rr.status != ?) * ?,
          0
        ) as totalPoints,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as weeklyPoints,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as monthlyPoints
      FROM 
        users u
      WHERE 1=1 ${dateFilterClause}
      ORDER BY 
        ${orderBy} ${order}
      LIMIT ? OFFSET ?
    `;

    const countQuery = `SELECT COUNT(*) as total FROM users ${dateFilterClause ? `WHERE ${dateFilterClause}` : ""}`;

    try {
      const cutoffDate = moment("2025-05-01").toDate();
      const defaultPoints = UsersPoints.DEFAULT;
      const rejectedStatus = RewardsRequestStatus.REJECTED;

      const now = moment().tz("America/Argentina/Buenos_Aires");
      const startOfWeek = now.clone().startOf("week").toDate();
      const endOfWeek = now.clone().endOf("week").toDate();
      const startOfMonth = now.clone().startOf("month").toDate();
      const endOfMonth = now.clone().endOf("month").toDate();

      const queryParams = [
        cutoffDate,
        cutoffDate,
        cutoffDate,
        defaultPoints,
        cutoffDate,
        defaultPoints,
        rejectedStatus,
        defaultPoints,
        startOfWeek,
        endOfWeek,
        startOfMonth,
        endOfMonth,
        ...dateFilterParams,
        per_page,
        offset,
      ];

      const [users, totalCount] = await Promise.all([
        this.usersRepository.query(query, queryParams) as Promise<
          UserWithcounters[]
        >,
        this.usersRepository.query(countQuery, dateFilterParams),
      ]);

      const total = parseInt(totalCount[0].total);
      const last_page = Math.ceil(total / per_page);

      return {
        data: users.map((user) => {
          return {
            ...user,
            opinionCount: Number(user.opinionCount),
            rewardRequestsCount: Number(user.rewardRequestsCount),
            referralCount: Number(user.referralCount),
            totalPoints: Number(user.totalPoints),
            actionPoints: Number(user.actionPoints),
            weeklyPoints: Number(user.weeklyPoints),
            monthlyPoints: Number(user.monthlyPoints),
          };
        }),
        meta: {
          per_page,
          total_elements: total,
          total_pages: last_page,
          current_page: page,
          next_page: page < last_page ? page + 1 : null,
          previous_page: page > 1 ? page - 1 : null,
        },
      };
    } catch (error) {
      console.error("Error in getUsersRankedByPoints:", error);
      throw new HttpException(
        "Error al obtener el ranking de usuarios",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getUsersRankedByPointsForExport(
    order: "DESC" | "ASC" = "DESC",
    orderBy:
      | "referralCount"
      | "opinionCount"
      | "rewardRequestsCount"
      | "actionPoints"
      | "totalPoints"
      | "weeklyPoints"
      | "monthlyPoints" = "totalPoints",
    startDate?: string,
    endDate?: string,
  ): Promise<UserWithcounters[]> {
    let dateFilterClause = "";
    let dateFilterParams = [];

    if (startDate && endDate) {
      dateFilterClause = "AND u.created_at BETWEEN ? AND ?";
      dateFilterParams = [
        parseDate(startDate),
        parseDate(endDate).setHours(23, 59, 59, 999),
      ];
    }

    const query = `
      SELECT 
        u.*,
        (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) as opinionCount,
        (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id) as rewardRequestsCount,
        (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) as referralCount,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0) as actionPoints,
        COALESCE(
          (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) * ?
          +
          (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) * ?
          +
          COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0)
          -
          (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id AND rr.status != ?) * ?,
          0
        ) as totalPoints,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as weeklyPoints,
        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as monthlyPoints
      FROM 
        users u
      WHERE 1=1 ${dateFilterClause}
      ORDER BY 
        ${orderBy} ${order}
    `;

    const countQuery = `SELECT COUNT(*) as total FROM users ${dateFilterClause ? `WHERE ${dateFilterClause}` : ""}`;

    try {
      const cutoffDate = moment("2025-05-01").toDate();
      const defaultPoints = UsersPoints.DEFAULT;
      const rejectedStatus = RewardsRequestStatus.REJECTED;

      const now = moment().tz("America/Argentina/Buenos_Aires");
      const startOfWeek = now.clone().startOf("week").toDate();
      const endOfWeek = now.clone().endOf("week").toDate();
      const startOfMonth = now.clone().startOf("month").toDate();
      const endOfMonth = now.clone().endOf("month").toDate();

      const queryParams = [
        cutoffDate,
        cutoffDate,
        cutoffDate,
        defaultPoints,
        cutoffDate,
        defaultPoints,
        rejectedStatus,
        defaultPoints,
        startOfWeek,
        endOfWeek,
        startOfMonth,
        endOfMonth,
        ...dateFilterParams,
      ];

      const [users, totalCount] = await Promise.all([
        this.usersRepository.query(query, queryParams) as Promise<
          UserWithcounters[]
        >,
        this.usersRepository.query(countQuery, dateFilterParams),
      ]);

      const total = parseInt(totalCount[0].total);

      return users;
    } catch (error) {
      console.error("Error in getUsersRankedByPoints:", error);
      throw new HttpException(
        "Error al obtener el ranking de usuarios",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getReferralToken(user_id: number): Promise<string> {
    const user = await this.usersRepository
      .createQueryBuilder("user")
      .where("user.id = :id", { id: user_id })
      .getOne();

    if (!user) throw new HttpException("User not found", HttpStatus.NOT_FOUND);

    let token = user.referral_token;
    if (!token) {
      token = await this.giveUserReferralToken(user_id);
    }

    return token;
  }

  private generateRandomToken(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async giveUserReferralToken(user_id: number): Promise<string> {
    let token: string;
    let tokenAlreadyInUse: User | undefined | null;

    do {
      token = this.generateRandomToken();

      tokenAlreadyInUse = await this.usersRepository
        .createQueryBuilder("user")
        .where("user.referral_token = :token", { token: token })
        .getOne();
    } while (tokenAlreadyInUse);

    await this.usersRepository.update(user_id, { referral_token: token });
    return token;
  }

  async getUserByToken(token: string): Promise<User | undefined> {
    const user = await this.usersRepository
      .createQueryBuilder("user")
      .where("user.referral_token = :token", { token })
      .getOne();

    return user;
  }

  async search(
    page: string,
    per_page: string,
    search: string,
  ): Promise<User[]> {
    const offset = (parseInt(page) - 1) * parseInt(per_page);

    const users = await this.usersRepository
      .createQueryBuilder("u")
      .where("u.name LIKE :search", { search: `%${search}%` })
      .orWhere("u.lastname LIKE :search", { search: `%${search}%` })
      .orWhere("u.email LIKE :search", { search: `%${search}%` })
      .orWhere("u.username LIKE :search", { search: `%${search}%` })
      .skip(offset)
      .take(parseInt(per_page))
      .getMany();

    return users;
  }

  async updateProfile(userId: number, data: Partial<User>): Promise<User> {
    await this.usersRepository.update(userId, data as any);
    return this.usersRepository.findOne({
      where: { id: userId },
      relations: ["userRole", "userRole.role", "image", "career"],
    });
  }

  getRepository(): Repository<User> {
    return this.usersRepository;
  }
}
