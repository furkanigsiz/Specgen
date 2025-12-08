'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface LoadingStateProps {
  message?: string;
  currentPhase?: 'requirements' | 'design' | 'tasks';
}

const WITTY_MESSAGES = [
  'Teaching AI about your brilliant idea...',
  'Convincing electrons to cooperate...',
  'Brewing some fresh documentation...',
  'Asking the AI nicely (it responds better that way)...',
  'Converting caffeine into specs...',
  'Summoning the documentation gods...',
  'Making your PM jealous...',
  'Turning chaos into structure...',
  'Doing in seconds what takes humans hours...',
  'Almost there, pinky promise...',
];

const PHASES = [
  { key: 'requirements', label: 'Requirements', icon: '📋' },
  { key: 'design', label: 'Design', icon: '🏗️' },
  { key: 'tasks', label: 'Tasks', icon: '✅' },
] as const;

export function LoadingState({ message = 'Generating your specs...', currentPhase }: LoadingStateProps) {
  const [wittyIndex, setWittyIndex] = useState(() => Math.floor(Math.random() * WITTY_MESSAGES.length));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setWittyIndex((prev) => (prev + 1) % WITTY_MESSAGES.length);
    }, 3500);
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
            key={wittyIndex}
            className="text-muted-foreground text-xs sm:text-sm max-w-md animate-fade-in"
          >
            {WITTY_MESSAGES[wittyIndex]}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {PHASES.map((phase, index) => {
            const phaseIndex = PHASES.findIndex(p => p.key === currentPhase);
            const isActive = phase.key === currentPhase;
            const isComplete = phaseIndex > index;
            
            return (
              <div key={phase.key} className="flex items-center gap-2">
                <div className={cn(
                  'flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium transition-all',
                  isActive && 'bg-primary/20 text-primary scale-105',
                  isComplete && 'bg-green-500/20 text-green-600 dark:text-green-400',
                  !isActive && !isComplete && 'bg-muted text-muted-foreground'
                )}>
                  <span>{isComplete ? '✓' : phase.icon}</span>
                  <span className="hidden sm:inline">{phase.label}</span>
                </div>
                {index < PHASES.length - 1 && (
                  <div className={cn(
                    'w-4 sm:w-8 h-0.5 rounded',
                    isComplete ? 'bg-green-500/50' : 'bg-muted'
                  )} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
