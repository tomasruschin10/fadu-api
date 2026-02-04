import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UserAction } from 'src/models/user-action.entity';
import { PayloadUserAction } from 'src/controllers/userAction/interfaces/userAction.interface';
import { plainToClass } from 'class-transformer';
import { UserActionRepository } from 'src/modules/database/repositories/userActionRepository.service';
import { UserActionResponseDto } from './dto/userAction.dto';
import { ActionTypeEnum } from '../actionType/ActionType.enum';
import * as moment from 'moment-timezone';
import { ActionTypeRepository } from 'src/modules/database/repositories/actionTypeRepository.service';
import { ActionType } from 'src/models/action-type.entity';
import { WinstonLogger } from '@payk/nestjs-winston';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { ActionRepository } from 'src/modules/database/repositories/actionRepository.service';
import { UserSubjectRepository } from 'src/modules/database/repositories/userSubjectRepository.service';
import { SubjectRepository } from 'src/modules/database/repositories/subjectRepository.service';
import { SubjectCategoryRepository } from 'src/modules/database/repositories/subjectCategoryRepository.service';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@Injectable()
export class UserActionService {
  private readonly logger = new WinstonLogger(UserActionService.name);
  constructor(
    private userActionRepository: UserActionRepository,
    private userRepository: UserRepository,
    private actionRepository: ActionRepository,
    private actionTypeRepository: ActionTypeRepository,
    private readonly subjectRepository: SubjectRepository,
    private subjectCategoryRepository: SubjectCategoryRepository,
    private userSubjectRepository: UserSubjectRepository,
  ) {}

    private logError(method: string, message: string, error?: any, context?: any) {
      const timestamp = new Date().toISOString();
      const errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
      const contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';
  
      const logMessage = `
  [ERROR] ${timestamp} - ${UserActionService.name}.${method}
  Message: ${message}
  Error: ${errorMessage}
  Context: ${contextInfo}
  ----------------------------------------`;
  
      this.logger.error(logMessage);
  }

  private logInfo(method: string, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';
  
    const logMessage = `
  [INFO] ${timestamp} - ${this.constructor.name}.${method}
  Message: ${message}
  Data: ${dataInfo}
  ----------------------------------------`;
  
    this.logger.info(logMessage);
  }

  async create(createUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.create(createUserActionDto);
    return this.toResponseDto(userAction);
  }

  async findAll(page: number, limit: number, faculty_id: number | null, startDate?: string, endDate?: string): Promise<PaginationResponseDto<UserActionResponseDto[]>> {
    const { actions, total } = await this.userActionRepository.findAll(page, limit, faculty_id, startDate, endDate);
    const responseDtos = actions.map(action => this.toResponseDto(action));
    return {
      data: responseDtos,
      meta: {
        total_elements: total,
        current_page: page,
        per_page: limit,
        total_pages: Math.ceil(total / limit),
        next_page: +page < Math.ceil(total / limit)? +page + 1 : null,
        previous_page: +page > 1 ? +page - 1 : null,
      } 
    };
  }

