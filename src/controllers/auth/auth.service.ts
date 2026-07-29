import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { WinstonLogger } from "@payk/nestjs-winston";
import { UserRepository } from "src/modules/database/repositories/userRepository.service";
import * as bcrytp from "bcrypt";
import * as admin from "firebase-admin";
import { OAuth2Client } from "google-auth-library";
import * as config from "config";
import { IRegisterBody, IUpdateBody } from "./interfaces/auth.interfaces";
import { UserRoleRepository } from "src/modules/database/repositories/userRoleRepository.service";
import { ImageRepository } from "src/modules/database/repositories/imageRepository.service";
import { FirestorageService } from "../firestorage/firestorage.service";
import { MailerService } from "@nestjs-modules/mailer";
import { MailPasswordHtml } from "src/utils/html/mail_password";
import { MailPasswordCodeHtml } from "src/utils/html/mail_password_code";
import * as crypto from "crypto";
import * as nodemailer from "nodemailer";
import { EmailService } from "../email/email.service";
import { FromEmails } from "../email/fromEmails.enum";
import { UserActionService } from "../userAction/userAction.service";
import { ActionTypeEnum } from "../actionType/ActionType.enum";
import { UserInteractionService } from "../userInteractions/user-interactions.service";
import { User } from "src/models/user.entity";
import { RefreshToken } from "src/models/refreshToken.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

const REFRESH_TOKEN_DAYS = 30;

@Injectable()
export class AuthService {
  private readonly logger = new WinstonLogger(AuthService.name);

  constructor(
    private readonly userRepository: UserRepository,
    private readonly userRoleRepository: UserRoleRepository,
    private readonly imageRepository: ImageRepository,
    private mailerService: MailerService,
    private mailPasswordHtml: MailPasswordHtml,
    private mailPasswordCodeHtml: MailPasswordCodeHtml,
    private firestorageService: FirestorageService,
    private emailService: EmailService,
    private userActionService: UserActionService,
    private userInteractionService: UserInteractionService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepo: Repository<RefreshToken>
  ) { }

  private logInfo(method: string, message: string, data?: any) {
    const logMessage = `
[INFO] ${method}
${message}
${data ? `Data: ${JSON.stringify(data, null, 2)}` : ''}
----------------------------------------`;
    this.logger.log(logMessage);
  }

  async login(userOrEmail: string, password: string) {
    this.logInfo('login', 'Attempting user login', { userOrEmail });

    const user = await this.userRepository.findForLogin(userOrEmail);


    if (!user) {
      this.logInfo('login', 'Login failed: User not found', { userOrEmail });
      return false;
    }

    const validatePass = await bcrytp.compare(password, user.password);
    if (!validatePass) {
      this.logInfo('login', 'Login failed: Invalid password', { userId: user.id });
      return false;
    }

    try {
      const loginAction = await this.userActionService.checkAndCreateAction(ActionTypeEnum.LOGIN, user.id);
      this.logInfo('login', 'Login action processed', {
        userId: user.id,
        actionCreated: loginAction.created,
        actionDetails: loginAction.created ? loginAction.action : loginAction.message
      });

      const loginStreakAction = await this.userActionService.checkAndCreateAction(ActionTypeEnum.LOGIN_STREAK_5_DAYS, user.id);
      this.logInfo('login', 'Login streak action processed', {
        userId: user.id,
        actionCreated: loginStreakAction.created,
        actionDetails: loginStreakAction.created ? loginStreakAction.action : loginStreakAction.message
      });
    } catch (e) {
      console.error('[AUTH ERROR] error during post-login actions', e && e.stack ? e.stack : e);
      throw e;
    }

    await this.userRepository.updateLastLogin(user.id);

    this.logInfo('login', 'User logged in successfully', {
      userId: user.id,
      email: user.email
    });

    return user;
  }
  async loginWithGoogle(googleIdToken: string) {
    // Verify Google ID token directly — no Firebase Web SDK involved.
    // All three client IDs are valid audiences (web, android, ios).
    const GOOGLE_CLIENT_IDS = [
      '1044573282337-t0too7vkon8iaf2dhulhsbcrrmq59vt9.apps.googleusercontent.com', // web
      '1044573282337-clqfcumlk8g4ih4hplta6v88lcn72cks.apps.googleusercontent.com', // android
      '1044573282337-l2n519m10p7bp6aka5eusa0gomh9u720.apps.googleusercontent.com', // ios
    ];

    const oauthClient = new OAuth2Client();
    let payload: any;
    try {
      const ticket = await oauthClient.verifyIdToken({
        idToken: googleIdToken,
        audience: GOOGLE_CLIENT_IDS,
      });
      payload = ticket.getPayload();
    } catch (e) {
      throw new HttpException('Invalid Google token', HttpStatus.UNAUTHORIZED);
    }

    const { email, email_verified, sub: googleSub } = payload;

    // Google accounts always have email_verified=true, but guard anyway
    if (!email_verified) {
      throw new HttpException('Google email not verified', HttpStatus.FORBIDDEN);
    }

    if (!email) {
      throw new HttpException('No email in Google token', HttpStatus.UNPROCESSABLE_ENTITY);
    }

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    if (user.google_user === false) {
      // Auto-link: password account gets linked to Google
      await this.userRepository.update(user.id, { google_user: true, uid: googleSub, isConfirm: true });
    } else if (user.google_user === true && user.uid !== googleSub) {
      // Sync uid if it changed
      await this.userRepository.update(user.id, { uid: googleSub });
    }

    await this.userRepository.updateLastLogin(user.id);
    return await this.userRepository.findById(user.id);
  }

