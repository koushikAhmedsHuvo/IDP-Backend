import { BaseEntity } from '@shared/domain/base-entity';
import { Money } from '../value-objects/money.vo';

export enum InvoiceStatus {
  PENDING = 'PENDING',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export interface InvoiceProps {
  id: string;
  invoiceNumber: string;
  patientId: string;
  totalAmount: Money;
  taxAmount: Money;
  discountAmount: Money;
  netAmount: Money;
  status: InvoiceStatus;
  issuedAt: Date;
  dueAt: Date;
}

export class Invoice extends BaseEntity {
  private props: InvoiceProps;

  private constructor(props: InvoiceProps) {
    super(props.id);
    this.props = props;
  }

  public static create(props: Omit<InvoiceProps, 'id' | 'invoiceNumber' | 'status'>): Invoice {
    const id = undefined as unknown as string;
    return new Invoice({
      ...props,
      id,
      invoiceNumber: this.generateInvoiceNumber(),
      status: InvoiceStatus.PENDING,
    });
  }

  public static reconstitute(props: InvoiceProps): Invoice {
    return new Invoice(props);
  }

  private static generateInvoiceNumber(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 7);
    return `INV-${timestamp}${random}`.toUpperCase();
  }

  get invoiceNumber(): string {
    return this.props.invoiceNumber;
  }

  get status(): InvoiceStatus {
    return this.props.status;
  }

  get netAmount(): Money {
    return this.props.netAmount;
  }

  public markAsPaid(): void {
    this.props.status = InvoiceStatus.PAID;
    this.touch();
  }

  public cancel(): void {
    if (this.props.status === InvoiceStatus.PAID) {
      throw new Error('Cannot cancel paid invoice');
    }
    this.props.status = InvoiceStatus.CANCELLED;
    this.touch();
  }
}
