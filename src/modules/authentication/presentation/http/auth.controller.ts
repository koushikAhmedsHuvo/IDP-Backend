import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LoginDto } from '../../application/dtos/login.dto';
import { VerifyLoginOtpDto } from '../../application/dtos/verify-login-otp.dto';
import { AuthService } from '../../auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'User login - returns OTP requirement or direct login' })
  @ApiResponse({ status: 200, description: 'Login successful or OTP sent' })
  async login(@Body() dto: LoginDto) {
    const result = await this.authService.initiateLogin(dto.email, dto.password);

    if (result.requiresOtp) {
      return {
        message: result.message,
        requiresOtp: true,
        userId: result.userId,
        identifier: result.identifier,
        channel: result.channel,
        context: result.context
      };
    }

    // Type assertion since we know requiresOtp is false
    const loginResult = result as any;
    return {
      message: 'Login successful',
      data: {
        accessToken: loginResult.accessToken,
        name: loginResult.name,
        role: loginResult.role,
        email: loginResult.email,
      },
    };
  }

  @Post('login/verify-otp')
  @ApiOperation({ summary: 'Verify OTP for login' })
  @ApiResponse({ status: 200, description: 'Login successful after OTP verification' })
  async verifyLoginOtp(@Body() dto: VerifyLoginOtpDto) {
    const result = await this.authService.verifyLoginOtp(dto.userId, dto.otp);
    return {
      message: 'Login successful',
      data: {
        accessToken: result.accessToken,
        name: result.name,
        role: result.role,
        email: result.email,
      },
    };
  }
}
