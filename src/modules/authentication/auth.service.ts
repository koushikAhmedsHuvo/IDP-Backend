import { Inject, Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IUserRepository, USER_REPOSITORY } from '@modules/users/domain/repositories/user.repository.interface';
import { TwoFactorService } from '@modules/two-factor/two-factor.service';
import { Channel, TwoFactorContext } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
    private readonly twoFactorService: TwoFactorService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) return null;
    const match = await bcrypt.compare(password, user.password);
    if (!match) return null;
    if (!user.isActive || user.isDeleted) return null;
    return user;
  }

  async login(user: any) {
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const payload = { sub: user.id, role: user.role, name: user.name, email: user.email };
    const accessToken = this.jwtService.sign(payload);
    return {
      accessToken,
      name: user.name,
      role: user.role,
      email: user.email,
    };
  }

  async initiateLogin(email: string, password: string) {
    this.logger.log(`Login attempt for email: ${email}`);

    const user = await this.validateUser(email, password);
    if (!user) {
      this.logger.warn(`Invalid login attempt for email: ${email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    this.logger.log(`User validated: ${user.id}, checking 2FA for LOGIN context`);

    // Check if 2FA is enabled for LOGIN context
    const is2FAEnabled = await this.twoFactorService.isEnabled(user.id, TwoFactorContext.LOGIN);
    this.logger.log(`2FA enabled for user ${user.id}: ${is2FAEnabled}`);

    if (is2FAEnabled) {
      this.logger.log(`Sending OTP to ${user.email.value} for login verification`);
      // Generate OTP for login
      await this.twoFactorService.generateAndSend(
        user.email.value, // Convert Email VO to string
        Channel.EMAIL,
        user.id,
        TwoFactorContext.LOGIN
      );

      return {
        requiresOtp: true,
        userId: user.id,
        identifier: user.email.value, // Include the identifier for verification
        channel: 'EMAIL',
        context: 'LOGIN',
        message: 'OTP sent to your email for login verification'
      };
    }

    // No 2FA required, proceed with normal login
    this.logger.log(`No 2FA required, proceeding with direct login for user ${user.id}`);
    const result = await this.login(user);
    return {
      requiresOtp: false,
      ...result
    };
  }

  async verifyLoginOtp(userId: string, otp: string) {
    this.logger.log(`Verifying OTP for user ${userId}`);

    const user = await this.userRepository.findById(userId);
    if (!user) {
      this.logger.warn(`User not found for OTP verification: ${userId}`);
      throw new UnauthorizedException('User not found');
    }

    // Verify the OTP
    const otpRecord = await this.twoFactorService.verify(
      user.email.value, // Convert Email VO to string
      'EMAIL',
      otp
    );

    this.logger.log(`OTP verified successfully for user ${userId}, completing login`);
    // If verification successful, complete login
    const result = await this.login(user);
    return result;
  }
}
