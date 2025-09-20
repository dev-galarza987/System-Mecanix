import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from '../entities/vehicle.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ListAllVehicle {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}
  async execute(): Promise<Vehicle[]> {
    try {
      return await this.vehicleRepository.find();
    } catch (error) {
      console.error(error);
      return [];
    }
  }
}
