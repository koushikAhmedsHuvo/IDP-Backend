import { BaseEntity } from '@shared/domain/base-entity';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { Specialization } from '../value-objects/specialization.vo';

export interface DoctorProps {
  id: string;
  licenseNumber: string;
  firstName: string;
  lastName: string;
  email: Email;
  phone: Phone;
  specialization: Specialization;
  qualifications: string[];
  experienceYears: number;
  consultationFee: number;
  isAvailable: boolean;
}

export class Doctor extends BaseEntity {
  private props: DoctorProps;

  private constructor(props: DoctorProps) {
    super(props.id);
    this.props = props;
  }

  public static create(props: Omit<DoctorProps, 'id'>): Doctor {
    const id = undefined as unknown as string;
    return new Doctor({
      ...props,
      id,
    });
  }

  public static reconstitute(props: DoctorProps): Doctor {
    return new Doctor(props);
  }

  get fullName(): string {
    return `Dr. ${this.props.firstName} ${this.props.lastName}`;
  }

  get licenseNumber(): string {
    return this.props.licenseNumber;
  }

  get specialization(): Specialization {
    return this.props.specialization;
  }

  get consultationFee(): number {
    return this.props.consultationFee;
  }

  get isAvailable(): boolean {
    return this.props.isAvailable;
  }
}
