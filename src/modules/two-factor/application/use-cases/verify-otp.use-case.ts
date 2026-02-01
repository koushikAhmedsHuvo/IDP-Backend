import { Inject, Injectable } from '@nestjs/common';
import { TwoFactorService } from '../../two-factor.service';
import { VerifyOtpDto } from '../dtos/verify-otp.dto';
import { Channel, TwoFactorContext } from '@prisma/client';
import { IUserRepository, USER_REPOSITORY } from '../../../users/domain/repositories/user.repository.interface';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class VerifyOtpUseCase {
  constructor(
    private readonly twoFactorService: TwoFactorService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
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

    return response;
  }
}
