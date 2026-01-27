import { DomainException } from 'src/shared/domain/exceptions/domain.exception';

export class UserNotFoundException extends DomainException {
  constructor(identifier: string) {
    super(`User not found: ${identifier}`);
  }
}

export class EmailAlreadyExistsException extends DomainException {
  constructor(email: string) {
    super(`Email already exists: ${email}`);
  }
}

export class PhoneNumberAlreadyExistsException extends DomainException {
  constructor(phoneNumber: string) {
    super(`Phone number already exists: ${phoneNumber}`);
  }
}

export class LicenseNumberAlreadyExistsException extends DomainException {
  constructor(licenseNumber: string) {
    super(`License number already exists: ${licenseNumber}`);
  }
}

export class InsufficientPermissionsException extends DomainException {
  constructor(action: string) {
    super(`Insufficient permissions to ${action}`);
  }
}

export class UserAlreadyDeletedException extends DomainException {
  constructor(userId: string) {
    super(`User is already deleted: ${userId}`);
  }
}
