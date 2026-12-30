import { Module } from '@nestjs/common';
import { OllamaAdapter } from './adapters/ollama/ollama.adapter.js';
import { INFERENCE_RUNTIME } from './runtime.constants.js';

@Module({
  providers: [
    {
      provide: INFERENCE_RUNTIME,
      useClass: OllamaAdapter,
    },
  ],
  exports: [INFERENCE_RUNTIME],
})
export class RuntimeModule {}
