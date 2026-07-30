import { Injectable, ForbiddenException, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import * as config from 'config';
import { BrevoClient } from '@getbrevo/brevo';
import { StudyGroupRepository } from 'src/modules/database/repositories/studyGroupRepository.service';
import { NotificationService } from '../notifications/notification.service';

const SENDER_EMAIL = 'hola@muyapp.com';
const SENDER_NAME = 'Muy App';
const ADMIN_EMAIL = 'hola@muyapp.com';

@Injectable()
export class StudyGroupsService {
  private readonly logger = new Logger(StudyGroupsService.name);

  constructor(
    private readonly studyGroupRepository: StudyGroupRepository,
    private readonly notifications: NotificationService,
  ) {}

  async joinGroup(subjectId: number, userId: number): Promise<void> {
    const group = await this.studyGroupRepository.findOrCreateGroup(subjectId);
    await this.studyGroupRepository.addMember(group.id, userId);
  }

  async leaveGroup(subjectId: number, userId: number): Promise<void> {
    await this.studyGroupRepository.removeMember(subjectId, userId);
  }

  async getGroup(subjectId: number) {
    return this.studyGroupRepository.getGroupWithMembers(subjectId);
  }

  async getMyGroups(userId: number) {
    return this.studyGroupRepository.getMyGroups(userId);
  }

  async postMessage(groupId: number, userId: number, body: string) {
    const isMember = await this.studyGroupRepository.isMember(groupId, userId);
    if (!isMember) throw new ForbiddenException('No sos miembro de este grupo.');

    const message = await this.studyGroupRepository.postMessage(groupId, userId, body);

    // Fire-and-forget: notificar a los demás miembros del grupo
    this.notifyGroupMembers(groupId, userId, message.display_name, body).catch((e) =>
      this.logger.warn(`chat notify failed: ${e?.message}`),
    );

    return message;
  }

  async getMessages(groupId: number, userId: number, afterId?: number) {
    const isMember = await this.studyGroupRepository.isMember(groupId, userId);
    if (!isMember) throw new ForbiddenException('No sos miembro de este grupo.');
    return this.studyGroupRepository.getMessages(groupId, afterId);
  }

  async reportMessage(groupId: number, messageId: number, userId: number, reason: string) {
    const isMember = await this.studyGroupRepository.isMember(groupId, userId);
    if (!isMember) throw new ForbiddenException('No sos miembro de este grupo.');

    let result: { already_reported: boolean; auto_hidden: boolean; total_reports: number };
    try {
      result = await this.studyGroupRepository.reportMessage(groupId, messageId, userId, reason);
    } catch (e) {
      if (e.message === 'invalid_reason') throw new BadRequestException('Motivo inválido.');
      if (e.message === 'not_found') throw new NotFoundException('Mensaje no encontrado.');
      throw e;
    }

    if (!result.already_reported) {
      this.sendReportEmail(messageId, groupId, reason, result.total_reports, result.auto_hidden).catch((e) =>
        this.logger.warn(`report email failed: ${e?.message}`),
      );
    }

    return { message: result.already_reported ? 'already_reported' : 'reported', auto_hidden: result.auto_hidden };
  }

  private async notifyGroupMembers(
    groupId: number,
    senderUserId: number,
    displayName: string,
    body: string,
  ): Promise<void> {
    const allMembers = await this.studyGroupRepository.getGroupMemberIds(groupId);
    const candidates = allMembers.filter((id) => id !== senderUserId);
    if (candidates.length === 0) return;

    // Solo notificar a quienes aún no tienen una notificación no leída de este
    // grupo — así el primer mensaje despierta, los siguientes no acumulan.
    const recipients = await this.notifications.filterUsersWithoutUnread(
      candidates,
      'personal',
      groupId,
    );
    if (recipients.length === 0) return;

    const preview = body.length > 60 ? body.slice(0, 57) + '...' : body;
    await this.notifications.sendMany(
      recipients,
      displayName,
      preview,
      'personal',
      groupId,
      'in_app_only',
    );
  }

  private async sendReportEmail(
    messageId: number,
    groupId: number,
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
      ? `⚠️ Mensaje de chat ocultado automáticamente (${totalReports} reportes) — msg #${messageId}`
      : `Nuevo reporte de mensaje de chat (${totalReports} total) — msg #${messageId}`;

    const html = `
      <p>Se reportó el mensaje <strong>#${messageId}</strong> del grupo <strong>#${groupId}</strong>.</p>
      <p><strong>Motivo:</strong> ${reason}</p>
      <p><strong>Total de reportes acumulados:</strong> ${totalReports}</p>
      ${
        autoHidden
          ? `<p style="color:red"><strong>⚠️ El mensaje fue ocultado automáticamente por superar el umbral de 3 reportes.</strong></p>`
          : `<p>El mensaje sigue visible. Se ocultará automáticamente al llegar a 3 reportes.</p>`
      }
    `;

    await client.transactionalEmails.sendTransacEmail({
      sender: { email: SENDER_EMAIL, name: SENDER_NAME },
      to: [{ email: ADMIN_EMAIL, name: 'Admin' }],
      subject,
      htmlContent: html,
    });
  }
}
