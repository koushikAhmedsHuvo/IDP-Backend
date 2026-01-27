import { BaseEntity } from '@shared/domain/base-entity';
import { AdmissionId } from '../value-objects/admission-id.vo';
import { RegistrationNumber } from '../value-objects/registration-number.vo';
import { Sex } from '../value-objects/sex.vo';
import { Address } from '@shared/domain/value-objects/address.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';

export interface AdmissionProps {
  id: AdmissionId;
  registrationNumber: RegistrationNumber;
  admissionDate: Date;
  patientName: string;
  age: number;
  dateOfBirth: Date;
  sex: Sex;
  address: Address;
  mobile: Phone;
  nidNumber?: string;
  nidImageFront?: string;
  nidImageBack?: string;
}

export class Admission extends BaseEntity {
  private props: AdmissionProps;

  private constructor(props: AdmissionProps) {
    super(props.id.value);
    this.props = props;
  }

  public static create(props: Omit<AdmissionProps, 'id'>): Admission {
    const admission = new Admission({
      ...props,
      id: AdmissionId.create(),
    });

    return admission;
  }

  public static reconstitute(props: AdmissionProps): Admission {
    return new Admission(props);
  }

  // Getters
  get admissionId(): AdmissionId {
    return this.props.id;
  }

  get registrationNumber(): RegistrationNumber {
    return this.props.registrationNumber;
  }

  get admissionDate(): Date {
    return this.props.admissionDate;
  }

  get patientName(): string {
    return this.props.patientName;
  }

  get age(): number {
    return this.props.age;
  }

  get dateOfBirth(): Date {
    return this.props.dateOfBirth;
  }

  get sex(): Sex {
    return this.props.sex;
  }

  get address(): Address {
    return this.props.address;
  }

  get mobile(): Phone {
    return this.props.mobile;
  }

  get nidNumber(): string | undefined {
    return this.props.nidNumber;
  }

  get nidImageFront(): string | undefined {
    return this.props.nidImageFront;
  }

  get nidImageBack(): string | undefined {
    return this.props.nidImageBack;
  }

  // Business Methods
  public updateDetails(
    patientName: string,
    age: number,
    dateOfBirth: Date,
    sex: Sex,
    address: Address,
    mobile: Phone,
    nidNumber?: string,
    nidImageFront?: string,
    nidImageBack?: string,
  ): void {
    this.props.patientName = patientName;
    this.props.age = age;
    this.props.dateOfBirth = dateOfBirth;
    this.props.sex = sex;
    this.props.address = address;
    this.props.mobile = mobile;
    if (nidNumber !== undefined) this.props.nidNumber = nidNumber;
    if (nidImageFront !== undefined) this.props.nidImageFront = nidImageFront;
    if (nidImageBack !== undefined) this.props.nidImageBack = nidImageBack;
    this.touch();
  }
}