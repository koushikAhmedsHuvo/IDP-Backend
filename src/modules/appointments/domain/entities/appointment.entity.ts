import { BaseEntity } from '@shared/domain/base-entity';

export enum AppointmentStatus {
  SCHEDULED = 'SCHEDULED',
  CONFIRMED = 'CONFIRMED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export interface AppointmentProps {
  id: string;
  appointmentNumber: string;
  patientId: string;
  doctorId: string;
  scheduledAt: Date;
  duration: number;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
}

export class Appointment extends BaseEntity {
  private props: AppointmentProps;

  private constructor(props: AppointmentProps) {
    super(props.id);
    this.props = props;
  }

  public static create(props: Omit<AppointmentProps, 'id' | 'appointmentNumber' | 'status'>): Appointment {
    const id = undefined as unknown as string;
    return new Appointment({
      ...props,
      id,
      appointmentNumber: this.generateAppointmentNumber(),
      status: AppointmentStatus.SCHEDULED,
    });
  }

  public static reconstitute(props: AppointmentProps): Appointment {
    return new Appointment(props);
  }

  private static generateAppointmentNumber(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    return `APT-${timestamp}${random}`.toUpperCase();
  }

  get appointmentNumber(): string {
    return this.props.appointmentNumber;
  }

  get status(): AppointmentStatus {
    return this.props.status;
  }

  get scheduledAt(): Date {
    return this.props.scheduledAt;
  }

  public confirm(): void {
    if (this.props.status !== AppointmentStatus.SCHEDULED) {
      throw new Error('Only scheduled appointments can be confirmed');
    }
    this.props.status = AppointmentStatus.CONFIRMED;
    this.touch();
  }

  public cancel(): void {
    if (this.props.status === AppointmentStatus.COMPLETED) {
      throw new Error('Cannot cancel completed appointment');
    }
    this.props.status = AppointmentStatus.CANCELLED;
    this.touch();
  }

  public complete(): void {
    if (this.props.status !== AppointmentStatus.IN_PROGRESS) {
      throw new Error('Only in-progress appointments can be completed');
    }
    this.props.status = AppointmentStatus.COMPLETED;
    this.touch();
  }
}
