import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from '../entities/vehicle.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ListIdVehicle {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}
  async execute(id: number): Promise<Vehicle | null> {
    try {
      return await this.vehicleRepository.findOne({ where: { id } });
    } catch (error) {
      console.error(error);
      return Promise.resolve(null);
    }
  }
}
