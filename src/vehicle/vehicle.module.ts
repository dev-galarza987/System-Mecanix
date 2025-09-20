import { Module } from '@nestjs/common';
import { VehicleService } from './vehicle.service.js';
import { VehicleController } from './vehicle.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vehicle } from './entities/vehicle.entity.js';
import { CreateVehicle } from './use-cases/create-vehicle.js';
import { ListAllVehicle } from './use-cases/listall-vehicle.js';
import { ListIdVehicle } from './use-cases/listid-vehicle.js';
import { UpdateVehicle } from './use-cases/update-vehicle.js';
import { DeleteVehicle } from './use-cases/delete-vehicle.js';

@Module({
  imports: [TypeOrmModule.forFeature([Vehicle])],
  controllers: [VehicleController],
  providers: [
    VehicleService,
    CreateVehicle,
    ListAllVehicle,
    ListIdVehicle,
    UpdateVehicle,
    DeleteVehicle,
  ],
})
export class VehicleModule {}
