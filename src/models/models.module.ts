import { Module } from '@nestjs/common';
import { ModelsService } from './models.service.js';
import { ModelsController } from './models.controller.js';

@Module({
  providers: [ModelsService],
  controllers: [ModelsController]
})
export class ModelsModule {}
