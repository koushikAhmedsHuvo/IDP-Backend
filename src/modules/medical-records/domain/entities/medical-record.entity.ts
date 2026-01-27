import { BaseEntity } from '@shared/domain/base-entity';

export interface MedicalRecordProps {
  id: string;
  recordNumber: string;
  patientId: string;
  appointmentId: string;
  chiefComplaint: string;
  vitalSigns: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    weight: number;
    height: number;
  };
  examinationNotes: string;
}

export class MedicalRecord extends BaseEntity {
  private props: MedicalRecordProps;

  private constructor(props: MedicalRecordProps) {
    super(props.id);
    this.props = props;
  }

  public static create(props: Omit<MedicalRecordProps, 'id' | 'recordNumber'>): MedicalRecord {
    const id = undefined as unknown as string;
    return new MedicalRecord({
      ...props,
      id,
      recordNumber: this.generateRecordNumber(),
    });
  }

  public static reconstitute(props: MedicalRecordProps): MedicalRecord {
    return new MedicalRecord(props);
  }

  private static generateRecordNumber(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    return `MED-${timestamp}${random}`.toUpperCase();
  }

  get recordNumber(): string {
    return this.props.recordNumber;
  }

  get patientId(): string {
    return this.props.patientId;
  }
}
