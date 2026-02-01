import { BaseEntity } from 'src/shared/domain/base-entity';
import { Email } from 'src/shared/domain/value-objects/email.vo';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  WARD_BOY = 'WARD_BOY',
  PATIENT = 'PATIENT',
}

export interface UserProps {
  email: Email;
  phoneNumber: Phone;
  password: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  isActive: boolean;
  lastLoginAt?: Date;
  deletedAt?: Date;
  createdBy?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User extends BaseEntity {
  private readonly props: UserProps;

  private constructor(props: UserProps, id?: string) {
    super(id);
    this.props = props;
  }

  static create(props: UserProps, id?: string): User {
    return new User(props, id);
  }

  get email(): Email {
    return this.props.email;
  }

  get phoneNumber(): Phone {
    return this.props.phoneNumber;
  }

  get password(): string {
    return this.props.password;
  }

  get role(): UserRole {
    return this.props.role;
  }

  get firstName(): string {
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get lastLoginAt(): Date | undefined {
    return this.props.lastLoginAt;
  }

  get deletedAt(): Date | undefined {
    return this.props.deletedAt;
  }

  get createdBy(): string | undefined {
    return this.props.createdBy;
  }

  get isDeleted(): boolean {
    return !!this.props.deletedAt;
  }

  activate(): void {
    this.props.isActive = true;
    this.props.updatedAt = new Date();
  }

  deactivate(): void {
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  updateLastLogin(): void {
    this.props.lastLoginAt = new Date();
    this.props.updatedAt = new Date();
  }

  updateProfile(firstName?: string, lastName?: string, phoneNumber?: Phone): void {
    if (firstName) this.props.firstName = firstName;
    if (lastName) this.props.lastName = lastName;
    if (phoneNumber) this.props.phoneNumber = phoneNumber;
    this.props.updatedAt = new Date();
  }

  updatePassword(newPassword: string): void {
    (this.props as any).password = newPassword;
    this.props.updatedAt = new Date();
  }

  canCreateAdmin(): boolean {
    return this.role === UserRole.SUPER_ADMIN;
  }

  canManageUsers(): boolean {
    return this.role === UserRole.SUPER_ADMIN || this.role === UserRole.ADMIN;
  }

  isSuperAdmin(): boolean {
    return this.role === UserRole.SUPER_ADMIN;
  }

  isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }

  isDoctor(): boolean {
    return this.role === UserRole.DOCTOR;
  }

  isPatient(): boolean {
    return this.role === UserRole.PATIENT;
  }
}
