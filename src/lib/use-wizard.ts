import { useReducer, useCallback } from 'react';
import { wizardReducer, initialWizardState, WizardAction } from './wizard-reducer';
import { PlatformType, GeneratedSpecs } from './types';
import { validateIdea } from './validation';

export function useWizard() {
  const [state, dispatch] = useReducer(wizardReducer, initialWizardState);

  const selectPlatform = useCallback((platform: PlatformType) => {
    dispatch({ type: 'SELECT_PLATFORM', payload: platform });
  }, []);

  const setIdea = useCallback((idea: string) => {
    dispatch({ type: 'SET_IDEA', payload: idea });
  }, []);

  const submitIdea = useCallback(() => {
    const result = validateIdea(state.idea);
    if (!result.valid) {
      dispatch({ type: 'SET_ERROR', payload: result.error! });
      return false;
    }
    dispatch({ type: 'SUBMIT_IDEA' });
    return true;
  }, [state.idea]);

  const toggleTech = useCallback((tech: string) => {
    dispatch({ type: 'TOGGLE_TECH', payload: tech });
  }, []);

  const skipTechStack = useCallback(() => {
    dispatch({ type: 'SKIP_TECH_STACK' });
  }, []);

  const letAIDecideTechStack = useCallback(() => {
    dispatch({ type: 'LET_AI_DECIDE_TECH_STACK' });
  }, []);

  const submitTechStack = useCallback(() => {
    dispatch({ type: 'SUBMIT_TECH_STACK' });
  }, []);

  const setResult = useCallback((specs: GeneratedSpecs) => {
    dispatch({ type: 'SET_RESULT', payload: specs });
  }, []);

  const setError = useCallback((error: string) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'GO_BACK' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const setApiKey = useCallback((key: string) => {
    dispatch({ type: 'SET_API_KEY', payload: key });
  }, []);

  const initApiKey = useCallback(() => {
    dispatch({ type: 'INIT_API_KEY' });
  }, []);

  return {
    state,
    selectPlatform,
    setIdea,
    submitIdea,
    toggleTech,
    skipTechStack,
    letAIDecideTechStack,
    submitTechStack,
    setResult,
    setError,
    clearError,
    goBack,
    reset,
    setApiKey,
    initApiKey,
  };
}
