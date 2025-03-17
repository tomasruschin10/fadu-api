import { Injectable } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import { EmailService } from "../email/email.service";
import { FromEmails } from "../email/fromEmails.enum";

@Injectable()
export class SuggestionService {

  constructor(private emailService: EmailService) {}

  async sendSuggestionEmail(
    userEmail: string,
    suggestion: string
  ): Promise<void> {

    const mailOptions = {
      from: FromEmails.NoReply,
      to: "muyfadu@gmail.com",
      subject: "Nueva Sugerencia",
      html: `
        <html>
          <body>
            <p>Nueva sugerencia de ${userEmail}:</p>
            <p>${suggestion}</p>
          </body>
        </html>
      `,
    };

    await this.emailService.sendEmail(mailOptions)
  }
}
