import { Admission } from '../../domain/entities/admission.entity';
import { AdmissionResponseDto } from '../dtos/admission-response.dto';

export class AdmissionMapper {
  static toResponseDto(admission: Admission): AdmissionResponseDto {
    return {
      id: admission.admissionId.value,
      registrationNumber: admission.registrationNumber.value,
      admissionDate: admission.admissionDate.toISOString(),
      patientName: admission.patientName,
      age: admission.age,
      dateOfBirth: admission.dateOfBirth.toISOString(),
      sex: admission.sex.value,
      address: {
        street: admission.address.street,
        city: admission.address.city,
        state: admission.address.state,
        zipCode: admission.address.zipCode,
        country: admission.address.country,
      },
      mobile: admission.mobile.value,
      nidNumber: admission.nidNumber,
      nidImageFront: admission.nidImageFront,
      nidImageBack: admission.nidImageBack,
      createdAt: new Date().toISOString(), // Add timestamps to entity if needed
      updatedAt: new Date().toISOString(),
    };
  }

  static toResponseDtoList(admissions: Admission[]): AdmissionResponseDto[] {
    return admissions.map(admission => this.toResponseDto(admission));
  }
}
