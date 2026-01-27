import { ValueObject } from 'src/shared/domain/value-object';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';

interface EmergencyContactProps {
  name: string;
  phoneNumber: Phone;
  relationship: string;
}

export class EmergencyContact extends ValueObject<EmergencyContactProps> {
  private constructor(props: EmergencyContactProps) {
    super(props);
  }

  static create(name: string, phoneNumber: string, relationship: string): EmergencyContact {
    if (!name?.trim()) {
      throw new Error('Emergency contact name is required');
    }
    if (!relationship?.trim()) {
      throw new Error('Emergency contact relationship is required');
    }

    const phone = Phone.create(phoneNumber);

    return new EmergencyContact({
      name: name.trim(),
      phoneNumber: phone,
      relationship: relationship.trim(),
    });
  }

  get name(): string {
    return this.props.name;
  }

  get phoneNumber(): Phone {
    return this.props.phoneNumber;
  }

  get relationship(): string {
    return this.props.relationship;
  }

  toJSON(): { name: string; phoneNumber: string; relationship: string } {
    return {
      name: this.name,
      phoneNumber: this.phoneNumber.value,
      relationship: this.relationship,
    };
  }
}
