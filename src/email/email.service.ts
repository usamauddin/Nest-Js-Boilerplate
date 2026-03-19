import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class EmailService {
  constructor(private mailerService: MailerService) {}

  @OnEvent('user.invite')
  async sendEmail() {
    try {
      await this.mailerService.sendMail({
        to: '',
        from: '',
        subject: '',
        html: '',
      });
    } catch (error) {}
  }
}
