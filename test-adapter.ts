import { OllamaAdapter } from './src/runtime/adapters/ollama/ollama.adapter.js';

const adapter = new OllamaAdapter();

const models = await adapter.listModels();

console.log(models);

const runningModels = await adapter.listRunningModels();

console.log(runningModels);
