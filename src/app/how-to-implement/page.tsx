"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowLeft, Sparkles, FolderOpen, FileCode, Copy, Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { toast } from "sonner"

const ThemeToggle = dynamic(() => import("@/components/theme-toggle").then(mod => ({ default: mod.ThemeToggle })), { ssr: false })

const IDE_GUIDES = [
  {
    id: "kiro",
    name: "Kiro",
    description: "AWS's AI-powered IDE with spec-driven development",
    steps: [
      {
        title: "Create .kiro/specs folder",
        description: "Kiro uses a specific folder structure for specs",
        code: `mkdir -p .kiro/specs/your-feature-name`
      },
      {
        title: "Add your spec files",
        description: "Place the downloaded files in the feature folder",
        code: `.kiro/
└── specs/
    └── your-feature-name/
        ├── requirements.md
        ├── design.md
        └── tasks.md`
      },
      {
        title: "Open tasks.md in Kiro",
        description: "Kiro will detect the spec and show task checkboxes",
        code: `# Click "Start task" next to any task item
# Kiro will implement the task based on requirements and design`
      },
      {
        title: "Execute tasks",
        description: "Work through tasks one by one with AI assistance",
        code: `# Kiro tracks progress automatically
# Each completed task updates the checkbox`
      }
    ]
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "AI-first code editor with powerful context features",
    steps: [
      {
        title: "Create a docs folder",
        description: "Cursor can reference files in your project",
        code: `mkdir -p docs/specs`
      },
      {
        title: "Add spec files to docs",
        description: "Place your downloaded spec files here",
        code: `docs/
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md`
      },
      {
        title: "Reference specs in chat",
        description: "Use @ to include spec files as context",
        code: `# In Cursor chat:
@docs/specs/requirements.md
@docs/specs/design.md

Implement task 2.1 from the tasks list`
      },
      {
        title: "Use Composer for multi-file changes",
        description: "Cursor Composer can implement entire features",
        code: `# Press Cmd+I (Mac) or Ctrl+I (Windows)
# Paste the task description
# Reference the design doc for architecture`
      }
    ]
  },
  {
    id: "windsurf",
    name: "Windsurf",
    description: "Codeium's agentic IDE with Cascade AI",
    steps: [
      {
        title: "Create project documentation",
        description: "Windsurf indexes your project files automatically",
        code: `mkdir -p .windsurf/specs`
      },
      {
        title: "Add spec files",
        description: "Place specs where Cascade can find them",
        code: `.windsurf/
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md`
      },
      {
        title: "Use Cascade for implementation",
        description: "Cascade can read and implement from specs",
        code: `# In Cascade chat:
"Read the requirements.md and design.md files,
then implement task 1.1 from tasks.md"`
      },
      {
        title: "Let Cascade handle multi-file changes",
        description: "Cascade excels at coordinated changes",
        code: `# Cascade will:
# - Read your specs
# - Plan the implementation
# - Create/modify multiple files
# - Run tests if configured`
      }
    ]
  },
  {
    id: "vscode-copilot",
    name: "VS Code + Copilot",
    description: "GitHub Copilot with VS Code integration",
    steps: [
      {
        title: "Create a .github folder",
        description: "Copilot can use files as context",
        code: `mkdir -p .github/specs`
      },
      {
        title: "Add spec files",
        description: "Place your spec files in the project",
        code: `.github/
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md`
      },
      {
        title: "Use Copilot Chat with #file",
        description: "Reference specs directly in chat",
        code: `# In Copilot Chat:
#file:.github/specs/design.md

Implement the UserService component 
as described in the design document`
      },
      {
        title: "Use inline suggestions",
        description: "Copilot learns from your spec context",
        code: `// Open design.md in a split view
// Copilot will use it for better suggestions
// Start typing and accept completions`
      }
    ]
  },
  {
    id: "antigravity",
    name: "Antigravity",
    description: "AI-native IDE with autonomous coding capabilities",
    steps: [
      {
        title: "Create a specs folder",
        description: "Antigravity can index and reference project files",
        code: `mkdir -p .antigravity/specs`
      },
      {
        title: "Add spec files",
        description: "Place your downloaded spec files in the folder",
        code: `.antigravity/
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md`
      },
      {
        title: "Use the AI chat with file context",
        description: "Reference specs when asking for implementations",
        code: `# In Antigravity chat:
"Using the specs in .antigravity/specs folder,
implement task 1.1 from tasks.md following
the architecture defined in design.md"`
      },
      {
        title: "Let AI handle autonomous implementation",
        description: "Antigravity can work through tasks autonomously",
        code: `# Antigravity will:
# - Parse your spec files
# - Understand the requirements
# - Generate code following the design
# - Create tests based on acceptance criteria`
      }
    ]
  },
  {
    id: "aider",
    name: "Aider",
    description: "Terminal-based AI pair programming",
    steps: [
      {
        title: "Create docs folder",
        description: "Aider can read files you specify",
        code: `mkdir -p docs`
      },
      {
        title: "Add spec files",
        description: "Place specs in your project root or docs",
        code: `docs/
├── requirements.md
├── design.md
└── tasks.md`
      },
      {
        title: "Start Aider with read-only files",
        description: "Add specs as context without editing them",
        code: `aider --read docs/requirements.md \\
      --read docs/design.md \\
      --read docs/tasks.md`
      },
      {
        title: "Implement tasks via chat",
        description: "Ask Aider to implement specific tasks",
        code: `# In Aider:
/add src/components/UserService.ts

Implement task 2.1 from the tasks.md file,
following the architecture in design.md`
      }
    ]
  }
]

