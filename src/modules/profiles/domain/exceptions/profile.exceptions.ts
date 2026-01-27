import { NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';

export class ProfileNotFoundException extends NotFoundException {
  constructor(identifier: string) {
    super(`Profile not found: ${identifier}`);
  }
}

export class ProfileAlreadyExistsException extends ConflictException {
  constructor(userId: string) {
    super(`Profile already exists for user: ${userId}`);
  }
}

export class ProfileAccessDeniedException extends ForbiddenException {
  constructor() {
    super('You do not have permission to access this profile');
  }
}
