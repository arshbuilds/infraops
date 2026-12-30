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

export interface InferenceRuntimeInterface {
  listModels(): Promise<RuntimeModelInterface[]>;
  generate(modelName: string, prompt: string): Promise<string>;
}
