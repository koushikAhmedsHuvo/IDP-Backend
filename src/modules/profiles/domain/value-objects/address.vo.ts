import { ValueObject } from 'src/shared/domain/value-object';

interface AddressProps {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
}

export class Address extends ValueObject<AddressProps> {
  private constructor(props: AddressProps) {
    super(props);
  }

  static create(props: AddressProps): Address {
    if (!props.street?.trim()) {
      throw new Error('Street is required');
    }
    if (!props.city?.trim()) {
      throw new Error('City is required');
    }
    if (!props.state?.trim()) {
      throw new Error('State is required');
    }
    if (!props.country?.trim()) {
      throw new Error('Country is required');
    }
    if (!props.zipCode?.trim()) {
      throw new Error('Zip code is required');
    }

    return new Address({
      street: props.street.trim(),
      city: props.city.trim(),
      state: props.state.trim(),
      country: props.country.trim(),
      zipCode: props.zipCode.trim(),
    });
  }

  get street(): string {
    return this.props.street;
  }

  get city(): string {
    return this.props.city;
  }

  get state(): string {
    return this.props.state;
  }

  get country(): string {
    return this.props.country;
  }

  get zipCode(): string {
    return this.props.zipCode;
  }

  get fullAddress(): string {
    return `${this.street}, ${this.city}, ${this.state}, ${this.country} - ${this.zipCode}`;
  }

  toJSON(): AddressProps {
    return {
      street: this.street,
      city: this.city,
      state: this.state,
      country: this.country,
      zipCode: this.zipCode,
    };
  }
}
