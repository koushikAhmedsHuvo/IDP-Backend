import { Injectable } from '@nestjs/common';
import { Appointment } from '../entities/appointment.entity';

@Injectable()
export class AppointmentSchedulingService {
  async checkAvailability(
    doctorId: string,
    scheduledAt: Date,
    duration: number,
  ): Promise<boolean> {
    // Implement availability checking logic
    return true;
  }

  async validateAppointmentTime(scheduledAt: Date): Promise<boolean> {
    const now = new Date();
    if (scheduledAt <= now) {
      throw new Error('Appointment time must be in the future');
    }
    return true;
  }
}
