import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { IUnitOfWork } from '@shared/application/interfaces/unit-of-work.interface';

@Injectable()
export class UnitOfWork implements IUnitOfWork {
  private transaction: any = null;

  constructor(private readonly prisma: PrismaClient) {}

  async start(): Promise<void> {
    if (this.transaction) {
      throw new Error('Transaction already started');
    }
    // Prisma handles transactions differently, we'll use $transaction for batch operations
  }

  async commit(): Promise<void> {
    this.transaction = null;
  }

  async rollback(): Promise<void> {
    this.transaction = null;
  }

  isActive(): boolean {
    return this.transaction !== null;
  }

  getTransaction() {
    return this.transaction;
  }
}
