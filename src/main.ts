import { NestFactory } from '@nestjs/core';
import { CoffeeModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(CoffeeModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
