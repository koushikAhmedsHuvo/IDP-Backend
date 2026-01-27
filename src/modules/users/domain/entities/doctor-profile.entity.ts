import { BaseEntity } from 'src/shared/domain/base-entity';

export interface DoctorProfileProps {
  userId: string;
  licenseNumber: string;
  specialization: string;
  qualifications: string[];
  experienceYears: number;
  consultationFee: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class DoctorProfile extends BaseEntity {
  private readonly props: DoctorProfileProps;

  private constructor(props: DoctorProfileProps, id?: string) {
    super(id);
    this.props = props;
  }

  static create(props: DoctorProfileProps, id?: string): DoctorProfile {
    return new DoctorProfile(props, id);
  }

  get userId(): string {
    return this.props.userId;
  }

  get licenseNumber(): string {
    return this.props.licenseNumber;
  }

  get specialization(): string {
    return this.props.specialization;
  }

  get qualifications(): string[] {
    return this.props.qualifications;
  }

  get experienceYears(): number {
    return this.props.experienceYears;
  }

  get consultationFee(): number {
    return this.props.consultationFee;
  }

  updateProfile(data: {
    specialization?: string;
    qualifications?: string[];
    experienceYears?: number;
    consultationFee?: number;
  }): void {
    if (data.specialization) this.props.specialization = data.specialization;
    if (data.qualifications) this.props.qualifications = data.qualifications;
    if (data.experienceYears !== undefined) this.props.experienceYears = data.experienceYears;
    if (data.consultationFee !== undefined) this.props.consultationFee = data.consultationFee;
    this.props.updatedAt = new Date();
  }
}
