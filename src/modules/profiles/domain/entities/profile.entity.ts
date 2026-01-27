import { BaseEntity } from 'src/shared/domain/base-entity';
import { Address } from '../value-objects/address.vo';
import { EmergencyContact } from '../value-objects/emergency-contact.vo';

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export enum BloodGroup {
  A_POSITIVE = 'A_POSITIVE',
  A_NEGATIVE = 'A_NEGATIVE',
  B_POSITIVE = 'B_POSITIVE',
  B_NEGATIVE = 'B_NEGATIVE',
  AB_POSITIVE = 'AB_POSITIVE',
  AB_NEGATIVE = 'AB_NEGATIVE',
  O_POSITIVE = 'O_POSITIVE',
  O_NEGATIVE = 'O_NEGATIVE',
}

export interface ProfileProps {
  userId: string;
  avatar?: string;
  bio?: string;
  dateOfBirth?: Date;
  gender?: Gender;
  bloodGroup?: BloodGroup;
  address?: Address;
  emergencyContact?: EmergencyContact;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Profile extends BaseEntity {
  private readonly props: ProfileProps;

  private constructor(props: ProfileProps, id?: string) {
    super(id);
    this.props = props;
  }

  static create(props: ProfileProps, id?: string): Profile {
    if (!props.userId) {
      throw new Error('User ID is required');
    }

    return new Profile(
      {
        ...props,
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }

  get userId(): string {
    return this.props.userId;
  }

  get avatar(): string | undefined {
    return this.props.avatar;
  }

  get bio(): string | undefined {
    return this.props.bio;
  }

  get dateOfBirth(): Date | undefined {
    return this.props.dateOfBirth;
  }

  get gender(): Gender | undefined {
    return this.props.gender;
  }

  get bloodGroup(): BloodGroup | undefined {
    return this.props.bloodGroup;
  }

  get address(): Address | undefined {
    return this.props.address;
  }

  get emergencyContact(): EmergencyContact | undefined {
    return this.props.emergencyContact;
  }

  get createdAt(): Date {
    return this.props.createdAt!;
  }

  get updatedAt(): Date {
    return this.props.updatedAt!;
  }

  get age(): number | undefined {
    if (!this.props.dateOfBirth) return undefined;
    
    const today = new Date();
    const birthDate = new Date(this.props.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  updateAvatar(avatar: string): void {
    this.props.avatar = avatar;
    this.props.updatedAt = new Date();
  }

  updateBio(bio: string): void {
    this.props.bio = bio;
    this.props.updatedAt = new Date();
  }

  updatePersonalInfo(
    dateOfBirth?: Date,
    gender?: Gender,
    bloodGroup?: BloodGroup,
  ): void {
    if (dateOfBirth !== undefined) this.props.dateOfBirth = dateOfBirth;
    if (gender !== undefined) this.props.gender = gender;
    if (bloodGroup !== undefined) this.props.bloodGroup = bloodGroup;
    this.props.updatedAt = new Date();
  }

  updateAddress(address: Address): void {
    this.props.address = address;
    this.props.updatedAt = new Date();
  }

  updateEmergencyContact(emergencyContact: EmergencyContact): void {
    this.props.emergencyContact = emergencyContact;
    this.props.updatedAt = new Date();
  }

  update(updates: Partial<ProfileProps>): void {
    if (updates.avatar !== undefined) this.props.avatar = updates.avatar;
    if (updates.bio !== undefined) this.props.bio = updates.bio;
    if (updates.dateOfBirth !== undefined) this.props.dateOfBirth = updates.dateOfBirth;
    if (updates.gender !== undefined) this.props.gender = updates.gender;
    if (updates.bloodGroup !== undefined) this.props.bloodGroup = updates.bloodGroup;
    if (updates.address !== undefined) this.props.address = updates.address;
    if (updates.emergencyContact !== undefined) this.props.emergencyContact = updates.emergencyContact;
    this.props.updatedAt = new Date();
  }
}
