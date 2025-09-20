import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { VehicleService } from './vehicle.service.js';
import { CreateVehicleDto } from './dto/create-vehicle.dto.js';
import { CreateVehicle } from './use-cases/create-vehicle.js';
import { ListAllVehicle } from './use-cases/listall-vehicle.js';
import { ListIdVehicle } from './use-cases/listid-vehicle.js';
import { UpdateVehicleDto } from './dto/update-vehicle.dto.js';
import { UpdateVehicle } from './use-cases/update-vehicle.js';
import { DeleteVehicle } from './use-cases/delete-vehicle.js';

@Controller('vehicle/')
export class VehicleController {
  constructor(
    private readonly vehicleService: VehicleService,
    private readonly createVehicleUseCase: CreateVehicle,
    private readonly listAllVehicleUseCase: ListAllVehicle,
    private readonly listIdVehicleUseCase: ListIdVehicle,
    private readonly updateVehicleUseCase: UpdateVehicle,
    private readonly deleteVehicleUseCase: DeleteVehicle,
  ) {}

  @Post('/create')
  create(@Body() createVehicle: CreateVehicleDto) {
    return this.createVehicleUseCase.execute(createVehicle);
  }

  @Get()
  findAll() {
    return this.listAllVehicleUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.listIdVehicleUseCase.execute(id);
  }

  @Patch(':id/update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVehicle: UpdateVehicleDto,
  ) {
    return this.updateVehicleUseCase.execute(id, updateVehicle);
  }

  @Delete(':id/delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteVehicleUseCase.execute(id);
  }
}
