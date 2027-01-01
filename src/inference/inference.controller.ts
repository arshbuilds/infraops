import {
  Body,
  Controller,
  Get,
  Inject,
  type MessageEvent,
  Post,
  Query,
  Sse,
} from '@nestjs/common';
import { InferenceService } from './inference.service.js';
import { GenerateInferenceDto } from './dto/generate-inference.dto.js';
import { Observable } from 'rxjs';
import { RuntimeHealthInterface } from '../runtime/interfaces/inference-runtime.interface.js';

@Controller('inference')
export class InferenceController {
  constructor(
    @Inject(InferenceService)
    private readonly service: InferenceService,
  ) {}

  @Post('generate')
  async generate(@Body() body: GenerateInferenceDto) {
    return this.service.generate(body.model, body.prompt);
  }

  @Sse('generate-stream')
  generateStream(
    @Query('model') model: string,
    @Query('prompt') prompt: string,
  ): Observable<MessageEvent> {
    return this.service.generateStream(model, prompt);
  }

  @Get('health')
  healthCheck(): Promise<RuntimeHealthInterface> {
    return this.service.healthCheck();
  }
}
