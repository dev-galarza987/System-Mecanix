import 'dotenv/config';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { ClientModule } from './client/client.module.js';
import { VehicleModule } from './vehicle/vehicle.module.js';
import { ServiceModule } from './service/service.module.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { ReservateModule } from './reservate/reservate.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '192.168.100.106',
      port: 5432,
      username: 'postgres',
      password: '12413087',
      database: 'MecanixDB',
      entities: [
        dirname(fileURLToPath(import.meta.url)) +
          '/**/entities/*.entity{.ts,.js}',
      ],
      synchronize: true,
    }),
    ClientModule,
    VehicleModule,
    ServiceModule,
    ReservateModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(private dataSource: DataSource) {}

  public getDataSource(): DataSource {
    return this.dataSource;
  }
}
