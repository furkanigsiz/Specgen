import { WizardState, WizardStep, PlatformType, GeneratedSpecs } from './types';

const getStoredApiKey = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('gemini_api_key') || '';
};

export const initialWizardState: WizardState = {
  step: 'platform',
  platformType: null,
  idea: '',
  techStack: [],
  letAIDecideTechStack: false,
  generatedSpecs: null,
  error: null,
  apiKey: '',
};

export type WizardAction =
  | { type: 'SELECT_PLATFORM'; payload: PlatformType }
  | { type: 'SET_IDEA'; payload: string }
  | { type: 'SET_TECH_STACK'; payload: string[] }
  | { type: 'TOGGLE_TECH'; payload: string }
  | { type: 'SKIP_TECH_STACK' }
  | { type: 'LET_AI_DECIDE_TECH_STACK' }
  | { type: 'SUBMIT_IDEA' }
  | { type: 'SUBMIT_TECH_STACK' }
  | { type: 'SET_GENERATING' }
  | { type: 'SET_RESULT'; payload: GeneratedSpecs }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESET' }
  | { type: 'GO_BACK' }
  | { type: 'SET_API_KEY'; payload: string }
  | { type: 'INIT_API_KEY' };

const STEP_ORDER: WizardStep[] = ['platform', 'idea', 'techStack', 'generating', 'result'];

function getNextStep(current: WizardStep): WizardStep {
  const currentIndex = STEP_ORDER.indexOf(current);
  if (currentIndex < STEP_ORDER.length - 1) {
    return STEP_ORDER[currentIndex + 1];
  }
  return current;
}

function getPreviousStep(current: WizardStep): WizardStep {
  const currentIndex = STEP_ORDER.indexOf(current);
  if (currentIndex > 0) {
    return STEP_ORDER[currentIndex - 1];
  }
  return current;
}

export function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'SELECT_PLATFORM':
      return {
        ...state,
        platformType: action.payload,
        step: 'idea',
        error: null,
      };

    case 'SET_IDEA':
      return {
        ...state,
        idea: action.payload,
        error: null,
      };

    case 'SET_TECH_STACK':
      return {
        ...state,
        techStack: action.payload,
      };

    case 'TOGGLE_TECH': {
      const tech = action.payload;
      const newTechStack = state.techStack.includes(tech)
        ? state.techStack.filter((t) => t !== tech)
        : [...state.techStack, tech];
      return {
        ...state,
        techStack: newTechStack,
      };
    }

    case 'SUBMIT_IDEA':
      return {
        ...state,
        step: 'techStack',
        error: null,
      };

    case 'SKIP_TECH_STACK':
      return {
        ...state,
        techStack: [],
        letAIDecideTechStack: false,
        step: 'generating',
        error: null,
      };

    case 'LET_AI_DECIDE_TECH_STACK':
      return {
        ...state,
        techStack: [],
        letAIDecideTechStack: true,
        step: 'generating',
        error: null,
      };

    case 'SUBMIT_TECH_STACK':
      return {
        ...state,
        letAIDecideTechStack: false,
        step: 'generating',
        error: null,
      };

    case 'SET_GENERATING':
      return {
        ...state,
        step: 'generating',
        error: null,
      };

    case 'SET_RESULT':
      return {
        ...state,
        step: 'result',
        generatedSpecs: action.payload,
        error: null,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        step: state.step === 'generating' ? 'techStack' : state.step,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    case 'GO_BACK': {
      if (state.step === 'generating' || state.step === 'result') {
        return state;
      }
      return {
        ...state,
        step: getPreviousStep(state.step),
        error: null,
      };
    }

    case 'RESET':
      return { ...initialWizardState, apiKey: state.apiKey };

    case 'SET_API_KEY':
      if (typeof window !== 'undefined') {
        if (action.payload) {
          localStorage.setItem('gemini_api_key', action.payload);
        } else {
          localStorage.removeItem('gemini_api_key');
        }
      }
      return { ...state, apiKey: action.payload };

    case 'INIT_API_KEY':
      return { ...state, apiKey: getStoredApiKey() };

    default:
      return state;
  }
}
