import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  await app.listen(3001);
  console.log('API: http://localhost:3001/api');
  console.log('Metrics: http://localhost:3001/api/metrics');
}
bootstrap();
