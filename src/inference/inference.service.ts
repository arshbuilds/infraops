import { Inject, Injectable, MessageEvent } from '@nestjs/common';
import { INFERENCE_RUNTIME } from '../runtime/runtime.constants.js';
import type {
  InferenceRuntimeInterface,
  RuntimeHealthInterface,
} from '../runtime/interfaces/inference-runtime.interface.js';
import { Observable } from 'rxjs';

@Injectable()
export class InferenceService {
  constructor(
    @Inject(INFERENCE_RUNTIME)
    private readonly runtime: InferenceRuntimeInterface,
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
          for await (const chunk of this.runtime.generateStream(
            model,
            prompt,
          )) {
            if (chunk.type === 'token') {
              if (isFirstToken) {
                const firstTokenTime = performance.now();
                lastTokenTime = firstTokenTime;
                const ttftMs = firstTokenTime - reqStart;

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
                chunk.evalCount / (chunk.evalDuration / 1_000_000_000);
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
