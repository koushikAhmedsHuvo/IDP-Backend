import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { StartForgotPasswordUseCase } from '../../application/use-cases/start-forgot-password.use-case';
import { ResetPasswordUseCase } from '../../application/use-cases/reset-password.use-case';
import { ForgotPasswordDto } from '../../application/dtos/forgot-password.dto';
import { ResetPasswordDto } from '../../application/dtos/reset-password.dto';

@ApiTags('Users')
@Controller('users')
export class ForgotController {
  constructor(
    private readonly startUseCase: StartForgotPasswordUseCase,
    private readonly resetUseCase: ResetPasswordUseCase,
  ) {}

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request OTP for forgot password via email or SMS (if 2FA enabled)' })
  @ApiResponse({ status: 200, description: 'OTP sent or 2FA not required' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async start(@Body() dto: ForgotPasswordDto) {
    await this.startUseCase.execute(dto);
    return { message: 'Request processed. If 2FA is enabled, OTP has been sent.' };
  }

  @Post('forgot-password/reset')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password. If 2FA enabled, must verify OTP first and provide reset token' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or missing reset token' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async reset(@Body() dto: ResetPasswordDto) {
    await this.resetUseCase.execute(dto.identifier, dto.newPassword, dto.resetToken);
    return { message: 'Password reset successfully' };
  }
}
