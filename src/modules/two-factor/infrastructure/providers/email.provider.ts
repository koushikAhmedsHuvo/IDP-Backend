import * as nodemailer from 'nodemailer';
import { Injectable, Logger } from '@nestjs/common';

export interface IEmailProvider {
  send(to: string, subject: string, text: string, html?: string): Promise<void>;
}

@Injectable()
export class NodemailerEmailProvider implements IEmailProvider {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(NodemailerEmailProvider.name);

  constructor() {
    // Configure SMTP transport for Gmail
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: false, // false for TLS (port 587)
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      // Gmail specific TLS configuration
      tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false,
      },
      // Additional Gmail settings
      service: 'gmail', // Use Gmail service for better compatibility
    });

    this.logger.log(`Email provider initialized with host: ${process.env.SMTP_HOST}, port: ${process.env.SMTP_PORT}, user: ${process.env.SMTP_USER}`);
    // Verify connection configuration
    this.verifyConnection();
  }

  private async verifyConnection() {
    try {
      await this.transporter.verify();
      this.logger.log('SMTP connection verified successfully');
    } catch (error) {
      this.logger.error('SMTP connection verification failed:', error);
    }
  }

  async send(to: string, subject: string, text: string, html?: string) {
    try {
      this.logger.log(`Sending email to ${to} with subject: ${subject}`);
      this.logger.log(`From address: ${process.env.SMTP_FROM || process.env.SMTP_USER}`);

      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Hospital System'}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
        to,
        subject,
        text,
        html,
      };

      this.logger.log(`Mail options: ${JSON.stringify({ ...mailOptions, text: text.substring(0, 50) + '...' })}`);

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.log(`Email sent successfully to ${to}. Message ID: ${result.messageId}`);
      if (result.accepted && result.accepted.length > 0) {
        this.logger.log(`Email accepted by server for: ${result.accepted.join(', ')}`);
      }
      if (result.rejected && result.rejected.length > 0) {
        this.logger.warn(`Email rejected by server for: ${result.rejected.join(', ')}`);
      }
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}:`, error);
      this.logger.error(`Error details:`, {
        code: error.code,
        command: error.command,
        response: error.response,
        responseCode: error.responseCode,
      });
      throw new Error(`Email sending failed: ${error.message}`);
    }
  }
}

