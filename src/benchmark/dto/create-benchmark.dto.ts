import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateBenchmarkDto {
  @IsString()
  @IsNotEmpty()
  model: string;

  @IsString()
  @IsNotEmpty()
  prompt: string;

  @IsNumber()
  @Min(0)
  ttftMs: number;

  @IsNumber()
  @Min(0)
  tps: number;

  @IsInt()
  @Min(0)
  evalCount: number;

  @IsNumber()
  @Min(0)
  evalDuration: number;

  @IsNumber()
  @Min(0)
  avgItlMs: number;

  @IsNumber()
  @Min(0)
  minItlMs: number;

  @IsNumber()
  @Min(0)
  maxItlMs: number;
}