  async findForExport(faculty_id: number | null, startDate?: string, endDate?: string): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findAllForExport(faculty_id, startDate, endDate);
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async findOne(id: number): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.findOne(id);
    return this.toResponseDto(userAction);
  }

  async update(id: number, updateUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.update(id, updateUserActionDto);
    return this.toResponseDto(userAction);
  }

  async remove(id: number): Promise<void> {
    await this.userActionRepository.remove(id);
  }

  async findByUserId(userId: number): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findByUserId(userId);
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async findByActionId(actionId: number): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findByActionId(actionId);
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async getTotalPointsForUser(userId: number): Promise<number> {
    return await this.userActionRepository.getTotalPointsForUser(userId);
  }

  private async addActionToUser(type: keyof typeof ActionTypeEnum, userId: number): Promise<UserActionResponseDto | null> {
    let user;
    try {
      user = await this.userRepository.findById(userId);
    } catch (err) {
      this.logError(
        'addActionToUser',
        `User not found or error fetching user for action ${type}`,
        err,
        { userId, actionType: type }
      );
      return null;
    }

    const action = await this.actionRepository.findByActionTypeName(type);
    if (!action) {
      this.logError(
        'addActionToUser',
        `Action not found for type: ${type}`,
        null,
        { userId, actionType: type }
      );
      return null;
    }

    try {
      const newAction = await this.create({
        user_id: userId,
        action_id: action.id,
        points_earned: action?.type?.points || 0,
      });
      return newAction;
    } catch (error) {
      this.logError(
        'addActionToUser',
        `Error creating action for user`,
        error,
        { userId, actionType: type }
      );
      return null;
    }
  }

  async checkAndCreateAction(type: keyof typeof ActionTypeEnum, userId: number, subject_id?:number): Promise<{ created: boolean, message?: string, action?: UserActionResponseDto | null }> {
    const canPerformAction = await this.checkAction(type, userId, subject_id);
    
    if (canPerformAction) {
      const newAction = await this.addActionToUser(type, userId);
      return { created: true, action: newAction };
    }

    return { created: false, message: `Action ${type} cannot be performed at this time` };
  }

  async deleteActionsByUserId(userId: number): Promise<void> {
    await this.userActionRepository.deleteActionsForUser(userId);
    return;
  }

  private async checkAction(type: keyof typeof ActionTypeEnum, userId: number, subject_id?:number): Promise<boolean> {
    switch (type) {
      case "LOGIN":
          return await this.checkLogin(userId);
        case "LOGIN_STREAK_5_DAYS":
          return await this.checkStreak(userId);
        case "ACHIEVE_10_OPINIONS":
          return await this.checkOpinionStreak(userId);
        case "ADD_SUBJECT_NOTE":
          return await this.checkSubjectNote(userId, subject_id);
        default:
          return true;
      }
    }
  
  private async checkLogin(userId: number): Promise<boolean> {
    const actionTypeLogin = await this.getActionType("LOGIN");
    if (!actionTypeLogin || actionTypeLogin.is_active === false) {
      return false;
    }
    const userActions = await this.userActionRepository.findByUserId(userId, actionTypeLogin.id, "DESC", 5);
    const today = moment().startOf('day');

    const alreadyLoggedInToday = userActions.length > 0 && moment(userActions[0].created_at as moment.MomentInput).isSame(today, 'day')

    // Check if the last login was today
    if (alreadyLoggedInToday) {
      return false;
    }

    return true;
  }

  private async checkStreak(userId: number): Promise<boolean> {
    const actionTypeLoginStreak = await this.getActionType("LOGIN_STREAK_5_DAYS");
    if (!actionTypeLoginStreak || actionTypeLoginStreak.is_active === false) {
      return false;
    }
    const actionTypeLogin = await this.getActionType("LOGIN");
    const loginActions = await this.userActionRepository.findByUserId(userId, actionTypeLogin.id, "DESC", 5);
    const streakActions = await this.userActionRepository.findByUserId(userId, actionTypeLoginStreak.id, "DESC", 1);

    if (streakActions.length > 0 && moment(streakActions[0].created_at as moment.MomentInput).isSame(moment().startOf('day'), 'day')) {
      return false;
    }

    let actionsSinceLastStreak = []

    if (streakActions.length > 0) {
      const lastStreakDate = moment(streakActions[0].created_at as moment.MomentInput).startOf('day');
      actionsSinceLastStreak = loginActions.filter(action => moment(action.created_at as moment.MomentInput).isAfter(lastStreakDate, 'day'));
    }

    const consecutiveDays = this.countConsecutiveDays(actionsSinceLastStreak.length > 0 ? actionsSinceLastStreak : loginActions);
    return consecutiveDays >= 5;
  }

  private async checkOpinionStreak(userId: number): Promise<boolean> {
    const actionTypeOpinionStreak = await this.getActionType("ACHIEVE_10_OPINIONS");
    if (!actionTypeOpinionStreak || actionTypeOpinionStreak.is_active === false) {
      return false;
    }
    const streakActions = await this.userActionRepository.findByUserId(userId, actionTypeOpinionStreak.id, "DESC", 1);
    if (streakActions.length > 0) {
      return false;
    }
    const actionTypeOpinion = await this.getActionType("ADD_OPINION");
    const opinionActions = await this.userActionRepository.findByUserId(userId, actionTypeOpinion.id, "DESC", 10);
    return opinionActions.length >= 10;
  }

  async checkIfYearIsCompleteAndCreateAction(userId: number, subject_id: number): Promise<boolean> {
    try {
      const subject = await this.subjectRepository.getById(subject_id);
      const category = await this.subjectCategoryRepository.getById(subject.category_id);
      const subjectsInYear = await this.subjectRepository.getManyByCategory(category.id);
      const isYearComplete = await this.userSubjectRepository.checkIfExistsAllRegisters(
        userId, 
        subjectsInYear.map(subject => subject.id)
      );

      if (!isYearComplete) {
        this.logInfo(
          `checkIfYearIsCompleteAndCreateAction`,
          `Year not complete for user ${userId}, subject ${subject_id}`);
        return false;
      }

      if (category.year === 0 || category.year > 5) {
        this.logInfo(
          'checkIfYearIsCompleteAndCreateAction',
          `Year ${category.year} is invalid for action creation`
        );
        return false;
      }

      const actionType = `COMPLETE_ACADEMIC_YEAR_${category.year}` as keyof typeof ActionTypeEnum;
      const result = await this.checkAndCreateAction(actionType, userId, subject_id);

      if (result.created) {
        this.logInfo(
          'checkIfYearIsCompleteAndCreateAction',
          `Created action ${actionType} for user ${userId}`
        );
        return true;
      } else {
        this.logger.warn(`Failed to create action ${actionType} for user ${userId}: ${result.message}`);
        return false;
      }
    } catch (error) {
      this.logError(
        'checkIfYearIsCompleteAndCreateAction',
        `Error checking year completion`,
        error,
        { userId, subject_id }
      );
      return false;
    }
  }

  private async checkSubjectNote(userId: number, subjectId: number): Promise<boolean> {
    const alreadyExist = this.userSubjectRepository.checkIfExistsAllRegisters(userId, [+subjectId]);
    return !alreadyExist;
  }

  private async getActionType(type: keyof typeof ActionTypeEnum): Promise<ActionType> {
    return this.actionTypeRepository.findByName(type);
  }

  private countConsecutiveDays(actions: UserAction[]): number {
    if (actions.length === 0) return 0;

    let consecutiveDays = 1; // Start with 1 for the most recent login
    let lastDate = moment(actions[0].created_at as moment.MomentInput).startOf('day');

    for (let i = 1; i < actions.length; i++) {
      const actionDate = moment(actions[i].created_at as moment.MomentInput).startOf('day');
      if (lastDate.diff(actionDate, 'days') === 1) {
        consecutiveDays++;
        lastDate = actionDate;
      } else {
        break; // Break the streak if there's a gap
      }
    }

    return consecutiveDays;
  }

  private toResponseDto(userAction: UserAction): UserActionResponseDto {
    return plainToClass(UserActionResponseDto, userAction, { excludeExtraneousValues: true });
  }
}