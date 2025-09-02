import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserAction } from 'src/models/user-action.entity';
import { PayloadUserAction } from 'src/controllers/userAction/interfaces/userAction.interface';
import { ActionTypeEnum } from 'src/controllers/actionType/ActionType.enum';
import { Between } from 'typeorm';

@Injectable()
export class UserActionRepository {
  constructor(
    @Inject('ACTIONS_USER_REPOSITORY')
    private userActionRepository: Repository<UserAction>,
  ) {}

  async create(createUserActionDto: PayloadUserAction): Promise<UserAction> {
    const userAction = this.userActionRepository.create(createUserActionDto);
    return await this.userActionRepository.save(userAction);
  }

  async findAll(
    page: number, 
    limit: number,
    faculty_id: number | null,
    startDate?: string, 
    endDate?: string
  ): Promise<{ actions: UserAction[], total: number }> {
    // Usar QueryBuilder en lugar de opciones simples para tener más flexibilidad
    const queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
      .leftJoinAndSelect('userAction.user', 'user')
      .leftJoinAndSelect('userAction.action', 'action')
      .leftJoinAndSelect('action.type', 'type')
      .orderBy('userAction.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    // Aplicar filtro de fecha si se proporciona
    if (startDate && endDate) {
      const parseDate = (dateString: string) => {
        const [day, month, year] = dateString.split('-').map(Number);
        return new Date(year, month - 1, day);
      };

      const start = parseDate(startDate);
      const end = parseDate(endDate);
      end.setHours(23, 59, 59, 999); // Set to end of day

      queryBuilder.andWhere('userAction.created_at BETWEEN :start AND :end', {
        start,
        end
      });
    }

    // Aplicar filtro de facultad si se proporciona
    if (faculty_id) {
      queryBuilder.andWhere('user.faculty_id = :faculty_id', { faculty_id });
    }

    const [actions, total] = await queryBuilder.getManyAndCount();

    return { actions, total };
  }

  async findAllForExport(
    faculty_id: number | null,
    startDate?: string, 
    endDate?: string
  ): Promise<UserAction[]> {
    const queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
      .leftJoinAndSelect('userAction.user', 'user')
      .leftJoinAndSelect('userAction.action', 'action')
      .leftJoinAndSelect('action.type', 'type')
      .orderBy('userAction.id', 'DESC');

    // Aplicar filtro de fecha si se proporciona
    if (startDate && endDate) {
      const parseDate = (dateString: string) => {
        const [day, month, year] = dateString.split('-').map(Number);
        return new Date(year, month - 1, day);
      };

      const start = parseDate(startDate);
      const end = parseDate(endDate);
      end.setHours(23, 59, 59, 999); // Set to end of day

      queryBuilder.andWhere('userAction.created_at BETWEEN :start AND :end', {
        start,
        end
      });
    }

    // Aplicar filtro de facultad si se proporciona
    if (faculty_id) {
      queryBuilder.andWhere('user.faculty_id = :faculty_id', { faculty_id });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: number): Promise<UserAction> {
    const userAction = await this.userActionRepository.findOne({ 
      where: { id },
      relations: ['user', 'action']
    });
    if (!userAction) {
      throw new NotFoundException(`UserAction with ID "${id}" not found`);
    }
    return userAction;
  }

  async update(id: number, updateUserActionDto: PayloadUserAction): Promise<UserAction> {
    await this.userActionRepository.update(id, updateUserActionDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.userActionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`UserAction with ID "${id}" not found`);
    }
  }

  async findByUserId(
    userId: number, 
    action_type_id?: number, 
    order: 'ASC' | 'DESC' = 'DESC', 
    limit = 10
  ): Promise<UserAction[]> {
    const queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
      .leftJoinAndSelect('userAction.action', 'action')
      .where('userAction.user_id = :userId', { userId });

    if (action_type_id) {
      queryBuilder.andWhere('action.action_type_id = :action_type_id', { action_type_id: action_type_id });
    }

    return await queryBuilder
      .orderBy('userAction.created_at', order)
      .take(limit)
      .getMany();
  }

  async findByActionId(actionId: number): Promise<UserAction[]> {
    return await this.userActionRepository.find({
      where: { action_id: actionId },
      relations: ['user']
    });
  }

  async getTotalPointsForUser(userId: number): Promise<number> {
    const result = await this.userActionRepository
      .createQueryBuilder('userAction')
      .where('userAction.user_id = :userId', { userId })
      .select('SUM(userAction.points_earned)', 'totalPoints')
      .getRawOne();
    
    return result.totalPoints || 0;
  }

  async deleteActionsForUser(userId: number): Promise<void> {
    await this.userActionRepository.delete({ user_id: userId });
    return;
  }
}