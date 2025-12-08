const MIN_IDEA_LENGTH = 10;

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateIdea(idea: string): ValidationResult {
  const trimmedIdea = idea.trim();
  
  if (trimmedIdea.length < MIN_IDEA_LENGTH) {
    return {
      valid: false,
      error: `Please provide more detail about your idea (minimum ${MIN_IDEA_LENGTH} characters)`
    };
  }
  
  return { valid: true, error: null };
}
