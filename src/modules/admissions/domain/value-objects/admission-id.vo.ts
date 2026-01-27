import { ValueObject } from '@shared/domain/value-object';

interface AdmissionIdProps {
  value: string;
}

export class AdmissionId extends ValueObject<AdmissionIdProps> {
  private constructor(props: AdmissionIdProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(id?: string): AdmissionId {
    return new AdmissionId({ value: id || this.generate() });
  }

  private static generate(): string {
    // Generate a 10-digit unique number
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    const combined = (timestamp + random).toString().slice(-10);
    // Ensure 10 digits, pad if necessary
    return combined.padStart(10, '0');
  }

  public static fromString(id: string): AdmissionId {
    if (!id || id.length !== 10 || !/^\d{10}$/.test(id)) {
      throw new Error('Admission ID must be a 10-digit number');
    }
    return new AdmissionId({ value: id });
  }

  toString(): string {
    return this.value;
  }
}