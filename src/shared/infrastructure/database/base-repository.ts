import { IRepository } from '@shared/application/interfaces/repository.interface';

export abstract class BaseRepository<TDomain, TOrm> implements IRepository<TDomain> {
  abstract findById(id: string): Promise<TDomain | null>;
  abstract findAll(): Promise<TDomain[]>;
  abstract save(entity: TDomain): Promise<TDomain>;
  abstract update(entity: TDomain): Promise<TDomain>;
  abstract delete(id: string): Promise<void>;

  protected abstract toDomain(ormEntity: TOrm): TDomain;
  protected abstract toOrm(domainEntity: TDomain): TOrm;
}
