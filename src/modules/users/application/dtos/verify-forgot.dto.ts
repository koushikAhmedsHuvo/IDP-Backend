import { ApiProperty } from '@nestjs/swagger';

export class VerifyForgotDto {
  @ApiProperty({ description: 'Email or phone number used to request OTP', example: 'user@example.com' })
  identifier: string;

  @ApiProperty({ description: 'Channel used to send OTP', enum: ['EMAIL', 'SMS'], example: 'EMAIL' })
  channel: 'EMAIL' | 'SMS';

  @ApiProperty({ description: 'One-time password code', example: '123456' })
  otp: string;
}
