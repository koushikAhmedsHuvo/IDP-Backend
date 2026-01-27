import { Admission } from '../../domain/entities/admission.entity';
import { AdmissionId } from '../../domain/value-objects/admission-id.vo';
import { RegistrationNumber } from '../../domain/value-objects/registration-number.vo';
import { Sex, SexType } from '../../domain/value-objects/sex.vo';
import { Address } from '@shared/domain/value-objects/address.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';

export class AdmissionMapper {
  static toPersistence(admission: Admission): any {
    return {
      patientId: admission.admissionId.value,
      registrationNumber: admission.registrationNumber.value,
      admissionDate: admission.admissionDate,
      patientName: admission.patientName,
      age: admission.age,
      dateOfBirth: admission.dateOfBirth,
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
      createdAt: admission.createdAt,
      updatedAt: admission.updatedAt,
    };
  }

  static toDomain(prismaAdmission: any): Admission {
    return Admission.reconstitute({
      id: AdmissionId.fromString(prismaAdmission.patientId),
      registrationNumber: RegistrationNumber.create(prismaAdmission.registrationNumber),
      admissionDate: prismaAdmission.admissionDate,
      patientName: prismaAdmission.patientName,
      age: prismaAdmission.age,
      dateOfBirth: prismaAdmission.dateOfBirth,
      sex: Sex.fromString(prismaAdmission.sex),
      address: Address.create(prismaAdmission.address),
      mobile: Phone.create(prismaAdmission.mobile),
      nidNumber: prismaAdmission.nidNumber,
      nidImageFront: prismaAdmission.nidImageFront,
      nidImageBack: prismaAdmission.nidImageBack,
    });
  }
}