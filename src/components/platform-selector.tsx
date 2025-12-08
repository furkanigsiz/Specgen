'use client';

import { PlatformType, PLATFORM_LABELS } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface PlatformSelectorProps {
  onSelect: (platform: PlatformType) => void;
  selected: PlatformType | null;
}

const PLATFORM_ICONS: Record<PlatformType, React.ReactNode> = {
  mobile: (
    <svg xmlns="http://www.w3.org/2000/svg" className="size-10 sm:size-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  web: (
    <svg xmlns="http://www.w3.org/2000/svg" className="size-10 sm:size-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
  desktop: (
    <svg xmlns="http://www.w3.org/2000/svg" className="size-10 sm:size-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  ),
};

const PLATFORM_DESCRIPTIONS: Record<PlatformType, string> = {
  mobile: 'iOS & Android apps',
  web: 'Browser-based applications',
  desktop: 'Windows, macOS & Linux',
};

const platforms: PlatformType[] = ['mobile', 'web', 'desktop'];

export function PlatformSelector({ onSelect, selected }: PlatformSelectorProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">Choose Your Platform</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Select the type of application you want to build</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {platforms.map((platform, index) => (
          <Card
            key={platform}
            onClick={() => onSelect(platform)}
            className={cn(
              'cursor-pointer transition-all duration-300 ease-out hover:shadow-md hover:border-primary/50 hover:-translate-y-0.5 active:scale-[0.98] touch-manipulation',
              selected === platform && 'border-primary ring-2 ring-primary/20 bg-primary/5 shadow-md'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="flex flex-row sm:flex-col items-center sm:justify-center py-4 sm:py-8 gap-4">
              <div className={cn(
                'text-muted-foreground transition-colors flex-shrink-0',
                selected === platform && 'text-primary'
              )}>
                {PLATFORM_ICONS[platform]}
              </div>
              <div className="text-left sm:text-center flex-1 sm:flex-initial">
                <h3 className="font-semibold text-base sm:text-lg">{PLATFORM_LABELS[platform]}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                  {PLATFORM_DESCRIPTIONS[platform]}
                </p>
              </div>
              {selected === platform && (
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="size-5 text-primary sm:hidden flex-shrink-0"
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
