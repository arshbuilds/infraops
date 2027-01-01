import { Module } from '@nestjs/common';
import { ModelsService } from './models.service.js';
import { ModelsController } from './models.controller.js';
import { RuntimeModule } from '../runtime/runtime.module.js';

@Module({
  imports: [RuntimeModule],
  controllers: [ModelsController],
  providers: [ModelsService],
})
export class ModelsModule {}
