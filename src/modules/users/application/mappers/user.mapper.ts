import { User } from '../../domain/entities/user.entity';
import { DoctorProfile } from '../../domain/entities/doctor-profile.entity';
import { UserResponseDto, DoctorResponseDto } from '../dtos/user-response.dto';

export class UserMapper {
  static toResponseDto(user: User, profile?: DoctorProfile): UserResponseDto | DoctorResponseDto {
    const baseResponse: UserResponseDto = {
      id: user.id,
      email: user.email.value,
      firstName: user.firstName,
      lastName: user.lastName,
      phoneNumber: user.phoneNumber.value,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    if (profile instanceof DoctorProfile) {
      return {
        ...baseResponse,
        specialization: profile.specialization,
        licenseNumber: profile.licenseNumber,
        qualifications: profile.qualifications,
        experienceYears: profile.experienceYears,
        consultationFee: profile.consultationFee,
      } as DoctorResponseDto;
    }

    return baseResponse;
  }

  static toResponseDtoList(users: User[]): UserResponseDto[] {
    return users.map(user => this.toResponseDto(user));
  }
}