  async loginUsername(userOrEmail: string) {
    const user = await this.userRepository.findForLogin(userOrEmail);
    if (!!user) {
      return user;
    }
    return false;
  }

  async findUserByEmail(email: string) {
    const user = await this.userRepository.findForLogin(email);
    return user;
  }

  async generateEmailConfirmationCode(userId: number) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    if (user.isConfirm) {
      return { message: "El correo electrónico ya está confirmado" };
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await this.userRepository.update(userId, {
      emailConfirmationCode: code,
      emailConfirmationCodeGeneratedAt: new Date(),
    });

    const mailOptions = {
      from: FromEmails.NoReply,
      to: user.email,
      subject: "Confirmá tu email",
      html: `
        <html>
        <body>
          <h1>Código para confirmar mail</h1>
          <p>¡Hola este es tu código para confirmar!</p>
          <table>
          <tr>
            ${code
          .split("")
          .map((letter) => `<td>${letter}</td>`)
          .join("")}
          </tr>
        </table>
          <p>Si no lo solicitaste, puedes ignorar este correo electrónico.</p>
          <p>¡Gracias!</p>
        </body>
      </html>
      `,
    };

    await this.emailService.sendEmail(mailOptions)

    return { message: "Código de confirmación enviado" };
  }


  async confirmEmail(userId: number, code: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    if (user.emailConfirmationCode !== code) {
      throw new BadRequestException('Invalid confirmation code');
    }

    const now = new Date();
    const expirationTime = 30 * 60 * 1000;
    if (now.getTime() - new Date(user.emailConfirmationCodeGeneratedAt).getTime() > expirationTime) {
      throw new BadRequestException('Confirmation code expired');
    }

    await this.userRepository.update(userId, {
      isConfirm: true,
      emailConfirmationCode: null,
      emailConfirmationCodeGeneratedAt: null,
    });


    const mailOptions = {
      from: FromEmails.NoReply,
      to: user.email,
      subject: "Email confirmado",
      html: `
      <html>
      <body>
        <h1>Email confirmado con éxito</h1>
        <p>¡Hola este mail es para avisarte que tu email fue confirmado con éxito!</p>
        <table>
      </table>
        <p>Si no fuiste tú, puedes contactarnos.</p>
        <p>¡Gracias!</p>
      </body>
    </html>
    `,
    };

    await this.emailService.sendEmail(mailOptions)
    const updatedUser = await this.userRepository.findById(userId);

    return updatedUser;
  }

