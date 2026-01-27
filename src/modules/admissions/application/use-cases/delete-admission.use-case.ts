import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { IUseCase } from '@shared/application/interfaces/use-case.interface';
import { IAdmissionRepository, ADMISSION_REPOSITORY } from '../../domain/repositories/admission.repository.interface';
import { AdmissionId } from '../../domain/value-objects/admission-id.vo';

export interface DeleteAdmissionRequest {
  admissionId: string;
}

export interface DeleteAdmissionResponse {
  success: boolean;
}

@Injectable()
export class DeleteAdmissionUseCase implements IUseCase<DeleteAdmissionRequest, DeleteAdmissionResponse> {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepository: IAdmissionRepository,
  ) {}

  async execute(request: DeleteAdmissionRequest): Promise<DeleteAdmissionResponse> {
    const admission = await this.admissionRepository.findById(AdmissionId.fromString(request.admissionId));
    if (!admission) {
      throw new NotFoundException('Admission not found');
    }

    await this.admissionRepository.delete(AdmissionId.fromString(request.admissionId));

    return { success: true };
  }
}