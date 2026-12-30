export interface RuntimeModelInterface {
    name: string;
    size: number;
    quantization: string;
}

export interface InferenceRuntimeInterface {
    listModels() : Promise<RuntimeModelInterface[]>;
    generate(modelName: string, prompt: string): Promise<string>; 
} 