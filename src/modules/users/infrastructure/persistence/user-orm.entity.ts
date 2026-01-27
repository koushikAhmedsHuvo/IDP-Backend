import { UserRole } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export interface UserOrmEntity {
  id: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: UserRole;
  firstName: string | null;
  lastName: string | null;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  createdBy: string | null;
}

export interface DoctorProfileOrmEntity {
  id: string;
  userId: string;
  licenseNumber: string;
  specialization: string;
  qualifications: string[];
  experienceYears: number;
  consultationFee: Decimal;
  createdAt: Date;
  updatedAt: Date;
}

export interface WardboyProfileOrmEntity {
  id: string;
  userId: string;
  assignedWard: string | null;
  duties: string[];
  createdAt: Date;
  updatedAt: Date;
}
