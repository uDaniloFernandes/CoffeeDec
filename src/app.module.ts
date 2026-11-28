import { Module } from '@nestjs/common';
import { CoffeeController } from './modules/coffes.controller';
import { CoffesService } from './modules/coffes.service';

@Module({
  imports: [],
  controllers: [CoffeeController],
  providers: [CoffesService],
})
export class CoffeeModule {}
