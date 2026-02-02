import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty({ description: 'Email or phone number of the user', example: 'user@example.com' })
  @IsString()
  @IsNotEmpty()
  identifier: string; // email or phone

  @ApiProperty({ description: 'New password', example: 'newSecret123' })
  @IsString()
  @IsNotEmpty()
  newPassword: string;

  @ApiProperty({ 
    description: 'Reset token received after OTP verification (required if 2FA is enabled)', 
    example: 'a1b2c3d4e5f6...', 
    required: false 
  })
  @IsString()
  @IsOptional()
  resetToken?: string;
}
