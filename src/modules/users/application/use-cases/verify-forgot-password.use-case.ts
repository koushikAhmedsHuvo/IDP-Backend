import { Injectable } from '@nestjs/common';
import { VerifyOtpUseCase } from '../../../two-factor/application/use-cases/verify-otp.use-case';
import { VerifyForgotDto } from '../dtos/verify-forgot.dto';

@Injectable()
export class VerifyForgotPasswordUseCase {
  constructor(private readonly verifyOtp: VerifyOtpUseCase) {}

  async execute(dto: VerifyForgotDto) {
    return await this.verifyOtp.execute({ identifier: dto.identifier, channel: dto.channel, otp: dto.otp });
  }
}
