import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as config from 'config';
import * as jwt from 'jsonwebtoken';

/** Campos que nunca pueden salir en una respuesta de la API. */
const SECRET_FIELDS = new Set([
  'password',
  'remember_token',
  'device_token',
  'resetCode',
  'emailConfirmationCode',
  'emailConfirmationCodeGeneratedAt',
]);

/** Datos personales de un usuario que solo puede ver alguien con sesión. */
const PERSONAL_FIELDS = new Set([
  'email',
  'phone',
  'birthdate',
  'instagram',
  'linkedin',
  'behance',
  'web',
  'uid',
  'referral_token',
  'last_login',
]);

/** Un usuario, y no un partner u oferta que publica su email de contacto. */
function looksLikeUser(value: any): boolean {
  return 'username' in value && 'email' in value;
}

function isPlainOrEntity(value: any): boolean {
  if (value === null || typeof value !== 'object') return false;
  // Fechas, moment, buffers, streams y similares se devuelven tal cual.
  return typeof value.toJSON !== 'function' && typeof value.pipe !== 'function' && !Buffer.isBuffer(value);
}

/** Copia la respuesta sin los campos secretos. No modifica el objeto original. */
export function stripSecrets<T = any>(value: T, hidePersonal = false, parents: any[] = []): T {
  if (!isPlainOrEntity(value) || parents.includes(value)) return value;
  const path = [...parents, value];
  if (Array.isArray(value)) return value.map((item) => stripSecrets(item, hidePersonal, path)) as any;
  const copy: any = {};
  const hide = hidePersonal && looksLikeUser(value);
  for (const key of Object.keys(value)) {
    if (SECRET_FIELDS.has(key) || (hide && PERSONAL_FIELDS.has(key))) continue;
    copy[key] = stripSecrets((value as any)[key], hidePersonal, path);
  }
  return copy;
}

/** Hay sesión si pasó el guard o si el token enviado es válido. */
export function hasSession(req: any): boolean {
  if (req?.user) return true;
  const token = String(req?.headers?.authorization ?? '').replace(/^Bearer /, '');
  if (!token) return false;
  try {
    jwt.verify(token, config.get('keys.jwtKey'));
    return true;
  } catch {
    return false;
  }
}

@Injectable()
export class StripSecretsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    // En /auth el propio usuario está entrando: ahí sus datos son suyos.
    const isAuthRoute = /^\/?auth(\/|$)/.test(req?.path ?? '');
    const hidePersonal = !isAuthRoute && !hasSession(req);
    return next.handle().pipe(map((body) => stripSecrets(body, hidePersonal)));
  }
}

/**
 * Deja solo lo que se puede mostrar de quien escribió una opinión: nunca email,
 * teléfono, redes ni fecha de nacimiento. Si es anónima, tampoco nombre ni foto.
 *
 * keepIds: la app (con sesión) usa el id para reconocer las opiniones propias.
 * En los endpoints públicos una opinión anónima no lleva ningún id.
 */
export function publicOpinion(opinion: any, opts: { keepIds?: boolean; viewerId?: number | null } = {}): any {
  if (!opinion) return opinion;
  const isOwn = !!opts.viewerId && opinion.student_id === opts.viewerId;
  const hidden = !!Number(opinion.anonymous) && !isOwn;
  const showId = !hidden || !!opts.keepIds;
  const s = opinion.student;
  const result = { ...opinion };
  if ('student_id' in opinion) result.student_id = showId ? opinion.student_id : null;
  if (s) {
    result.student = {
      id: showId ? s.id : null,
      username: hidden ? 'Anónimo' : s.username,
      name: hidden ? 'Anónimo' : s.name,
      lastname: hidden ? '' : s.lastname,
      image: hidden ? null : s.image,
      career_id: s.career_id,
      faculty_id: s.faculty_id,
    };
  }
  return result;
}
