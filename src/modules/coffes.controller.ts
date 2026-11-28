import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CoffesService, Coffee,  } from './coffes.service';
import { CoffeeDto } from './coffesDto';

@Controller()
export class CoffeeController {
  constructor(private readonly coffesService: CoffesService) {}

  @Get()
  getHello(): string {
    return this.coffesService.getHello();
  }

  @Get('coffees')
  getCoffees(): Coffee[] {
    return this.coffesService.getCoffees();
  }

  @Get(':id/detalhes')
  getCoffeeDisc(@Param('id') id: string): Coffee {
    return this.coffesService.getCoffeeDisc(Number(id));
  }

  @Post('coffee-create')
  postCoffeeCreate(): Coffee {
    const newCoffee: Coffee = {
      nome: 'Espresso-2',
      tipo: 'forte',
      id: 5,
      descricao: 'Café forte e concentrado.',
      preco: 4.5,
      quantidade: 10,
      tags: ['clássico', 'rápido'],
      create_date: new Date(new Date('2025-01-30T23:12:06.339Z'))
    };
    return this.coffesService.postCoffeeCreate(newCoffee);
  }

  @Get('/:id/coffee-querry-all')
  coffeeQuerryAll(@Query() coffee: CoffeeDto, @Param() id: string) {
    console.log(coffee, id);
  }

  @Get('/filterCoffee')
  getfilterCoffee(@Query() date: CoffeeDto) {
    const startDate = new Date(date.start_date);
    const endDate = new Date(date.end_date);

    console.log('Filtro:', startDate, endDate);
    return this.coffesService.getfilterCoffee(startDate, endDate);
  }
}
