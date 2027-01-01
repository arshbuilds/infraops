export interface RuntimeModelInterface {
  name: string;
  size: number;
  quantization: string;
}
export interface RunningRuntimeModelInterface extends RuntimeModelInterface {
  sizeVram: number;
  contextLength: number;
  expiresAt: string;
}

export interface RuntimeHealthInterface {
  status: 'healthy' | 'unhealthy';
  runtime: string;
  latencyMs: number;
}

export type StreamEventType =
  | {
      type: 'token';
      token: string;
    }
  | {
      type: 'done';
      evalCount: number;
      evalDuration: number;
    };

export interface InferenceRuntimeInterface {
  listModels(): Promise<RuntimeModelInterface[]>;
  listRunningModels(): Promise<RunningRuntimeModelInterface[]>;
  generate(modelName: string, prompt: string): Promise<string>;
  generateStream(
    modelName: string,
    prompt: string,
  ): AsyncIterable<StreamEventType>;
  healthCheck(): Promise<RuntimeHealthInterface>;
}
