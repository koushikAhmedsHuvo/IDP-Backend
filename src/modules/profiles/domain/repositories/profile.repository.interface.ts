import { Profile } from '../entities/profile.entity';

export interface IProfileRepository {
  create(profile: Profile): Promise<Profile>;
  findById(id: string): Promise<Profile | null>;
  findByUserId(userId: string): Promise<Profile | null>;
  update(profile: Profile): Promise<Profile>;
  delete(id: string): Promise<void>;
  existsByUserId(userId: string): Promise<boolean>;
}

export const PROFILE_REPOSITORY = Symbol('IProfileRepository');
