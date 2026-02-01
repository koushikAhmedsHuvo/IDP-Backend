import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @ApiProperty({ description: 'Email or phone number to send OTP to', example: 'user@example.com' })
  identifier: string;

  @ApiProperty({ description: 'Channel to send OTP', enum: ['EMAIL', 'SMS'], example: 'EMAIL' })
  channel: 'EMAIL' | 'SMS';
}
