import { Injectable, BadRequestException } from '@nestjs/common';
import { NewsletterService } from 'src/controllers/newsletter/newsletter.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';

const CONFIRMED_HTML = (action: 'opt-in' | 'opt-out') => `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${action === 'opt-in' ? 'Suscripción activada' : 'Suscripción cancelada'} · Muy App</title>
<style>
  body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#FBF0EB}
  .card{background:#fff;border-radius:16px;padding:40px;max-width:400px;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,.08)}
  h1{color:#DA673A;font-size:24px;margin-bottom:8px}
  p{color:#555;line-height:1.6}
</style>
</head>
<body>
  <div class="card">
    <h1>${action === 'opt-in' ? '¡Suscripción activada!' : 'Suscripción cancelada'}</h1>
    <p>${action === 'opt-in'
      ? 'A partir de ahora recibirás comunicaciones de marketing de Muy App.'
      : 'Ya no recibirás comunicaciones de marketing de Muy App. Podés reactivarlas cuando quieras.'
    }</p>
  </div>
</body>
</html>`;

const ERROR_HTML = (msg: string) => `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>Error · Muy App</title>
<style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f5f5f5}.card{background:#fff;border-radius:16px;padding:40px;max-width:400px;text-align:center}h1{color:#e53e3e}p{color:#555}</style>
</head><body><div class="card"><h1>Error</h1><p>${msg}</p></div></body></html>`;

@Injectable()
export class ConsentService {
  constructor(
    private readonly newsletterService: NewsletterService,
    private readonly userRepository: UserRepository,
  ) {}

  async processOptIn(email: string, token: string): Promise<string> {
    if (!email || !token) return ERROR_HTML('Parámetros inválidos.');

    if (!this.newsletterService.verifyConsentToken('optin', email, token)) {
      return ERROR_HTML('El enlace es inválido o expiró.');
    }

    const user = await this.userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) return ERROR_HTML('No encontramos esa dirección de email.');

    await this.userRepository.updateProfile(user.id, {
      marketing_consent: true,
      marketing_consent_at: new Date(),
    } as any);

    return CONFIRMED_HTML('opt-in');
  }

  async processOptOut(email: string, token: string): Promise<string> {
    if (!email || !token) return ERROR_HTML('Parámetros inválidos.');

    if (!this.newsletterService.verifyConsentToken('optout', email, token)) {
      return ERROR_HTML('El enlace es inválido o expiró.');
    }

    const user = await this.userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) return ERROR_HTML('No encontramos esa dirección de email.');

    await this.userRepository.updateProfile(user.id, {
      marketing_consent: false,
    } as any);

    return CONFIRMED_HTML('opt-out');
  }
}
