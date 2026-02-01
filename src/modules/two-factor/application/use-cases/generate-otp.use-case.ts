import { Injectable } from '@nestjs/common';
import { TwoFactorService } from '../../two-factor.service';
import { GenerateOtpDto } from '../dtos/generate-otp.dto';
import { Channel, TwoFactorContext } from '@prisma/client';

@Injectable()
export class GenerateOtpUseCase {
  constructor(private readonly twoFactor: TwoFactorService) {}

  async execute(dto: GenerateOtpDto) {
    const channel = dto.channel as Channel;
    const context = dto.context ? (TwoFactorContext[dto.context as keyof typeof TwoFactorContext] || undefined) : undefined;
    await this.twoFactor.generateAndSend(dto.identifier, channel, dto.userId, context);
  }
}
