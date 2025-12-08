"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Smartphone, Globe, Monitor, Sparkles, BookOpen } from "lucide-react"

const ThemeToggle = dynamic(() => import("@/components/theme-toggle").then(mod => ({ default: mod.ThemeToggle })), { ssr: false })
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SpecPreview } from "@/components/spec-preview"
import type { PlatformType, GeneratedSpecs } from "@/lib/types"

const EXAMPLE_SPECS: Record<PlatformType, { projectName: string; specs: GeneratedSpecs }> = {
  mobile: {
    projectName: "FitTrack Pro",
    specs: {
      requirements: `# Requirements Document

## Introduction

FitTrack Pro is a mobile fitness tracking application that helps users monitor their daily activities, workouts, and health metrics. The app provides personalized insights and goal tracking to motivate users on their fitness journey.

## Glossary

- **FitTrack System**: The mobile application responsible for tracking and displaying fitness data
- **Activity**: Any physical movement tracked by the app (steps, workouts, etc.)
- **Health Metric**: Measurable health data such as heart rate, calories, sleep duration

## Requirements

### Requirement 1

**User Story:** As a user, I want to track my daily steps, so that I can monitor my physical activity.

#### Acceptance Criteria

1. WHEN a user opens the app THEN the FitTrack System SHALL display the current step count
2. WHEN the step count updates THEN the FitTrack System SHALL sync data in real-time
3. WHILE the app runs in background THEN the FitTrack System SHALL continue tracking steps

### Requirement 2

**User Story:** As a user, I want to log my workouts, so that I can track my exercise progress.

#### Acceptance Criteria

1. WHEN a user starts a workout THEN the FitTrack System SHALL begin recording duration and calories
2. WHEN a user completes a workout THEN the FitTrack System SHALL save the session to history
3. WHERE a user selects workout type THEN the FitTrack System SHALL apply appropriate calorie calculations`,
      design: `# Design Document

## Overview

FitTrack Pro is a React Native mobile application that provides comprehensive fitness tracking capabilities with real-time data synchronization and personalized insights.

## Architecture

The app follows a clean architecture pattern with separate layers for presentation, domain logic, and data access.

## Components and Interfaces

### Core Components

- **DashboardScreen**: Main screen displaying daily stats and quick actions
- **WorkoutTracker**: Component for logging and monitoring workout sessions
- **StepCounter**: Real-time step counting with background tracking
- **ProgressChart**: Visual representation of fitness progress over time

## Data Models

\`\`\`typescript
interface User {
  id: string;
  name: string;
  goals: FitnessGoal[];
}

interface Workout {
  id: string;
  type: WorkoutType;
  duration: number;
  caloriesBurned: number;
  timestamp: Date;
}
\`\`\`

## Testing Strategy

- Unit tests for calorie calculation logic
- Integration tests for data synchronization
- E2E tests for workout logging flow`,
      tasks: `# Implementation Plan

- [ ] 1. Project Setup
  - [ ] 1.1 Initialize React Native project with TypeScript
  - [ ] 1.2 Configure navigation and state management
  - _Requirements: 1.1_

- [ ] 2. Core Features
  - [ ] 2.1 Implement step counter with background tracking
  - [ ] 2.2 Create workout logging functionality
  - [ ] 2.3 Build dashboard with daily statistics
  - _Requirements: 1.1, 1.2, 2.1, 2.2_

- [ ] 3. Data Layer
  - [ ] 3.1 Set up local storage for offline support
  - [ ] 3.2 Implement cloud sync functionality
  - _Requirements: 1.2_`
    }
  },
  web: {
    projectName: "TaskFlow",
    specs: {
      requirements: `# Requirements Document

## Introduction

TaskFlow is a web-based project management application that enables teams to organize tasks, track progress, and collaborate effectively. The platform provides intuitive kanban boards, real-time updates, and comprehensive reporting.

## Glossary

- **TaskFlow System**: The web application managing projects and tasks
- **Board**: A kanban-style view containing task columns
- **Task**: A unit of work with status, assignee, and due date

## Requirements

### Requirement 1

**User Story:** As a team member, I want to create and manage tasks, so that I can organize my work effectively.

#### Acceptance Criteria

1. WHEN a user creates a task THEN the TaskFlow System SHALL add it to the selected board
2. WHEN a user drags a task THEN the TaskFlow System SHALL update its status in real-time
3. WHEN a task is assigned THEN the TaskFlow System SHALL notify the assignee

### Requirement 2

**User Story:** As a project manager, I want to view project progress, so that I can track team performance.

#### Acceptance Criteria

1. WHEN a manager opens dashboard THEN the TaskFlow System SHALL display project metrics
2. WHEN tasks are updated THEN the TaskFlow System SHALL recalculate progress percentages
3. WHERE filters are applied THEN the TaskFlow System SHALL show filtered results`,
      design: `# Design Document

## Overview

TaskFlow is a Next.js web application providing real-time project management capabilities with collaborative features and comprehensive analytics.

## Architecture

The application uses Next.js App Router with server components for optimal performance and SEO.

## Components and Interfaces

### Core Components

- **BoardView**: Kanban board with drag-and-drop functionality
- **TaskCard**: Individual task display with quick actions
- **ProjectDashboard**: Analytics and progress overview
- **TeamPanel**: Team member management and assignments

## Data Models

\`\`\`typescript
interface Project {
  id: string;
  name: string;
  boards: Board[];
  members: TeamMember[];
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee: string | null;
  dueDate: Date | null;
}
\`\`\`

## Testing Strategy

- Unit tests for task state management
- Integration tests for real-time updates
- E2E tests for drag-and-drop functionality`,
      tasks: `# Implementation Plan

- [ ] 1. Project Setup
  - [ ] 1.1 Initialize Next.js project with App Router
  - [ ] 1.2 Configure Tailwind CSS and shadcn/ui
  - _Requirements: 1.1_

- [ ] 2. Board Features
  - [ ] 2.1 Implement kanban board with columns
  - [ ] 2.2 Add drag-and-drop task movement
  - [ ] 2.3 Create task creation and editing modals
  - _Requirements: 1.1, 1.2_

- [ ] 3. Real-time Features
  - [ ] 3.1 Set up WebSocket connection for live updates
  - [ ] 3.2 Implement optimistic UI updates
  - _Requirements: 1.2, 2.1_`
    }
  },
  desktop: {
    projectName: "CodeVault",
    specs: {
      requirements: `# Requirements Document

## Introduction

CodeVault is a desktop application for developers to securely store and manage code snippets, credentials, and sensitive configuration files. The app provides encrypted storage with quick search and organization features.

## Glossary

- **CodeVault System**: The desktop application managing secure code storage
- **Vault**: An encrypted container for storing sensitive data
- **Snippet**: A reusable piece of code with metadata and tags

## Requirements

### Requirement 1

**User Story:** As a developer, I want to store code snippets securely, so that I can access them quickly when needed.

#### Acceptance Criteria

1. WHEN a user saves a snippet THEN the CodeVault System SHALL encrypt and store it locally
2. WHEN a user searches snippets THEN the CodeVault System SHALL return matching results within 100ms
3. WHILE the vault is locked THEN the CodeVault System SHALL prevent access to stored data

### Requirement 2

**User Story:** As a developer, I want to organize snippets with tags, so that I can find related code easily.

#### Acceptance Criteria

1. WHEN a user adds tags THEN the CodeVault System SHALL associate them with the snippet
2. WHEN filtering by tag THEN the CodeVault System SHALL display only matching snippets
3. WHERE multiple tags are selected THEN the CodeVault System SHALL show intersection results`,
      design: `# Design Document

## Overview

CodeVault is an Electron-based desktop application providing secure, encrypted storage for code snippets and sensitive developer data with fast search capabilities.

## Architecture

The app uses Electron with React for the UI and SQLite for local encrypted storage.

## Components and Interfaces

### Core Components

- **VaultManager**: Handles encryption/decryption and vault lifecycle
- **SnippetEditor**: Code editor with syntax highlighting
- **SearchPanel**: Fast fuzzy search across all snippets
- **TagManager**: Tag creation and organization interface

## Data Models

\`\`\`typescript
interface Vault {
  id: string;
  name: string;
  encryptionKey: string;
  createdAt: Date;
}

interface Snippet {
  id: string;
  title: string;
  content: string;
  language: string;
  tags: string[];
  encrypted: boolean;
}
\`\`\`

## Testing Strategy

- Unit tests for encryption/decryption logic
- Integration tests for database operations
- E2E tests for vault lock/unlock flow`,
      tasks: `# Implementation Plan

- [ ] 1. Project Setup
  - [ ] 1.1 Initialize Electron project with React and TypeScript
  - [ ] 1.2 Configure SQLite with encryption support
  - _Requirements: 1.1_

- [ ] 2. Security Features
  - [ ] 2.1 Implement vault encryption with AES-256
  - [ ] 2.2 Create master password authentication
  - [ ] 2.3 Add auto-lock functionality
  - _Requirements: 1.1, 1.3_

- [ ] 3. Snippet Management
  - [ ] 3.1 Build snippet editor with syntax highlighting
  - [ ] 3.2 Implement tag system and filtering
  - [ ] 3.3 Create fast search with indexing
  - _Requirements: 1.2, 2.1, 2.2, 2.3_`
    }
  }
}

