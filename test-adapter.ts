import { OllamaAdapter } from './src/runtime/adapters/ollama/ollama.adapter.js';

const adapter = new OllamaAdapter();

const models = await adapter.listModels();

console.log(models);

for await (const chunk of adapter.generateStream(
  'qwen2.5:1.5b',
  'Explain what an inference engine does.',
)) {
  process.stdout.write(chunk);
}

const runningModels = await adapter.listRunningModels();

console.log(runningModels);
