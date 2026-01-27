import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../../domain/entities/user.entity';

export const ROLES_KEY = 'roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  // For testing only: bypass role checks and allow all requests.
  // Revert this before using in non-testing environments.
  canActivate(context: ExecutionContext): boolean {
    return true;
  }
}
