import { Injectable } from '@nestjs/common';
import { GenerateOtpUseCase } from '../../../two-factor/application/use-cases/generate-otp.use-case';
import { ForgotPasswordDto } from '../dtos/forgot-password.dto';

@Injectable()
export class StartForgotPasswordUseCase {
  constructor(private readonly generateOtp: GenerateOtpUseCase) {}

  async execute(dto: ForgotPasswordDto) {
    // Always enforce 2FA for forgot password by passing FORGOT_PASSWORD context
    await this.generateOtp.execute({ 
      identifier: dto.identifier, 
      channel: dto.channel, 
      userId: undefined,
      context: 'FORGOT_PASSWORD' 
    });
  }
}
