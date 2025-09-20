import { Injectable } from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto.js';
import { UpdateVehicleDto } from './dto/update-vehicle.dto.js';
import { CreateVehicle } from './use-cases/create-vehicle.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Vehicle } from './entities/vehicle.entity.js';
import { Repository } from 'typeorm';
import { ListAllVehicle } from './use-cases/listall-vehicle.js';
import { ListIdVehicle } from './use-cases/listid-vehicle.js';
import { UpdateVehicle } from './use-cases/update-vehicle.js';
import { DeleteVehicle } from './use-cases/delete-vehicle.js';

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

  async findAll() {
    try {
      const listAllVehicleUseCase = new ListAllVehicle(this.vehicleRepository);
      return await listAllVehicleUseCase.execute();
    } catch (error) {
      console.error(error);
      return Promise.resolve([]);
    }
  }

  async findOne(id: number): Promise<Vehicle | null> {
    try {
      const listIdVehicleUseCase = new ListIdVehicle(this.vehicleRepository);
      return await listIdVehicleUseCase.execute(id);
    } catch (error) {
      console.error(error);
      return Promise.resolve(null);
    }
  }

  async update(id: number, updateVehicle: UpdateVehicleDto) {
    try {
      const updateVehicleUseCase = new UpdateVehicle(this.vehicleRepository);
      return await updateVehicleUseCase.execute(id, updateVehicle);
    } catch (error) {
      console.error(error);
    }
  }

  async remove(id: number) {
    try {
      const deleteVehicleUseCase = new DeleteVehicle(this.vehicleRepository);
      return await deleteVehicleUseCase.execute(id);
    } catch (error) {
      console.error(error);
    }
  }
}
