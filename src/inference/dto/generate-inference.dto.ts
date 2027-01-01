import { IsEmpty, IsNotEmpty, IsString } from 'class-validator';
export class GenerateInferenceDto {
  @IsNotEmpty()
  @IsString()
  model: string;

  @IsNotEmpty()
  @IsString()
  prompt: string;
}
