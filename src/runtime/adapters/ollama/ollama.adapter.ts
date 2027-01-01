import {
  InferenceRuntimeInterface,
  RunningRuntimeModelInterface,
  RuntimeHealthInterface,
  RuntimeModelInterface,
  StreamEventType,
} from '../../interfaces/inference-runtime.interface.js';

export class OllamaAdapter implements InferenceRuntimeInterface {
  constructor() {}

  //List all models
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

  //Generate a response
  async generate(modelName: string, prompt: string): Promise<string> {
    const payload = {
      model: modelName,
      prompt: prompt,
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

  //List running models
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

  //Generate a response with streaming
  async *generateStream(
    modelName: string,
    prompt: string,
  ): AsyncIterable<StreamEventType> {
    const payload = {
      model: modelName,
      prompt: prompt,
      stream: true,
    };

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Ollama returned ${response.status} status code.`);
    }

    if (!response.body) {
      throw new Error('Ollama returned an empty response body');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let newLineIndex = buffer.indexOf('\n');
      while (newLineIndex !== -1) {
        const line = buffer.slice(0, newLineIndex);
        buffer = buffer.slice(newLineIndex + 1);

        newLineIndex = buffer.indexOf('\n');
        const data = JSON.parse(line);

        if (data.done) {
          yield {
            type: 'done',
            evalCount: data.eval_count,
            evalDuration: data.eval_duration,
          };
        } else if (data.response) {
          yield {
            type: 'token',
            token: data.response,
          };
        }
      }
    }

    buffer += decoder.decode();

    if (buffer.trim()) {
      const data = JSON.parse(buffer);

      if (data.done) {
        yield {
          type: 'done',
          evalCount: data.eval_count,
          evalDuration: data.eval_duration,
        };
      } else if (data.response) {
        yield {
          type: 'token',
          token: data.response,
        };
      }
    }
  }

  // Health check
  async healthCheck(): Promise<RuntimeHealthInterface> {
    const start = performance.now();
    try {
      const response = await fetch('http://localhost:11434/api/tags');
      if (!response.ok) {
        return {
          status: 'unhealthy',
          runtime: 'ollama',
          latencyMs: performance.now() - start,
        };
      }
      const end = performance.now();
      const latencyMs = end - start;
      return {
        status: 'healthy',
        runtime: 'ollama',
        latencyMs,
      };
    } catch {
      const end = performance.now();
      const latencyMs = end - start;
      return {
        status: 'unhealthy',
        runtime: 'ollama',
        latencyMs,
      };
    }
  }
}
