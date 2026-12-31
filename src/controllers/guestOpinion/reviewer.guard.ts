import { ExecutionContext, Injectable } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';

/**
 * Cuentas que pueden revisar opiniones sin ser administradoras.
 * El permiso vale solo para esto: no abre nada más de la API.
 */
const REVIEWER_IDS = new Set<number>([15132]);

@Injectable()
export class ReviewerGuard extends AdminGuard {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const user = context.switchToHttp().getRequest().user;
    if (user?.userId && REVIEWER_IDS.has(Number(user.userId))) return true;
    return super.canActivate(context);
  }
}
