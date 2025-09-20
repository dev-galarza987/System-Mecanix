import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from '../entities/vehicle.entity.js';
import { Repository } from 'typeorm';
import { UpdateVehicleDto } from '../dto/update-vehicle.dto.js';

@Injectable()
export class UpdateVehicle {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}

  async execute(id: number, updateVehicle: UpdateVehicleDto): Promise<void> {
    try {
      await this.vehicleRepository.update({ id }, updateVehicle);
    } catch (error) {
      console.error(error);
      console.log(error);
    }
  }
}
