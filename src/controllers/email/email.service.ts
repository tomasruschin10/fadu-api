import { BadRequestException, Injectable, InternalServerErrorException } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import * as config from "config";

@Injectable()
export class EmailService {

  private transporter: any;

  constructor() {
    this.transporter = this.createTransporter();
  }

  async sendEmail(mailOptions) {
    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      throw new InternalServerErrorException(
        "Error al enviar el correo electrónico. Por favor, inténtalo de nuevo.",
        error
      );
    }
  }


  createTransporter() {
    const transporter = nodemailer.createTransport({
      host: config.get("mailchimp.host"),
      port: config.get("mailchimp.port"),
      secure: false,
      auth: {
        user: config.get("mailchimp.username"),
        pass: config.get("mailchimp.password"),
      },
    });

    return transporter;
  }
}