const PLATFORM_CONFIG: { type: PlatformType; label: string; icon: React.ReactNode; description: string }[] = [
  { type: "mobile", label: "Mobile App", icon: <Smartphone className="size-5" />, description: "FitTrack Pro - Fitness tracking app" },
  { type: "web", label: "Web App", icon: <Globe className="size-5" />, description: "TaskFlow - Project management platform" },
  { type: "desktop", label: "Desktop App", icon: <Monitor className="size-5" />, description: "CodeVault - Secure code snippet manager" },
]

export default function ExamplesPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformType>("web")
  const currentExample = EXAMPLE_SPECS[selectedPlatform]

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/40 via-background to-background dark:from-amber-950/20" />
      
      <header className="relative border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Sparkles className="size-4 text-white" />
            </div>
            <span className="font-semibold text-lg">SpecGen</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link href="/how-to-implement">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground active:scale-95 transition-transform">
                <BookOpen className="size-4" />
                <span className="hidden sm:inline">How to Use</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative container mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-3 sm:mb-4 -ml-2 active:scale-95 transition-transform">
              <ArrowLeft className="size-4" />
              Back to Generator
            </Button>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">Example Specs</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Browse sample specifications for different platform types to see the quality and format of generated output.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {PLATFORM_CONFIG.map((platform) => (
            <Card
              key={platform.type}
              className={`p-3 sm:p-4 cursor-pointer transition-all hover:border-amber-500/50 active:scale-[0.98] touch-manipulation ${
                selectedPlatform === platform.type ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20" : ""
              }`}
              onClick={() => setSelectedPlatform(platform.type)}
            >
              <div className="flex items-center gap-3 mb-1 sm:mb-2">
                <div className={`p-1.5 sm:p-2 rounded-lg ${selectedPlatform === platform.type ? "bg-amber-500 text-white" : "bg-muted"}`}>
                  {platform.icon}
                </div>
                <span className="font-medium text-sm sm:text-base">{platform.label}</span>
                {selectedPlatform === platform.type && (
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="size-4 text-amber-500 ml-auto sm:hidden"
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
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">{platform.description}</p>
            </Card>
          ))}
        </div>

        <SpecPreview specs={currentExample.specs} projectName={currentExample.projectName} />
      </main>
    </div>
  )
}
