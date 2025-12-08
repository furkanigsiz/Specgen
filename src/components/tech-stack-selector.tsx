'use client';

import { PlatformType, TECH_OPTIONS_DETAILED, PLATFORM_LABELS, TechCategory } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TechStackSelectorProps {
  platformType: PlatformType;
  selected: string[];
  onToggle: (tech: string) => void;
  onSkip: () => void;
  onSubmit: () => void;
  onBack?: () => void;
  onLetAIDecide?: () => void;
}

const CATEGORY_LABELS: Record<TechCategory, string> = {
  framework: 'Framework',
  backend: 'Backend',
  language: 'Language',
};

const CATEGORY_ORDER: TechCategory[] = ['framework', 'backend', 'language'];

const TECH_ICONS: Record<string, React.ReactNode> = {
  'React Native': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  'Flutter': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 12l4 4 10-10V2z" />
      <path d="M12 12l-4 4 4 4 10-10-4-4-6 6z" />
    </svg>
  ),
  'Swift': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4c-2 2-6 6-10 8-2 1-4 1-6 0 4 4 10 6 14 4 2-1 3-3 2-6 0-2-1-4-2-6h2z" />
      <path d="M4 20c2-2 6-6 10-8 2-1 4-1 6 0-4-4-10-6-14-4-2 1-3 3-2 6 0 2 1 4 2 6h-2z" />
    </svg>
  ),
  'Kotlin': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="4 4 20 4 12 12 20 20 4 20 4 4" />
    </svg>
  ),
  'Next.js': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 8l8 8" />
      <path d="M16 8v8" />
    </svg>
  ),
  'React': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  'Vue.js': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 4 12 22 22 4 12 2" />
      <polygon points="12 6 7 8 12 16 17 8 12 6" />
    </svg>
  ),
  'Angular': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 4 19 12 22 20 19 22 7 12 2" />
      <path d="M12 6l-4 10h2l1-2h2l1 2h2l-4-10z" />
    </svg>
  ),
  'Electron': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="5" r="2" />
      <circle cx="6" cy="17" r="2" />
      <circle cx="18" cy="17" r="2" />
      <path d="M12 7v3" />
      <path d="M9.5 13.5l-2 2.5" />
      <path d="M14.5 13.5l2 2.5" />
    </svg>
  ),
  'Tauri': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="4" />
      <circle cx="16" cy="16" r="4" />
      <path d="M12 4c4 0 8 4 8 8" />
      <path d="M4 12c0 4 4 8 8 8" />
    </svg>
  ),
  '.NET MAUI': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 7h4v4H7z" />
      <path d="M13 7h4v4h-4z" />
      <path d="M7 13h4v4H7z" />
      <path d="M13 13h4v4h-4z" />
    </svg>
  ),
  'Supabase': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  'Firebase': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l8-16 2 6 6 10H4z" />
      <path d="M4 20l4-12 4 4" />
    </svg>
  ),
  'AWS Amplify': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 19h20L12 2z" />
      <path d="M12 9v4" />
      <path d="M12 16h.01" />
    </svg>
  ),
  'Prisma + PostgreSQL': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  ),
  'MongoDB': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8 6 6 10 6 14c0 4 2.5 6 6 8 3.5-2 6-4 6-8 0-4-2-8-6-12z" />
      <path d="M12 22v-8" />
    </svg>
  ),
  'SQLite': (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
    </svg>
  ),
};

export function TechStackSelector({
  platformType,
  selected,
  onToggle,
  onSkip,
  onSubmit,
  onBack,
  onLetAIDecide,
}: TechStackSelectorProps) {
  const techOptions = TECH_OPTIONS_DETAILED[platformType];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && onBack) {
      e.preventDefault();
      onBack();
    }
    if (e.key === 'Enter' && e.ctrlKey && selected.length > 0) {
      e.preventDefault();
      onSubmit();
    }
  };
  
  const groupedOptions = CATEGORY_ORDER
    .map(category => ({
      category,
      label: CATEGORY_LABELS[category],
      options: techOptions.filter(t => t.category === category)
    }))
    .filter(group => group.options.length > 0);

  const getSelectedInCategory = (category: TechCategory) => {
    return techOptions
      .filter(t => t.category === category && selected.includes(t.name))
      .map(t => t.name);
  };

  const handleToggle = (tech: string, category: TechCategory) => {
    const selectedInCategory = getSelectedInCategory(category);
    
    if (category === 'framework' || category === 'language') {
      if (selected.includes(tech)) {
        onToggle(tech);
      } else {
        selectedInCategory.forEach(t => onToggle(t));
        onToggle(tech);
      }
    } else {
      onToggle(tech);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto" onKeyDown={handleKeyDown} tabIndex={-1}>
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">Select Tech Stack</h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Choose technologies for your {PLATFORM_LABELS[platformType].toLowerCase()} (optional)
        </p>
      </div>

      <div className="space-y-6 mb-4 sm:mb-6">
        {groupedOptions.map(({ category, label, options }) => (
          <div key={category}>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              {label}
              {(category === 'framework' || category === 'language') && (
                <span className="text-xs bg-muted px-2 py-0.5 rounded">Pick one</span>
              )}
              {category === 'backend' && (
                <span className="text-xs bg-muted px-2 py-0.5 rounded">Multiple allowed</span>
              )}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {options.map((tech) => {
                const isSelected = selected.includes(tech.name);
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => handleToggle(tech.name, category)}
                    className={cn(
                      'flex items-center gap-3 p-3 sm:p-4 rounded-lg border-2 transition-all duration-200 touch-manipulation',
                      'hover:border-primary/50 hover:bg-primary/5 active:scale-[0.98]',
                      isSelected
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-background text-foreground'
                    )}
                    aria-pressed={isSelected}
                  >
                    <div className={cn(
                      'flex-shrink-0 transition-colors',
                      isSelected ? 'text-primary' : 'text-muted-foreground'
                    )}>
                      {TECH_ICONS[tech.name] || (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5" />
                          <path d="M2 12l10 5 10-5" />
                        </svg>
                      )}
                    </div>
                    <span className="font-medium text-sm sm:text-base">{tech.name}</span>
                    {isSelected && (
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="ml-auto text-primary"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mb-4 sm:mb-6 p-3 bg-muted/50 rounded-lg">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Selected: <span className="font-medium text-foreground">{selected.join(', ')}</span>
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {onBack && (
          <Button type="button" variant="ghost" onClick={onBack} className="order-last sm:order-first active:scale-95 transition-transform">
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

        <div className={cn('flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3', !onBack && 'sm:ml-auto')}>
          <div className="flex gap-2 sm:gap-3">
            <Button type="button" variant="outline" onClick={onSkip} className="flex-1 sm:flex-initial active:scale-95 transition-transform">
              Skip
            </Button>
            
            {onLetAIDecide && (
              <Button type="button" variant="secondary" onClick={onLetAIDecide} className="flex-1 sm:flex-initial active:scale-95 transition-transform">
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
                  <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
                  <circle cx="12" cy="14" r="2" />
                </svg>
                <span className="hidden sm:inline">Let AI Decide</span>
                <span className="sm:hidden">AI Decide</span>
              </Button>
            )}
          </div>

          <Button 
            type="button" 
            onClick={onSubmit}
            disabled={selected.length === 0}
            className="active:scale-95 transition-transform"
          >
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
          </Button>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4">
        You can select multiple technologies or skip to let the AI suggest the best stack
      </p>
    </div>
  );
}
