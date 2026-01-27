import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LoginDto } from '../../application/dtos/login.dto';
import { AuthService } from '../../auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'User login' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(@Body() dto: LoginDto) {
    const user = await this.authService.validateUser(dto.email, dto.password);
    const result = await this.authService.login(user);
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
