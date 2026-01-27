import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers?.authorization || request.headers?.Authorization;
    if (!authHeader) throw new UnauthorizedException('Authorization header missing');

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') throw new UnauthorizedException('Invalid authorization header');

    const token = parts[1];
    const secret = this.configService.get('jwt.secret') || process.env.JWT_SECRET || 'default-secret-change-in-production';

    try {
      const payload = jwt.verify(token, secret) as any;
      request.user = {
        id: payload.sub,
        role: payload.role,
        name: payload.name,
        email: payload.email,
      };
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
