import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import * as config from 'config';
import { BrevoClient } from '@getbrevo/brevo';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { ResourceRepository } from '../../modules/database/repositories/resourceRepository.service';
import { ResourceReportRepository } from '../../modules/database/repositories/resourceReportRepository.service';
import { FirestorageService } from '../firestorage/firestorage.service';
import { Resource } from 'src/models/resource.entity';
import { NotificationService } from '../notifications/notification.service';
import { UserActionService } from '../userAction/userAction.service';

const SENDER_EMAIL = 'hola@muyapp.com';
const SENDER_NAME = 'Muy App';
const ADMIN_EMAIL = 'hola@muyapp.com';
const AUTO_HIDE_THRESHOLD = 3;

const VALID_REPORT_REASONS = new Set([
  'spam',
  'offensive',
  'false_info',
  'copyright',
  'other',
]);

@Injectable()
export class ResourceService {
  private readonly logger = new Logger(ResourceService.name);

  constructor(
    private readonly resourceRepository: ResourceRepository,
    private readonly imageRepository: ImageRepository,
    private readonly resourceReportRepository: ResourceReportRepository,
    private firestorageService: FirestorageService,
    private readonly notifications: NotificationService,
    private readonly userActionService: UserActionService,
  ) {}

  async create(request: any, file) {
    request.image_id = (await this.imageRepository.create(file)).id;
    request.active = true;

    let resource = await this.resourceRepository.create(request);
    if (!resource) throw new BadRequestException(['incorrect data']);

    resource = await this.resourceRepository.getById(resource.id);

    // Fire-and-forget: points for uploading a resource.
    this.userActionService
      .checkAndCreateAction('UPLOAD_RESOURCE', Number(request.user_id))
      .catch((e) =>
        this.logger.warn(`UPLOAD_RESOURCE action failed: ${e?.message}`),
      );

    // Fire-and-forget: notify users currently cursando this subject (in-app only).
    this.notifyMaterialCreated(resource).catch((e) =>
      this.logger.warn(`material notify failed: ${e?.message}`),
    );

    return resource;
  }

  // ─── Reports ─────────────────────────────────────────────────────────────────

  async report(
    resourceId: number,
    userId: number,
    reason: string,
  ): Promise<{ statusCode: number; message: string; auto_hidden: boolean }> {
    if (!reason || !VALID_REPORT_REASONS.has(reason)) {
      throw new BadRequestException(['invalid reason']);
    }

    const resource = await this.resourceRepository.getById(resourceId);
    if (!resource) {
      throw new HttpException('resource not found', HttpStatus.NOT_FOUND);
    }

    const existing = await this.resourceReportRepository.findByResourceAndUser(
      resourceId,
      userId,
    );
    if (existing) {
      return { statusCode: 201, message: 'already reported', auto_hidden: false };
    }

    await this.resourceReportRepository.create(resourceId, userId, reason);
    const totalReports = await this.resourceReportRepository.countByResourceId(resourceId);

    let autoHidden = false;
    if (totalReports >= AUTO_HIDE_THRESHOLD && (resource as Resource).active) {
      await this.resourceRepository.update(resourceId, { active: false });
      autoHidden = true;
    }

    this.sendReportEmail(resource as Resource, reason, totalReports, autoHidden).catch((e) =>
      this.logger.warn(`report email failed: ${e?.message}`),
    );

    return { statusCode: 201, message: 'reported', auto_hidden: autoHidden };
  }

  async listReports(): Promise<any[]> {
    const aggregated = await this.resourceReportRepository.listAggregated();
    const withResources = await Promise.all(
      aggregated.map(async (r) => {
        let resource: any = null;
        try {
          resource = await this.resourceRepository.getById(r.resource_id);
        } catch (_) {}
        return { ...r, resource };
      }),
    );
    return withResources;
  }

