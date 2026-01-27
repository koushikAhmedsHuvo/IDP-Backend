import { ValueObject } from '@shared/domain/value-object';

interface RegistrationNumberProps {
  value: string;
}

export class RegistrationNumber extends ValueObject<RegistrationNumberProps> {
  private constructor(props: RegistrationNumberProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(registrationNumber: string): RegistrationNumber {
    if (!registrationNumber || registrationNumber.length !== 10 || !/^\d{10}$/.test(registrationNumber)) {
      throw new Error('Registration number must be a 10-digit number');
    }
    return new RegistrationNumber({ value: registrationNumber });
  }

  toString(): string {
    return this.value;
  }
}