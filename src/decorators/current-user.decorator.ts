import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@/models/user.entity';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): User => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // Si la Strategy retorna { userId, username }, adaptamos a User
    if (user && typeof user === 'object' && 'userId' in user) {
      return {
        id: user.userId,
        username: user.username,
        ...user,
      } as User;
    }

    // Si ya es un User completo, lo retornamos tal cual
    return user as User;
  },
);