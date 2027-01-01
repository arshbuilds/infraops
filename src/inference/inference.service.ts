import { Inject, Injectable, MessageEvent } from '@nestjs/common';
import { INFERENCE_RUNTIME } from '../runtime/runtime.constants.js';
import type {
  InferenceRuntimeInterface,
  RuntimeHealthInterface,
} from '../runtime/interfaces/inference-runtime.interface.js';
import { Observable } from 'rxjs';
import { BenchmarkService } from '../benchmark/benchmark.service.js';

@Injectable()
export class InferenceService {
  constructor(
    @Inject(INFERENCE_RUNTIME)
    private readonly runtime: InferenceRuntimeInterface,
    private readonly benchmark: BenchmarkService,
  ) {}

  async generate(model: string, prompt: string) {
    const response = await this.runtime.generate(model, prompt);
    return {
      model,
      response,
    };
  }

  generateStream(model: string, prompt: string): Observable<MessageEvent> {
    return new Observable<MessageEvent>((subscriber) => {
      (async () => {
        try {
          const reqStart = performance.now();
          let isFirstToken = true;
          let lastTokenTime = 0;
          const itlMeasurements: Array<number> = [];
          let ttftMs = 0;
          for await (const chunk of this.runtime.generateStream(
            model,
            prompt,
          )) {
            if (chunk.type === 'token') {
              if (isFirstToken) {
                const firstTokenTime = performance.now();
                lastTokenTime = firstTokenTime;
                ttftMs = firstTokenTime - reqStart;

                subscriber.next({
                  data: {
                    token: chunk.token,
                    ttftMs,
                  },
                });
                isFirstToken = false;
              } else {
                const currentTokenTime = performance.now();
                const itlMs = currentTokenTime - lastTokenTime;
                itlMeasurements.push(itlMs);
                subscriber.next({
                  data: {
                    token: chunk.token,
                    itlMs,
                  },
                });

                lastTokenTime = currentTokenTime;
              }
            } else if (chunk.type === 'done') {
              const tps =
                chunk.evalDuration > 0
                  ? chunk.evalCount / (chunk.evalDuration / 1_000_000_000)
                  : 0;

              const avgItlMs =
                itlMeasurements.length > 0
                  ? itlMeasurements.reduce((sum, value) => sum + value, 0) /
                    itlMeasurements.length
                  : 0;

              const minItlMs =
                itlMeasurements.length > 0 ? Math.min(...itlMeasurements) : 0;

              const maxItlMs =
                itlMeasurements.length > 0 ? Math.max(...itlMeasurements) : 0;

              await this.benchmark.create({
                model: model,
                prompt: prompt,
                ttftMs: ttftMs,
                tps,
                evalCount: chunk.evalCount,
                evalDuration: chunk.evalDuration,
                avgItlMs,
                minItlMs,
                maxItlMs,
              });

              subscriber.next({
                data: {
                  type: 'done',
                  evalCount: chunk.evalCount,
                  evalDuration: chunk.evalDuration,
                  tps,
                },
              });
            }
          }
          subscriber.complete();
        } catch (error) {
          subscriber.error(error);
        }
      })();
    });
  }

  healthCheck(): Promise<RuntimeHealthInterface> {
    return this.runtime.healthCheck();
  }
}
