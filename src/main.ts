import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import morgan from 'morgan';
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix('api/' + process.env.API_VERSION);
  app.use(morgan('dev'));
  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Server listening on  http://127.0.0.1:${process.env.PORT ?? 3000}/api/${process.env.API_VERSION}`,
  );
}
void bootstrap();
