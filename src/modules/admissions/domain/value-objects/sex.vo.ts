import { ValueObject } from '@shared/domain/value-object';

export enum SexType {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

interface SexProps {
  value: SexType;
}

export class Sex extends ValueObject<SexProps> {
  private constructor(props: SexProps) {
    super(props);
  }

  get value(): SexType {
    return this.props.value;
  }

  public static create(sex: SexType): Sex {
    return new Sex({ value: sex });
  }

  public static fromString(sex: string): Sex {
    const validSex = Object.values(SexType).find(s => s === sex);
    if (!validSex) {
      throw new Error('Invalid sex value');
    }
    return new Sex({ value: validSex });
  }

  toString(): string {
    return this.value;
  }
}