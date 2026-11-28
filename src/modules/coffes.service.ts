import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();


export interface Coffee {
  nome: string;
  tipo: string;
  id: number;
  descricao: string;
  preco: number;
  tags: string[];
  quantidade: number;
  create_date: Date;
}

const coffees: Coffee[] = [
  {
    nome: 'Espresso',
    tipo: 'forte',
    id: 1,
    descricao: 'Café forte e concentrado.',
    preco: 4.5,
    quantidade: 10,
    tags: ['clássico', 'rápido'],
    create_date: new Date('2025-05-30T23:12:06.339Z'),
  },
  {
    nome: 'Mocha',
    tipo: 'doce',
    quantidade: 5,
    preco: 7.0,
    descricao: 'Café forte e concentrado.',
    id: 4,
    tags: ['chocolate', 'doce'],
    create_date: new Date('2025-04-20T23:12:06.339Z'),
  },
];

@Injectable()
export class CoffesService {
  getHello(): string {
    return 'Hello World!';
  }

  getCoffees(): Coffee[] {
    return coffees;
  }

  getCoffeeDisc(id: number): Coffee {
    const coffee = coffees.find((c) => c.id === id);
    if (!coffee) {
      throw new NotFoundException(`Café com ID ${id} não encontrado`);
    }
    return coffee;
  }

  async function postCoffeeCreate(newCoffee: Coffee): Promise<Coffee> {
  const cafeCriado = await prisma.coffee.create({
    data: {
      nome: newCoffee.nome,
      tipo: newCoffee.tipo,
      descricao: newCoffee.descricao,
      preco: newCoffee.preco,
      tags: newCoffee.tags,
      quantidade: newCoffee.quantidade,
      create_date: newCoffee.create_date,
    },
  });

  return cafeCriado;
}

  getfilterCoffee(start_date: Date, end_date: Date): Coffee[] {
    const coffees_list = coffees.filter(
      (coffee) =>
        coffee.create_date.getTime() >= start_date.getTime() &&
        coffee.create_date.getTime() <= end_date.getTime(),
    );
    return coffees_list;
  }
}
