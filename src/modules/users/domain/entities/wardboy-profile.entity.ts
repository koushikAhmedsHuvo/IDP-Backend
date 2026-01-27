import { BaseEntity } from 'src/shared/domain/base-entity';

export interface WardboyProfileProps {
  userId: string;
  assignedWard?: string;
  duties?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class WardboyProfile extends BaseEntity {
  private readonly props: WardboyProfileProps;

  private constructor(props: WardboyProfileProps, id?: string) {
    super(id);
    this.props = props;
  }

  static create(props: WardboyProfileProps, id?: string): WardboyProfile {
    return new WardboyProfile(props, id);
  }

  get userId(): string {
    return this.props.userId;
  }

  get assignedWard(): string | undefined {
    return this.props.assignedWard;
  }

  get duties(): string[] | undefined {
    return this.props.duties;
  }

  updateProfile(data: { assignedWard?: string; duties?: string[] }): void {
    if (data.assignedWard !== undefined) this.props.assignedWard = data.assignedWard;
    if (data.duties !== undefined) this.props.duties = data.duties;
    this.props.updatedAt = new Date();
  }
}
