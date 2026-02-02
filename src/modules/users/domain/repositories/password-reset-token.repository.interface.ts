export interface IPasswordResetToken {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  used: boolean;
  createdAt: Date;
}

export const PASSWORD_RESET_TOKEN_REPOSITORY = Symbol('IPasswordResetTokenRepository');

export interface IPasswordResetTokenRepository {
  create(data: { userId: string; token: string; expiresAt: Date }): Promise<IPasswordResetToken>;
  findByToken(token: string): Promise<IPasswordResetToken | null>;
  markAsUsed(id: string): Promise<void>;
  deleteExpired(): Promise<void>;
}