export default function HowToImplementPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(id)
      toast.success("Copied to clipboard")
      setTimeout(() => setCopiedCode(null), 2000)
    } catch {
      toast.error("Failed to copy")
    }
  }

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
          <ThemeToggle />
        </div>
      </header>

      <main className="relative container mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-4 -ml-2 active:scale-95 transition-transform">
              <ArrowLeft className="size-4" />
              Back to Generator
            </Button>
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/40">
              <FileCode className="size-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">How to Implement</h1>
          </div>
          
          <p className="text-muted-foreground max-w-2xl">
            Learn how to use your generated spec files with popular AI-powered IDEs and tools. 
            Each guide shows the recommended folder structure and workflow.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 mb-12">
          <Card className="p-4 sm:p-6 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex-shrink-0">
                <Zap className="size-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Quick Start</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  After generating your specs, download the ZIP file. It contains three files:
                </p>
                <div className="flex flex-wrap gap-2">
                  <code className="px-2 py-1 bg-background rounded text-xs font-mono">requirements.md</code>
                  <code className="px-2 py-1 bg-background rounded text-xs font-mono">design.md</code>
                  <code className="px-2 py-1 bg-background rounded text-xs font-mono">tasks.md</code>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="kiro" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-1 p-1">
            {IDE_GUIDES.map((ide) => (
              <TabsTrigger 
                key={ide.id} 
                value={ide.id}
                className="data-[state=active]:bg-amber-100 dark:data-[state=active]:bg-amber-900/40"
              >
                {ide.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {IDE_GUIDES.map((ide) => (
            <TabsContent key={ide.id} value={ide.id} className="mt-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">{ide.name}</h2>
                <p className="text-muted-foreground">{ide.description}</p>
              </div>

              <div className="space-y-4">
                {ide.steps.map((step, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="p-4 border-b border-border/40">
                      <div className="flex items-center gap-3">
                        <div className="size-7 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-sm font-medium text-amber-700 dark:text-amber-400">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-medium">{step.title}</h3>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative bg-muted/50 p-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-2 h-8 w-8 p-0"
                        onClick={() => copyToClipboard(step.code, `${ide.id}-${index}`)}
                      >
                        {copiedCode === `${ide.id}-${index}` ? (
                          <Check className="size-4 text-green-500" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </Button>
                      <pre className="text-sm font-mono overflow-x-auto whitespace-pre-wrap break-words pr-10">
                        {step.code}
                      </pre>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Card className="mt-12 p-6">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-muted flex-shrink-0">
              <FolderOpen className="size-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Universal Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  Always keep spec files in your project repository for version control
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  Reference the design.md when implementing to maintain architectural consistency
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  Work through tasks.md sequentially - each task builds on previous ones
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  Update task checkboxes as you complete them to track progress
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  Use requirements.md to validate your implementation meets all criteria
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </main>

      <footer className="relative border-t border-border/40 py-4 sm:py-6 mt-12">
        <div className="container mx-auto px-4 sm:px-6 text-center text-xs sm:text-sm text-muted-foreground">
          Built with Next.js, Tailwind CSS, and Gemini AI
        </div>
      </footer>
    </div>
  )
}
