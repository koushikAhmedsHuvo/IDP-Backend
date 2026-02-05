import { Inject, Injectable } from '@nestjs/common';
import { TwoFactorService } from '../../two-factor.service';
import { VerifyOtpDto } from '../dtos/verify-otp.dto';
import { Channel, TwoFactorContext } from '@prisma/client';
import { IUserRepository, USER_REPOSITORY } from '../../../users/domain/repositories/user.repository.interface';
import { IPasswordResetTokenRepository, PASSWORD_RESET_TOKEN_REPOSITORY } from '../../../users/domain/repositories/password-reset-token.repository.interface';
import { JwtService } from '@nestjs/jwt';
import * as crypto from 'crypto';

@Injectable()
export class VerifyOtpUseCase {
  constructor(
    private readonly twoFactorService: TwoFactorService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(PASSWORD_RESET_TOKEN_REPOSITORY) private readonly resetTokenRepo: IPasswordResetTokenRepository,
    private readonly jwtService: JwtService,
  ) {}

  async execute(dto: VerifyOtpDto) {
    const channel = dto.channel as Channel;
    const otpRecord = await this.twoFactorService.verify(dto.identifier, channel, dto.otp);

    const response: any = {
      success: true,
      message: 'OTP verified successfully',
      data: {
        id: otpRecord.id,
        identifier: otpRecord.identifier,
        channel: otpRecord.channel,
        userId: otpRecord.userId,
        verifiedAt: new Date(),
      },
    };

    // If context is LOGIN and we have a userId, generate access token
    if (dto.context === TwoFactorContext.LOGIN && otpRecord.userId) {
      const user = await this.userRepository.findById(otpRecord.userId);
      if (user) {
        const payload = { 
          sub: user.id, 
          role: user.role, 
          name: user.fullName, 
          email: user.email.value 
        };
        const accessToken = this.jwtService.sign(payload);
        response.data.accessToken = accessToken;
        response.data.name = user.fullName;
        response.data.role = user.role;
        response.data.email = user.email.value;
      }
    }

    // If context is FORGOT_PASSWORD, generate a secure reset token
    if (dto.context === TwoFactorContext.FORGOT_PASSWORD) {
      // Find user by identifier
      let user: Awaited<ReturnType<typeof this.userRepository.findByEmail>> = null;
      if (dto.identifier.includes('@')) {
        user = await this.userRepository.findByEmail(dto.identifier, false);
      } else {
        user = await this.userRepository.findByPhoneNumber(dto.identifier, false);
      }

      if (user) {
        // Generate cryptographically secure reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        // Store reset token in database
        await this.resetTokenRepo.create({
          userId: user.id,
          token: resetToken,
          expiresAt,
        });

        response.data.resetToken = resetToken;
        response.data.resetTokenExpiresAt = expiresAt;
        response.message = 'OTP verified successfully. Use the reset token to reset your password.';
      }
    }

    return response;
  }
}
