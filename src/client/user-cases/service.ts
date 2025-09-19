import { InjectRepository } from '@nestjs/typeorm';
import { Client } from '../entities/client.entity.js';
import { Repository } from 'typeorm';
import { CreateClientDto } from '../dto/create-client.dto.js';

export class CreateClient {
  constructor(
    @InjectRepository(Client) private clientRepository: Repository<Client>,
  ) {}
  async create(createClient: CreateClientDto): Promise<void> {
    try {
      const newClient = this.clientRepository.create(createClient);
      await this.clientRepository.save(newClient);
    } catch (error) {
      console.error(error);
    }
  }
}
