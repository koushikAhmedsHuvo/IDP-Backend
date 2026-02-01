import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@shared/infrastructure/database/prisma.service';
import { UsersModule } from '@modules/users/users.module';
import { TwoFactorModule } from '@modules/two-factor/two-factor.module';
import { AuthService } from './auth.service';
import { AuthController } from './presentation/http/auth.controller';
import { USER_REPOSITORY } from '@modules/users/domain/repositories/user.repository.interface';

@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('jwt.secret') || process.env.JWT_SECRET || 'default-secret-change-in-production',
        signOptions: { expiresIn: configService.get('jwt.expiresIn') || process.env.JWT_EXPIRATION || '1d' },
      }),
    }),
    UsersModule,
    TwoFactorModule,
  ],
  controllers: [AuthController],
  providers: [PrismaService, AuthService],
  exports: [AuthService, JwtModule],
})
export class AuthenticationModule {}
