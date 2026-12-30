import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { INFERENCE_RUNTIME } from '../runtime/runtime.constants.js';
import { OllamaAdapter } from '../runtime/adapters/ollama/ollama.adapter.js';

@Injectable()
export class ModelsService {
  constructor(
    @Inject(INFERENCE_RUNTIME) private readonly runtime: OllamaAdapter,
  ) {}

  async listModels() {
    return await this.runtime.listModels();
  }

  async listRunningModels() {
    return await this.runtime.listRunningModels();
  }

  async getOneModel(name: string) {
    const models = await this.listModels();
    const model = models.find((m) => m.name === name);
    if (!model) {
      throw new NotFoundException(`Model ${name} not found`);
    }
    return model;
  }
}
