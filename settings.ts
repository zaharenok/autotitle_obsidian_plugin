// Supported OpenAI models (keep in sync with the OpenAI model lineup)
export const SUPPORTED_MODELS: Record<string, string> = {
  'gpt-6.2-sol': 'GPT-6.2 Sol (Recommended)',
  'gpt-6-luna': 'GPT-6 Luna (Fast & Cost-effective)',
  'gpt-6.1-terra': 'GPT-6.1 Terra',
  'gpt-6.2-astra': 'GPT-6.2 Astra (Highest quality)'
};

export interface AutoTitleSettings {
  apiKey: string;
  model: string;
  temperature: number;
  autoTrigger: boolean;
  language: string;
  replaceMode: boolean;
  timeout: number;
  minContentLength: number;
  triggerMode: 'manual' | 'auto' | 'semi-auto';
  showIndicator: boolean;
  generationCount: number;
  maxTitleLength: number;
  includeExistingTitle: boolean;
  excludedNotes: string[];
}

export const DEFAULT_SETTINGS: AutoTitleSettings = {
  apiKey: '',
  model: 'gpt-6-luna',
  temperature: 0.3,
  autoTrigger: false,
  language: 'auto',
  replaceMode: false,
  timeout: 5000,
  minContentLength: 100,
  triggerMode: 'manual',
  showIndicator: true,
  generationCount: 1,
  maxTitleLength: 100,
  includeExistingTitle: false,
  excludedNotes: []
};
