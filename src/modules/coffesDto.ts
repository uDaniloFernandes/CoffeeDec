import { IsNumber, IsString, IsArray, IsDate } from 'class-validator';

export class CoffeeDto {
  @IsNumber()
  id: number;

  @IsString()
  nome: string;

  @IsString()
  tipo: string;

  @IsString()
  descricao: string;

  @IsNumber()
  preco: number;

  @IsArray()
  tag: string[];

  @IsNumber()
  quantidade: number;

  @IsString()
  start_date: string;

  @IsString()
  end_date: string;
}
