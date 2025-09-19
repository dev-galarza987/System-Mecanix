import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto.js';
import { UpdateServiceDto } from './dto/update-service.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Service } from './entities/service.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ServiceService {
  constructor(
    @InjectRepository(Service) private serviceRepository: Repository<Service>,
  ) {}

  async create(createService: CreateServiceDto): Promise<HttpStatus> {
    try {
      const newService = this.serviceRepository.create(createService);
      await this.serviceRepository.save(newService);
      return HttpStatus.CREATED;
    } catch (error) {
      console.error(error);
      return HttpStatus.BAD_REQUEST;
    }
  }

  async findAll(): Promise<
    { services: Service[]; status: HttpStatus } | undefined
  > {
    try {
      const services = await this.serviceRepository.find();
      return { services, status: HttpStatus.OK };
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  async findOne(id: number): Promise<Service | null> {
    try {
      return await this.serviceRepository.findOne({ where: { id } });
    } catch (error) {
      console.error(error);
      return Promise.resolve(null);
    }
  }

  async update(
    id: number,
    updateService: UpdateServiceDto,
  ): Promise<HttpStatus | undefined> {
    try {
      await this.serviceRepository.update(id, updateService);
      return HttpStatus.NO_CONTENT;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  async remove(id: number): Promise<HttpStatus | undefined> {
    try {
      await this.serviceRepository.delete(id);
      return HttpStatus.NO_CONTENT;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }
}
