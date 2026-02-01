import { ApiProperty } from '@nestjs/swagger';

export class ResetPasswordDto {
  @ApiProperty({ description: 'Email or phone number of the user', example: 'user@example.com' })
  identifier: string; // email or phone

  @ApiProperty({ description: 'New password', example: 'newSecret123' })
  newPassword: string;
}
