import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { USER_REPOSITORY, IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
  ) {}

  async execute(identifier: string, newPassword: string) {
    let user: User | null = null;
    if (identifier.includes('@')) {
      user = await this.userRepo.findByEmail(identifier, false);
    } else {
      user = await this.userRepo.findByPhoneNumber(identifier, false);
    }

    if (!user) throw new NotFoundException('User not found');

    const hashed = await bcrypt.hash(newPassword, 10);
    user.updatePassword(hashed);
    return await this.userRepo.update(user);
  }
}
