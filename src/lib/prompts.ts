import { PlatformType, PLATFORM_LABELS } from './types'

interface PromptContext {
  platformType: PlatformType
  idea: string
  techStack: string[]
  letAIDecideTechStack: boolean
}

function getTechStackText(context: PromptContext): string {
  if (context.letAIDecideTechStack) {
    return `The user wants you to recommend the best tech stack for this ${PLATFORM_LABELS[context.platformType]} project.`
  }
  if (context.techStack.length === 0) {
    return 'No specific tech stack selected. Use platform-agnostic recommendations.'
  }
  return `Selected technologies: ${context.techStack.join(', ')}`
}

export function getRequirementsPrompt(context: PromptContext): string {
  return `You are a professional software requirements engineer. Generate a requirements.md document for the following project.

PROJECT DETAILS:
- Platform: ${PLATFORM_LABELS[context.platformType]}
- Idea: ${context.idea}
- ${getTechStackText(context)}

DOCUMENT STRUCTURE:
1. Start with "# Requirements Document"
2. Include an "## Introduction" section summarizing the project
3. Include a "## Glossary" section defining all technical terms and system names
4. Include "## Requirements" section with numbered requirements

REQUIREMENTS FORMAT (EARS Syntax - MANDATORY):
Each requirement MUST follow one of these EARS patterns:
- Ubiquitous: THE <system> SHALL <response>
- Event-driven: WHEN <trigger>, THE <system> SHALL <response>
- State-driven: WHILE <condition>, THE <system> SHALL <response>
- Unwanted event: IF <condition>, THEN THE <system> SHALL <response>
- Optional feature: WHERE <option>, THE <system> SHALL <response>
- Complex: [WHERE] [WHILE] [WHEN/IF] THE <system> SHALL <response>

INCOSE QUALITY RULES (MANDATORY):
- Use active voice
- No vague terms (quickly, adequate, etc.)
- No escape clauses (where possible, etc.)
- No negative statements (SHALL NOT)
- One thought per requirement
- Explicit and measurable conditions
- Consistent terminology
- No pronouns (it, them)
- No absolutes (never, always, 100%)
- Solution-free (focus on what, not how)

REQUIREMENT STRUCTURE:
### Requirement N
**User Story:** As a [role], I want [feature], so that [benefit]
#### Acceptance Criteria
1. WHEN [event], THE [System] SHALL [response]
2. WHILE [state], THE [System] SHALL [response]
(Include 2-5 acceptance criteria per requirement)

Generate 5-8 comprehensive requirements covering core functionality, user experience, error handling, and data management.
Output ONLY the markdown content, no explanations.`
}

export function getDesignPrompt(context: PromptContext): string {
  return `You are a professional software architect. Generate a design.md document for the following project.

PROJECT DETAILS:
- Platform: ${PLATFORM_LABELS[context.platformType]}
- Idea: ${context.idea}
- ${getTechStackText(context)}


REQUIRED SECTIONS (ALL MANDATORY):

## Overview
Brief description of the system and its purpose.

## Architecture
- High-level system architecture
- Include a Mermaid diagram showing component relationships
- Describe the data flow

## Components and Interfaces
- List all major components
- Define TypeScript interfaces for each component
- Describe component responsibilities

## Data Models
- Define all data structures
- Include database schema if applicable
- Show relationships between models

## Testing Strategy
- Unit testing approach
- Integration testing approach
- Property-based testing considerations

GUIDELINES:
- Use Mermaid diagrams for architecture visualization
- Include TypeScript code blocks for interfaces
- Be specific about technology choices
- Consider scalability and maintainability

Output ONLY the markdown content, no explanations.`
}

export function getTasksPrompt(context: PromptContext): string {
  return `You are a professional software project manager. Generate a tasks.md implementation plan for the following project.

PROJECT DETAILS:
- Platform: ${PLATFORM_LABELS[context.platformType]}
- Idea: ${context.idea}
- ${getTechStackText(context)}

DOCUMENT STRUCTURE:
Start with "# Implementation Plan"

STRICT TASK FORMAT (YOU MUST FOLLOW THIS EXACTLY):

1. Main tasks: "- [ ] N. Task title" (NO bold, NO asterisks)
2. Sub-tasks: "  - [ ] N.M Sub-task description" (indented with 2 spaces)
3. Task details: "    - Detail bullet point" (indented with 4 spaces)
4. Requirements reference: "    - _Requirements: N.N_" (at the end of each sub-task)

CORRECT EXAMPLE (COPY THIS FORMAT EXACTLY):
\`\`\`
# Implementation Plan

- [ ] 1. Project Setup and Configuration
  - [ ] 1.1 Initialize project with framework
    - Create directory structure for components, services, and utilities
    - Configure TypeScript and build tools
    - _Requirements: 1.1_
  - [ ] 1.2 Set up development environment
    - Configure ESLint and Prettier
    - Set up environment variables
    - _Requirements: 1.2_

- [ ] 2. Core Data Models
  - [ ] 2.1 Create TypeScript interfaces
    - Define User, Project, and Settings interfaces
    - _Requirements: 2.1, 2.2_
  - [ ] 2.2 Implement validation utilities
    - Create input validation functions
    - _Requirements: 2.3_

- [ ] 3. Checkpoint
  - Ensure all tests pass, ask the user if questions arise.
\`\`\`

WRONG FORMAT (DO NOT USE):
- [ ] 1. **Bold Task Title** ❌ (no bold/asterisks)
- [ ] 1.1 Sub-task without parent checkbox ❌ (sub-tasks need checkbox)
- _Requirements: P1, P2_ ❌ (use requirement numbers like 1.1, 2.3)

GUIDELINES:
- Create 8-15 main tasks covering: setup, core features, UI, testing, polish
- Each sub-task must have a checkbox "- [ ]"
- NO bold text or asterisks in task titles
- Reference requirements using numbers (1.1, 2.3) not letters (P1, P2)
- Include 1-2 checkpoint tasks for testing validation
- Focus on coding activities only

Output ONLY the markdown content following the exact format above.`
}

export function extractProjectName(idea: string): string {
  const words = idea.trim().split(/\s+/).slice(0, 3)
  const name = words.join('-').toLowerCase().replace(/[^a-z0-9-]/g, '')
  return name || 'project'
}
