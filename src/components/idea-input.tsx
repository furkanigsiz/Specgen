'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface IdeaInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onBack?: () => void;
  error: string | null;
  isLoading?: boolean;
}

export function IdeaInput({ 
  value, 
  onChange, 
  onSubmit, 
  onBack,
  error, 
  isLoading = false 
}: IdeaInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey && !isLoading) {
      e.preventDefault();
      onSubmit();
    }
    if (e.key === 'Escape' && onBack) {
      e.preventDefault();
      onBack();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">Describe Your Idea</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Tell us about the application you want to build
        </p>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <div className="relative">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Describe your application idea in detail. For example: 'A task management app that helps teams collaborate on projects with real-time updates, deadline tracking, and progress visualization...'"
            className={cn(
              'min-h-[140px] sm:min-h-[160px] resize-none transition-all duration-200 text-base',
              error && 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20',
              isFocused && !error && 'ring-2 ring-primary/20'
            )}
            disabled={isLoading}
            aria-invalid={!!error}
            aria-describedby={error ? 'idea-error' : undefined}
          />
          <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
            {value.length} characters
          </div>
        </div>

        {error && (
          <p 
            id="idea-error" 
            className="text-xs sm:text-sm text-destructive flex items-center gap-2"
            role="alert"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="flex-shrink-0"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            {error}
          </p>
        )}

        <div className="flex items-center justify-between pt-2 gap-3">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              onClick={onBack}
              disabled={isLoading}
              className="active:scale-95 transition-transform"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              Back
            </Button>
          )}
          
          <Button
            type="button"
            onClick={onSubmit}
            disabled={isLoading || !value.trim()}
            className={cn('active:scale-95 transition-transform min-h-[44px]', !onBack && 'ml-auto')}
          >
            {isLoading ? (
              <>
                <svg 
                  className="animate-spin" 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Processing...
              </>
            ) : (
              <>
                Continue
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </>
            )}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center hidden sm:block">
          Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Enter</kbd> to submit
        </p>
      </div>
    </div>
  );
}
