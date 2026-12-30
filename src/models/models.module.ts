import { Module } from '@nestjs/common';
import { ModelsService } from './models.service.js';
import { ModelsController } from './models.controller.js';
import { RuntimeModule } from '../runtime/runtime.module.js';

@Module({
  imports: [RuntimeModule],
  providers: [ModelsService],
  controllers: [ModelsController],
})
export class ModelsModule {}
