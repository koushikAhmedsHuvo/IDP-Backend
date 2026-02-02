import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsNotEmpty } from 'class-validator';
import { Channel } from '@prisma/client';

export class VerifyForgotDto {
  @ApiProperty({ description: 'Email or phone number used to request OTP', example: 'user@example.com' })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ description: 'Channel used to send OTP', enum: Channel, example: 'EMAIL' })
  @IsEnum(Channel)
  channel: Channel;

  @ApiProperty({ description: 'One-time password code', example: '123456' })
  @IsString()
  @IsNotEmpty()
  otp: string;
}
