import { Module } from '@nestjs/common';
import { InferenceController } from './inference.controller.js';
import { InferenceService } from './inference.service.js';
import { RuntimeModule } from '../runtime/runtime.module.js';
import { BenchmarkModule } from '../benchmark/benchmark.module.js';

@Module({
  imports: [RuntimeModule, BenchmarkModule],
  controllers: [InferenceController],
  providers: [InferenceService],
})
export class InferenceModule {}
