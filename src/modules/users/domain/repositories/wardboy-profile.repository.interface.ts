import { WardboyProfile } from '../entities/wardboy-profile.entity';

export const WARDBOY_PROFILE_REPOSITORY = 'WARDBOY_PROFILE_REPOSITORY';

export interface IWardboyProfileRepository {
  create(profile: WardboyProfile): Promise<WardboyProfile>;
  findById(id: string): Promise<WardboyProfile | null>;
  findByUserId(userId: string): Promise<WardboyProfile | null>;
  update(profile: WardboyProfile): Promise<WardboyProfile>;
  delete(id: string): Promise<void>;
}
