'use client';

import { useEffect, useState } from 'react';

interface LoadingStateProps {
  message?: string;
}

const PROGRESS_MESSAGES = [
  'Analyzing your idea...',
  'Generating requirements...',
  'Crafting design document...',
  'Creating task list...',
  'Finalizing specs...'
];

export function LoadingState({ message = 'Generating your specs...' }: LoadingStateProps) {
  const [progressIndex, setProgressIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgressIndex((prev) => (prev + 1) % PROGRESS_MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="flex flex-col items-center justify-center py-10 sm:py-16 gap-6 sm:gap-8">
        <div className="relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-muted animate-pulse" />
          <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-transparent border-t-primary animate-spin" />
          <div className="absolute inset-1.5 sm:inset-2 w-13 h-13 sm:w-16 sm:h-16 rounded-full border-4 border-transparent border-b-primary/50 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        </div>
        
        <div className="text-center space-y-2 sm:space-y-3 px-4">
          <h2 className="text-lg sm:text-xl font-semibold">{message}</h2>
          <p 
            key={progressIndex}
            className="text-muted-foreground text-xs sm:text-sm max-w-md animate-fade-in"
          >
            {PROGRESS_MESSAGES[progressIndex]}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
