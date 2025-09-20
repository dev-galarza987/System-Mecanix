import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from '../entities/vehicle.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class DeleteVehicle {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}

  async execute(id: number): Promise<void> {
    try {
      await this.vehicleRepository.delete({ id });
    } catch (error) {
      console.error(error);
      console.log(error);
    }
  }
}
