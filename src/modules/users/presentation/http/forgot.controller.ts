import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { StartForgotPasswordUseCase } from '../../application/use-cases/start-forgot-password.use-case';
import { VerifyForgotPasswordUseCase } from '../../application/use-cases/verify-forgot-password.use-case';
import { ResetPasswordUseCase } from '../../application/use-cases/reset-password.use-case';
import { ForgotPasswordDto } from '../../application/dtos/forgot-password.dto';
import { VerifyForgotDto } from '../../application/dtos/verify-forgot.dto';
import { ResetPasswordDto } from '../../application/dtos/reset-password.dto';

@ApiTags('Users')
@Controller('users')
export class ForgotController {
  constructor(
    private readonly startUseCase: StartForgotPasswordUseCase,
    private readonly verifyUseCase: VerifyForgotPasswordUseCase,
    private readonly resetUseCase: ResetPasswordUseCase,
  ) {}

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request OTP for forgot password via email or SMS' })
  @ApiResponse({ status: 200, description: 'OTP sent' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async start(@Body() dto: ForgotPasswordDto) {
    await this.startUseCase.execute(dto);
    return { message: 'OTP sent' };
  }

  @Post('forgot-password/verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify OTP for forgot password' })
  @ApiResponse({ status: 200, description: 'OTP verified' })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  async verify(@Body() dto: VerifyForgotDto) {
    await this.verifyUseCase.execute(dto);
    return { message: 'OTP verified' };
  }

  @Post('forgot-password/reset')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password after OTP verification' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async reset(@Body() dto: ResetPasswordDto) {
    await this.resetUseCase.execute(dto.identifier, dto.newPassword);
    return { message: 'Password reset successfully' };
  }
}
