import { OllamaAdapter } from './src/runtime/adapters/ollama/ollama.adapter.js';

const adapter = new OllamaAdapter();

const models = await adapter.listModels();

console.log(models);

// const result = await adapter.generate(
//   'qwen2.5:1.5b',
//   'Explain what an inference engine does in one sentence.',
// );

// console.log(result);

const runningModels = await adapter.listRunningModels();

console.log(runningModels);
