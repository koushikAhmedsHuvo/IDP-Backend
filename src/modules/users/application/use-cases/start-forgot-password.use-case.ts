import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GenerateOtpUseCase } from '../../../two-factor/application/use-cases/generate-otp.use-case';
import { ForgotPasswordDto } from '../dtos/forgot-password.dto';
import { USER_REPOSITORY, IUserRepository } from '../../domain/repositories/user.repository.interface';
import { TwoFactorContext } from '@prisma/client';

@Injectable()
export class StartForgotPasswordUseCase {
  constructor(
    private readonly generateOtp: GenerateOtpUseCase,
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
  ) {}

  async execute(dto: ForgotPasswordDto) {
    // Find user by identifier
    let user;
    if (dto.identifier.includes('@')) {
      user = await this.userRepo.findByEmail(dto.identifier, false);
    } else {
      user = await this.userRepo.findByPhoneNumber(dto.identifier, false);
    }

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Pass userId and context to check 2FA settings
    // If 2FA is enabled, OTP will be sent; otherwise, it will be skipped
    await this.generateOtp.execute({ 
      identifier: dto.identifier, 
      channel: dto.channel, 
      userId: user.id,
      context: TwoFactorContext.FORGOT_PASSWORD 
    });
  }
}
