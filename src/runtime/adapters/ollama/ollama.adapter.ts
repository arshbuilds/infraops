import {
  InferenceRuntimeInterface,
  RunningRuntimeModelInterface,
  RuntimeModelInterface,
} from '../../interfaces/inference-runtime.interface.js';

export class OllamaAdapter implements InferenceRuntimeInterface {
  constructor() {}

  async listModels(): Promise<RuntimeModelInterface[]> {
    const response = await fetch('http://localhost:11434/api/tags');
    if (!response.ok) {
      throw new Error(`Ollama returned ${response.status} status code.`);
    }

    const rawData = await response.json();
    const data: Array<RuntimeModelInterface> = rawData.models.map(
      (model: any) => {
        return {
          name: model.name,
          size: model.size,
          quantization: model.details.quantization_level,
        };
      },
    );

    return data;
  }

  async generate(modelName: string, prompt: string): Promise<string> {
    const payload = {
      model: 'qwen2.5:1.5b',
      prompt: 'Explain what an inference engine does.',
      stream: false,
    };

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const result = await response.json();

    return result.response;
  }

  async listRunningModels(): Promise<RunningRuntimeModelInterface[]> {
    const response = await fetch('http://localhost:11434/api/ps');
    if (!response.ok) {
      throw new Error(`Ollama returned ${response.status} status code.`);
    }

    const rawData = await response.json();
    const data: Array<RunningRuntimeModelInterface> = rawData.models.map(
      (model: any) => {
        return {
          name: model.name,
          size: model.size,
          quantization: model.details.quantization_level,
          sizeVram: model.size_vram,
          contextLength: model.details.context_length,
          expiresAt: model.expires_at,
        };
      },
    );

    return data;
  }
}