  async register(registerData: IRegisterBody | any, image) {
    if (registerData.google_user) {
      const existingGoogleUser =
        await this.userRepository.findUserByGoogleEmail(
          registerData.email,
          registerData.google_user
        );

      if (existingGoogleUser) {
        throw new BadRequestException(["El email de Google ya está en uso"]);
      }

      registerData.image_id = image
        ? (await this.imageRepository.create(image)).id
        : 1;

      registerData.isConfirm = true; // Google Users are always confirmed
      if (registerData.terms_accepted) registerData.terms_accepted_at = new Date();
      if (registerData.marketing_consent) registerData.marketing_consent_at = new Date();

      const user = await this.userRepository.runInTransaction(async (manager) => {
        const u = await this.userRepository.registerWithManager(registerData, manager);
        await this.userRoleRepository.saveUserRoleWithManager(u.id, registerData.role_id, manager);
        return u;
      });

      if (!registerData.uid) {
        await this.update(user.id, { uid: user.id }, null);
      }

      await this.userRepository.updateLastLogin(user.id);
      return await this.userRepository.findById(user.id);

    } else if (registerData.apple_user) {
      const existingAppleUser =
        await this.userRepository.findUserByAppleEmail(
          registerData.email,
          registerData.apple_user
        );

      if (existingAppleUser) {
        throw new BadRequestException(["El email de Apple ya está en uso"]);
      }

      registerData.image_id = image
        ? (await this.imageRepository.create(image)).id
        : 1;

      registerData.isConfirm = true; // Apple Users are always confirmed
      if (registerData.terms_accepted) registerData.terms_accepted_at = new Date();
      if (registerData.marketing_consent) registerData.marketing_consent_at = new Date();

      const user = await this.userRepository.runInTransaction(async (manager) => {
        const u = await this.userRepository.registerWithManager(registerData, manager);
        await this.userRoleRepository.saveUserRoleWithManager(u.id, registerData.role_id, manager);
        return u;
      });

      if (!registerData.uid) {
        await this.update(user.id, { uid: user.id }, null);
      }
      await this.userRepository.updateLastLogin(user.id);
      return await this.userRepository.findById(user.id);

    } else {
      const emailInUse = await this.userRepository.findUsername(
        registerData.email
      );
      const usernameInUse = await this.userRepository.findUsername(
        registerData.username
      );

      if (emailInUse) {
        throw new BadRequestException(["El email ya está en uso"]);
      }

      if (usernameInUse) {
        throw new BadRequestException(["El usuario ya está en uso"]);
      }

      registerData.image_id = image
        ? (await this.imageRepository.create(image)).id
        : 1;

      if (registerData.terms_accepted) registerData.terms_accepted_at = new Date();
      if (registerData.marketing_consent) registerData.marketing_consent_at = new Date();

      const user = await this.userRepository.runInTransaction(async (manager) => {
        const u = await this.userRepository.registerWithManager(registerData, manager);
        await this.userRoleRepository.saveUserRoleWithManager(u.id, registerData.role_id, manager);
        return u;
      });

      if (!registerData.uid) {
        await this.update(user.id, { uid: user.id }, null);
      }

      await this.userRepository.updateLastLogin(user.id);
      return await this.userRepository.findById(user.id);
    }
  }

  async update(id: number | string, request: IUpdateBody | any, file) {
    let user = await this.userRepository.update(id, request);

    if (file) {
      user.image_id != 1 ? await this.deleteFirebase(user.image_id) : null;

      if (user.image_id && user.image_id != 1) {
        await this.imageRepository.update(user.image_id, file);
      } else {
        let img = await this.imageRepository.create(file);
        user = await this.userRepository.update(id, { image_id: img.id });
      }
    }

    return await this.userRepository.findById(id);
  }

  async updateDeviceToken(id: number, token) {
    await this.userRepository.update(id, { device_token: token });
    return await this.userRepository.findById(id);
  }

  async delete(id: number | string) {
    const user = await this.userRepository.findById(id);
    await this.userInteractionService.deleteInteractionsForUser(user.id);
    await this.userActionService.deleteActionsByUserId(user.id);
    await this.userRepository.delete(id);
    user.image_id != 1 ? await this.deleteFirebase(user.image_id) : null;

    return { statusCode: 200, message: "removed" };
  }

  async deleteFirebase(image_id) {
    let image = await this.imageRepository.getById(image_id);

    image ? await this.firestorageService.remove(image.name) : null;
    return true;
  }

