import { ValueObject } from '@shared/domain/value-object';

interface SpecializationProps {
  value: string;
}

export class Specialization extends ValueObject<SpecializationProps> {
  private constructor(props: SpecializationProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(specialization: string): Specialization {
    if (!specialization || specialization.trim().length === 0) {
      throw new Error('Specialization cannot be empty');
    }
    return new Specialization({ value: specialization.trim() });
  }

  toString(): string {
    return this.value;
  }
}
