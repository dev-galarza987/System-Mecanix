import { Injectable } from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto.js';
// import { UpdateVehicleDto } from './dto/update-vehicle.dto.js';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Vehicle } from './entities/vehicle.entity.js';
import { CreateVehicle } from './use-cases/create-vehicle.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from './entities/vehicle.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(Vehicle) private vehicleRepository: Repository<Vehicle>,
  ) {}
  async create(createVehicle: CreateVehicleDto): Promise<void> {
    try {
      const createVehicleUseCase = new CreateVehicle(this.vehicleRepository);
      await createVehicleUseCase.execute(createVehicle);
    } catch (error) {
      console.error(error);
    }
  }

  /*async findAll(): Promise<
    { vehicles: Vehicle[]; status: HttpStatus } | undefined
  > {
    try {
      const vehicles = await this.vehicleRepository.find();
      return { vehicles, status: HttpStatus.OK };
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  async findOne(id: number): Promise<Vehicle | null> {
    try {
      return await this.vehicleRepository.findOne({ where: { id } });
    } catch (error) {
      console.error(error);
      return Promise.resolve(null);
    }
  }

  async update(
    id: number,
    updateVehicle: UpdateVehicleDto,
  ): Promise<HttpStatus | undefined> {
    try {
      await this.vehicleRepository.update(id, updateVehicle);
      return HttpStatus.NO_CONTENT;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  async remove(id: number): Promise<HttpStatus | undefined> {
    try {
      await this.vehicleRepository.delete(id);
      return HttpStatus.NO_CONTENT;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }*/
}
