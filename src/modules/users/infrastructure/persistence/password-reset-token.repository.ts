import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { IPasswordResetTokenRepository, IPasswordResetToken } from '../../domain/repositories/password-reset-token.repository.interface';

@Injectable()
export class PasswordResetTokenRepository implements IPasswordResetTokenRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { userId: string; token: string; expiresAt: Date }): Promise<IPasswordResetToken> {
    const created = await this.prisma.passwordResetToken.create({ data });
    return created as unknown as IPasswordResetToken;
  }

  async findByToken(token: string): Promise<IPasswordResetToken | null> {
    const record = await this.prisma.passwordResetToken.findUnique({
      where: { token },
    });
    return record as unknown as IPasswordResetToken | null;
  }

  async markAsUsed(id: string): Promise<void> {
    await this.prisma.passwordResetToken.update({
      where: { id },
      data: { used: true },
    });
  }

  async deleteExpired(): Promise<void> {
    await this.prisma.passwordResetToken.deleteMany({
      where: {
        OR: [
          { expiresAt: { lt: new Date() } },
          { used: true },
        ],
      },
    });
  }
}