  async forgotPassword(email) {
    let user = await this.userRepository.findUsername(email);
    if (!user)
      throw new HttpException("No existe usuario", HttpStatus.NOT_FOUND);
    let date = new Date().toLocaleString("es", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    let token;

    if (user.userRole && user.userRole[0] && user.userRole[0].role_id == 2) {
      token = (Math.random() + 1)
        .toString(36)
        .substring(7)
        .toUpperCase()
        .substring(0, 5);
    } else {
      token = await bcrytp.hash(`remember${email}${Date.now()}`, 12);
    }

    await this.userRepository.update(user.id, { remember_token: token });

    const mailOptions = {
      from: FromEmails.NoReply,
      to: email,
      subject: "Código de reinicio de contraseña",
      html: `
      <html>
      <body>
        <h1>Código de recuperación de contraseña</h1>
        <p>¡Hola este es tu código de recuperación!</p>
        <table>
        <tr>
          ${token
          .split("")
          .map((letter) => `<td>${letter}</td>`)
          .join("")}
        </tr>
      </table>
        <p>Si no lo solicitaste, puedes ignorar este correo electrónico.</p>
        <p>¡Gracias!</p>
      </body>
    </html>
    `,
    };

    await this.emailService.sendEmail(mailOptions)

    return { message: 'Código de recuperación enviado' };
  }

  async validateRecoveryToken(token) {
    return await this.userRepository.validateRecoveryToken(token);
  }

  async updatePassToken(id, request) {
    if (request.password != request.repeat_password)
      throw new BadRequestException(["Contraseñas no coinciden"]);

    return await this.userRepository.updatePassToken(id, request.password, request.token);
  }

  async getOrCreateGuestUser() {
    const guestEmail = 'guest@muyapp.internal';
    let user = await this.userRepository.findByEmail(guestEmail);
    if (!user) {
      const randomPass = crypto.randomBytes(32).toString('hex');
      const hashed = await bcrytp.hash(randomPass, 12);
      user = await this.userRepository.createRaw({
        username: 'guest_visitor',
        email: guestEmail,
        password: hashed,
        name: 'Visitante',
        lastname: '',
        active: 1 as any,
        isConfirm: true,
      });
      await this.userRoleRepository.saveUserRole(user.id, 2);
    }
    return {
      id: user.id,
      username: user.username || 'guest_visitor',
      email: guestEmail,
      name: 'Visitante',
      lastname: '',
      faculty_id: null,
      career_id: null,
      career: null,
      image_id: 1,
      isConfirm: true,
    };
  }

  async findUserForToken(userId: number) {
    const user = await this.userRepository.findById(userId);
    return user;
  }

  async createRefreshToken(userId: number): Promise<string> {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_DAYS);

    await this.refreshTokenRepo.save(
      this.refreshTokenRepo.create({ user_id: userId, token, expires_at: expiresAt }),
    );
    return token;
  }

  async refreshAccessToken(refreshToken: string): Promise<{ userId: number; newRefreshToken: string }> {
    const record = await this.refreshTokenRepo.findOne({
      where: { token: refreshToken },
    });

    if (!record) throw new HttpException('Invalid refresh token', HttpStatus.UNAUTHORIZED);
    if (record.revoked_at) throw new HttpException('Refresh token revoked', HttpStatus.UNAUTHORIZED);
    if (new Date() > record.expires_at) throw new HttpException('Refresh token expired', HttpStatus.UNAUTHORIZED);

    await this.refreshTokenRepo.update(record.id, { revoked_at: new Date() });

    const newToken = await this.createRefreshToken(record.user_id);
    return { userId: record.user_id, newRefreshToken: newToken };
  }

  async revokeRefreshToken(refreshToken: string): Promise<void> {
    await this.refreshTokenRepo.update(
      { token: refreshToken, revoked_at: null as any },
      { revoked_at: new Date() },
    );
  }

  async revokeAllRefreshTokens(userId: number): Promise<number> {
    const result = await this.refreshTokenRepo.update(
      { user_id: userId, revoked_at: null as any },
      { revoked_at: new Date() },
    );
    return result.affected || 0;
  }

  async createRefreshTokenTable(): Promise<string> {
    const qr = this.refreshTokenRepo.manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const exists = await qr.query(
        "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'refresh_tokens' AND TABLE_SCHEMA = DATABASE()",
      );
      if (exists.length > 0) return 'Table refresh_tokens already exists';

      await qr.query(`
        CREATE TABLE refresh_tokens (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          token VARCHAR(64) NOT NULL,
          expires_at TIMESTAMP NOT NULL,
          revoked_at TIMESTAMP NULL DEFAULT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE INDEX idx_token (token),
          INDEX idx_user_id (user_id),
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `);
      return 'Table refresh_tokens created';
    } finally {
      await qr.release();
    }
  }

}
