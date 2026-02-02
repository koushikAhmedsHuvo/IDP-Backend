import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsNotEmpty } from 'class-validator';
import { Channel } from '@prisma/client';

export class ForgotPasswordDto {
  @ApiProperty({ description: 'Email or phone number to send OTP to', example: 'user@example.com' })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ description: 'Channel to send OTP', enum: Channel, example: 'EMAIL' })
  @IsEnum(Channel)
  channel: Channel;
}
