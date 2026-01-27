import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  // For testing only: allow all requests by default (skip role checks).
  // Revert this change before deploying to production.
  canActivate(context: ExecutionContext): boolean {
    return true;
  }
}
