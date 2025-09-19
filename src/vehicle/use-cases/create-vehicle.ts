import { Vehicle } from '../entities/vehicle.entity.js';
import { Repository } from 'typeorm';
import { CreateVehicleDto } from '../dto/create-vehicle.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CreateVehicle {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}

  async execute(createVehicle: CreateVehicleDto): Promise<void> {
    try {
      const newVehicle = this.vehicleRepository.create(createVehicle);
      await this.vehicleRepository.save(newVehicle);
    } catch (error) {
      console.error(error);
    }
  }
}
