import { BaseEntity } from '@shared/domain/base-entity';
import { Email } from '@shared/domain/value-objects/email.vo';

export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  RECEPTIONIST = 'RECEPTIONIST',
  ACCOUNTANT = 'ACCOUNTANT',
}

export interface UserProps {
  id: string;
  email: Email;
  password: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  isActive: boolean;
  lastLoginAt?: Date;
}

export class User extends BaseEntity {
  private props: UserProps;

  private constructor(props: UserProps) {
    super(props.id);
    this.props = props;
  }

  public static create(props: Omit<UserProps, 'id' | 'isActive'>): User {
    const id = undefined as unknown as string;
    return new User({
      ...props,
      id,
      isActive: true,
    });
  }

  public static reconstitute(props: UserProps): User {
    return new User(props);
  }

  get email(): Email {
    return this.props.email;
  }

  get role(): UserRole {
    return this.props.role;
  }

  get fullName(): string {
    return `${this.props.firstName} ${this.props.lastName}`;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  public activate(): void {
    this.props.isActive = true;
    this.touch();
  }

  public deactivate(): void {
    this.props.isActive = false;
    this.touch();
  }

  public updateLastLogin(): void {
    this.props.lastLoginAt = new Date();
    this.touch();
  }
}
