import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GenerateOtpUseCase } from '../../application/use-cases/generate-otp.use-case';
import { VerifyOtpUseCase } from '../../application/use-cases/verify-otp.use-case';
import { GenerateOtpDto } from '../../application/dtos/generate-otp.dto';
import { VerifyOtpDto } from '../../application/dtos/verify-otp.dto';

@ApiTags('Two-Factor')
@Controller('two-factor')
export class TwoFactorController {
  constructor(
    private readonly generateOtpUseCase: GenerateOtpUseCase,
    private readonly verifyOtpUseCase: VerifyOtpUseCase,
  ) {}

  @Post('generate-otp')
  @ApiOperation({ summary: 'Generate and send OTP for any context' })
  @ApiResponse({ status: 201, description: 'OTP sent successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async generateOtp(@Body() dto: GenerateOtpDto) {
    await this.generateOtpUseCase.execute(dto);
    return { message: 'OTP sent successfully' };
  }

  @Post('verify-otp')
  @ApiOperation({ summary: 'Verify OTP generically for any context' })
  @ApiResponse({ status: 200, description: 'OTP verified successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return await this.verifyOtpUseCase.execute(dto);
  }
}