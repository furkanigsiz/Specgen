export type PlatformType = 'mobile' | 'web' | 'desktop';

export type WizardStep = 'platform' | 'idea' | 'techStack' | 'generating' | 'result';

export interface WizardState {
  step: WizardStep;
  platformType: PlatformType | null;
  idea: string;
  techStack: string[];
  letAIDecideTechStack: boolean;
  generatedSpecs: GeneratedSpecs | null;
  error: string | null;
  apiKey: string;
}

export interface GeneratedSpecs {
  requirements: string;
  design: string;
  tasks: string;
}

export type SpecType = 'requirements' | 'design' | 'tasks';

export interface GenerateRequest {
  platformType: PlatformType;
  idea: string;
  techStack: string[];
  letAIDecideTechStack: boolean;
  apiKey?: string;
}

export interface GenerateResponse {
  success: boolean;
  specs?: GeneratedSpecs;
  projectName?: string;
  error?: string;
}

export type TechCategory = 'framework' | 'backend' | 'language';

export interface TechOption {
  name: string;
  category: TechCategory;
}

export const TECH_OPTIONS_DETAILED: Record<PlatformType, TechOption[]> = {
  mobile: [
    { name: 'React Native', category: 'framework' },
    { name: 'Flutter', category: 'framework' },
    { name: 'Swift', category: 'language' },
    { name: 'Kotlin', category: 'language' },
    { name: 'Supabase', category: 'backend' },
    { name: 'Firebase', category: 'backend' },
    { name: 'AWS Amplify', category: 'backend' },
  ],
  web: [
    { name: 'Next.js', category: 'framework' },
    { name: 'React', category: 'framework' },
    { name: 'Vue.js', category: 'framework' },
    { name: 'Angular', category: 'framework' },
    { name: 'Supabase', category: 'backend' },
    { name: 'Firebase', category: 'backend' },
    { name: 'Prisma + PostgreSQL', category: 'backend' },
    { name: 'MongoDB', category: 'backend' },
  ],
  desktop: [
    { name: 'Electron', category: 'framework' },
    { name: 'Tauri', category: 'framework' },
    { name: '.NET MAUI', category: 'framework' },
    { name: 'SQLite', category: 'backend' },
    { name: 'Supabase', category: 'backend' },
  ]
};

export const TECH_OPTIONS: Record<PlatformType, string[]> = {
  mobile: TECH_OPTIONS_DETAILED.mobile.map(t => t.name),
  web: TECH_OPTIONS_DETAILED.web.map(t => t.name),
  desktop: TECH_OPTIONS_DETAILED.desktop.map(t => t.name)
};

export const PLATFORM_LABELS: Record<PlatformType, string> = {
  mobile: 'Mobile App',
  web: 'Web App',
  desktop: 'Desktop App'
};

export interface SpecGeneration {
  id: string;
  platform_type: PlatformType;
  tech_stack: string[];
  idea: string;
  requirements_md: string;
  design_md: string;
  tasks_md: string;
  project_name: string | null;
  created_at: string;
}

export interface SaveHistoryRequest {
  platformType: PlatformType;
  techStack: string[];
  idea: string;
  specs: GeneratedSpecs;
  projectName: string;
}

export interface SaveHistoryResponse {
  success: boolean;
  id?: string;
  error?: string;
}