  async dismissReports(
    resourceId: number,
  ): Promise<{ statusCode: number; deleted: number }> {
    const deleted =
      await this.resourceReportRepository.deleteByResourceId(resourceId);
    return { statusCode: 200, deleted };
  }

  // ─── Existing methods ─────────────────────────────────────────────────────────

  private async notifyMaterialCreated(resource: any) {
    const subjectId = resource?.subject_id;
    if (!subjectId) return;
    const userIds = await this.notifications.getUsersInProgressForSubject(subjectId);
    if (userIds.length === 0) return;
    const subjectName = resource?.subject?.name ?? 'una materia que cursás';
    await this.notifications.sendMany(
      userIds,
      'Nuevo material disponible',
      `Se subió material a ${subjectName}`,
      'material',
      resource.id,
      'in_app_only',
    );
  }

  async updateOfferApprovedStatus(id: number) {
    const resource = (await this.resourceRepository.getById(id)) as Resource;
    const updateData = { active: !resource.active };
    console.log(resource, updateData);
    return await this.resourceRepository.update(id, updateData);
  }

  async getAll() {
    return this.resourceRepository.getAll();
  }

  async getFirstByCareer() {
    return this.resourceRepository.getAllFirstByCareer();
  }

  async getAllActive() {
    return this.resourceRepository.getAllActive();
  }

  async getById(id: number) {
    return this.resourceRepository.getById(id);
  }

  async update(id: number, request: any, file) {
    let resource = await this.resourceRepository.update(id, request);

    if (file) {
      await this.deleteFirebase(resource.image_id);
      await this.imageRepository.update(resource.image_id, file);
    }

    resource = await this.resourceRepository.getById(resource.id);
    return resource;
  }

  async delete(id: number) {
    const resource = await this.resourceRepository.delete(id);
    await this.deleteFirebase(resource.image_id);
    await this.imageRepository.delete(resource.image_id);
    return { statusCode: 200, message: 'removed' };
  }

  async deleteFirebase(image_id) {
    const image = await this.imageRepository.getById(image_id);
    image ? await this.firestorageService.remove(image.name) : null;
    return true;
  }

  // ─── Private helpers ──────────────────────────────────────────────────────────

  private async sendReportEmail(
    resource: Resource,
    reason: string,
    totalReports: number,
    autoHidden: boolean,
  ): Promise<void> {
    const apiKey =
      (config.has('brevo.apiKey') ? config.get<string>('brevo.apiKey') : null) ||
      process.env.BREVO_API_KEY;
    if (!apiKey) {
      this.logger.warn('Brevo API key not configured — skipping report email');
      return;
    }

    const client = new BrevoClient({ apiKey });
    const subject = autoHidden
      ? `⚠️ Material ocultado automáticamente (${totalReports} reportes) — ${resource.name}`
      : `Nuevo reporte de material (${totalReports} total) — ${resource.name}`;

    const html = `
      <p>Se reportó el material <strong>${resource.name}</strong> (ID: ${resource.id}).</p>
      <p><strong>Motivo:</strong> ${reason}</p>
      <p><strong>Total de reportes acumulados:</strong> ${totalReports}</p>
      ${
        autoHidden
          ? `<p style="color:red"><strong>⚠️ El material fue ocultado automáticamente por superar el umbral de ${AUTO_HIDE_THRESHOLD} reportes.</strong></p>`
          : `<p>El material sigue activo. Se ocultará automáticamente al llegar a ${AUTO_HIDE_THRESHOLD} reportes.</p>`
      }
      <p>Para bajarlo manualmente: <code>PATCH /resource/${resource.id}/change-approved-status</code></p>
      <p>Para ver todos los reportes: <code>GET /resource/reports</code></p>
    `;

    await client.transactionalEmails.sendTransacEmail({
      sender: { email: SENDER_EMAIL, name: SENDER_NAME },
      to: [{ email: ADMIN_EMAIL, name: 'Admin' }],
      subject,
      htmlContent: html,
    });
  }
}
