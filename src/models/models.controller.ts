import { Controller, Get, Param } from '@nestjs/common';
import { ModelsService } from './models.service.js';

@Controller('models')
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Get()
  async listModels() {
    return await this.modelsService.listModels();
  }

  @Get('/running')
  async listRunningModels() {
    return await this.modelsService.listRunningModels();
  }

  @Get(':name')
  async getOneModel(@Param('name') name: string) {
    return await this.modelsService.getOneModel(name);
  }
}
