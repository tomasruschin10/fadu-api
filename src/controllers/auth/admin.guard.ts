import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRole } from 'src/models/userRole.entity';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    @InjectRepository(UserRole)
    private readonly userRoleRepo: Repository<UserRole>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (!user?.userId) throw new ForbiddenException('Not authenticated');

    const role = await this.userRoleRepo.findOne({ where: { user_id: user.userId, role_id: 1 } });
    if (!role) throw new ForbiddenException('Admin access required');

    return true;
  }
}
