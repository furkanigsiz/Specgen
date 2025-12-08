"use client"

import { useState } from "react"
import { Copy, Download, Check, FileText, Palette, ListTodo, Terminal } from "lucide-react"
import { toast } from "sonner"
import JSZip from "jszip"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { GeneratedSpecs, SpecType } from "@/lib/types"

interface SpecPreviewProps {
  specs: GeneratedSpecs
  projectName: string
  techStack?: string[]
  platformType?: string
}

type TabValue = SpecType | "setup"

const TAB_CONFIG: { value: SpecType; label: string; icon: React.ReactNode }[] = [
  { value: "requirements", label: "Requirements", icon: <FileText className="size-4" /> },
  { value: "design", label: "Design", icon: <Palette className="size-4" /> },
  { value: "tasks", label: "Tasks", icon: <ListTodo className="size-4" /> },
]

const SETUP_COMMANDS: Record<string, { name: string; commands: string[] }> = {
  "Next.js": {
    name: "Next.js Project",
    commands: [
      "npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir",
      "cd my-app",
      "npm install",
    ]
  },
  "React": {
    name: "React + Vite Project",
    commands: [
      "npm create vite@latest my-app -- --template react-ts",
      "cd my-app",
      "npm install",
      "npm install -D tailwindcss postcss autoprefixer",
      "npx tailwindcss init -p",
    ]
  },
  "Vue.js": {
    name: "Vue.js Project",
    commands: [
      "npm create vue@latest my-app",
      "cd my-app",
      "npm install",
      "npm install -D tailwindcss postcss autoprefixer",
      "npx tailwindcss init -p",
    ]
  },
  "Angular": {
    name: "Angular Project",
    commands: [
      "npm install -g @angular/cli",
      "ng new my-app --style=scss --routing=true",
      "cd my-app",
      "npm install -D tailwindcss postcss autoprefixer",
      "npx tailwindcss init",
    ]
  },
  "React Native": {
    name: "React Native Project",
    commands: [
      "npx create-expo-app my-app --template blank-typescript",
      "cd my-app",
      "npm install",
    ]
  },
  "Flutter": {
    name: "Flutter Project",
    commands: [
      "flutter create my_app",
      "cd my_app",
      "flutter pub get",
    ]
  },
  "Electron": {
    name: "Electron + React Project",
    commands: [
      "npm create electron-vite@latest my-app -- --template react-ts",
      "cd my-app",
      "npm install",
    ]
  },
  "Tauri": {
    name: "Tauri + React Project",
    commands: [
      "npm create tauri-app@latest my-app -- --template react-ts",
      "cd my-app",
      "npm install",
    ]
  },
  "Supabase": {
    name: "Supabase Setup",
    commands: [
      "npm install @supabase/supabase-js",
      "# Create .env.local file with:",
      "# NEXT_PUBLIC_SUPABASE_URL=your-project-url",
      "# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key",
    ]
  },
  "Firebase": {
    name: "Firebase Setup",
    commands: [
      "npm install firebase",
      "npm install -g firebase-tools",
      "firebase login",
      "firebase init",
    ]
  },
  "Prisma + PostgreSQL": {
    name: "Prisma Setup",
    commands: [
      "npm install prisma @prisma/client",
      "npx prisma init",
      "# Edit prisma/schema.prisma with your models",
      "npx prisma migrate dev --name init",
      "npx prisma generate",
    ]
  },
  "MongoDB": {
    name: "MongoDB Setup",
    commands: [
      "npm install mongodb mongoose",
      "# Create .env file with:",
      "# MONGODB_URI=mongodb+srv://...",
    ]
  },
}

export function SpecPreview({ specs, projectName, techStack = [], platformType }: SpecPreviewProps) {
  const [copiedTab, setCopiedTab] = useState<TabValue | null>(null)
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null)

  const handleCopy = async (type: SpecType) => {
    const content = specs[type]
    try {
      await navigator.clipboard.writeText(content)
      setCopiedTab(type)
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} copied to clipboard`)
      setTimeout(() => setCopiedTab(null), 2000)
    } catch {
      toast.error("Failed to copy to clipboard")
    }
  }

  const handleCopyCommand = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedCommand(command)
      toast.success("Command copied")
      setTimeout(() => setCopiedCommand(null), 2000)
    } catch {
      toast.error("Failed to copy")
    }
  }

  const handleCopyAllCommands = async () => {
    const allCommands = getSetupCommands().map(s => s.commands.join("\n")).join("\n\n")
    try {
      await navigator.clipboard.writeText(allCommands)
      setCopiedTab("setup")
      toast.success("All commands copied")
      setTimeout(() => setCopiedTab(null), 2000)
    } catch {
      toast.error("Failed to copy")
    }
  }

  const handleDownloadAll = async () => {
    try {
      const zip = new JSZip()
      const prefix = projectName.toLowerCase().replace(/\s+/g, "-")
      zip.file(`${prefix}-requirements.md`, specs.requirements)
      zip.file(`${prefix}-design.md`, specs.design)
      zip.file(`${prefix}-tasks.md`, specs.tasks)
      const blob = await zip.generateAsync({ type: "blob" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${prefix}-specs.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast.success("Specs downloaded successfully")
    } catch {
      toast.error("Failed to download specs")
    }
  }

  const getSetupCommands = () => {
    const commands: { name: string; commands: string[] }[] = []
    techStack.forEach(tech => {
      if (SETUP_COMMANDS[tech]) {
        commands.push(SETUP_COMMANDS[tech])
      }
    })
    return commands
  }

  const setupCommands = getSetupCommands()
  const hasSetupCommands = setupCommands.length > 0

  return (
    <div className="w-full space-y-3 sm:space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold">Generated Specs</h2>
        <Button onClick={handleDownloadAll} variant="outline" className="gap-2 w-full sm:w-auto active:scale-95 transition-transform">
          <Download className="size-4" />
          Download All
        </Button>
      </div>

      <Tabs defaultValue="requirements" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto custom-scrollbar">
          {TAB_CONFIG.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="gap-1.5 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              {tab.icon}
              <span className="hidden xs:inline sm:inline">{tab.label}</span>
              <span className="xs:hidden sm:hidden">{tab.label.slice(0, 3)}</span>
            </TabsTrigger>
          ))}
          {hasSetupCommands && (
            <TabsTrigger value="setup" className="gap-1.5 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              <Terminal className="size-4" />
              <span className="hidden xs:inline sm:inline">Setup</span>
              <span className="xs:hidden sm:hidden">Set</span>
            </TabsTrigger>
          )}
        </TabsList>

        {TAB_CONFIG.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <Card className="relative">
              <div className="absolute right-2 sm:right-4 top-2 sm:top-4 z-10">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(tab.value)}
                  className="gap-1.5 sm:gap-2 text-xs sm:text-sm active:scale-95 transition-transform"
                >
                  {copiedTab === tab.value ? (
                    <>
                      <Check className="size-3.5 sm:size-4" />
                      <span className="hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 sm:size-4" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </Button>
              </div>
              <div className="max-h-[400px] sm:max-h-[500px] overflow-auto custom-scrollbar p-4 sm:p-6 pt-12 sm:pt-14">
                <MarkdownPreview content={specs[tab.value]} />
              </div>
            </Card>
          </TabsContent>
        ))}

        {hasSetupCommands && (
          <TabsContent value="setup">
            <Card className="relative">
              <div className="absolute right-2 sm:right-4 top-2 sm:top-4 z-10">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyAllCommands}
                  className="gap-1.5 sm:gap-2 text-xs sm:text-sm active:scale-95 transition-transform"
                >
                  {copiedTab === "setup" ? (
                    <>
                      <Check className="size-3.5 sm:size-4" />
                      <span className="hidden sm:inline">Copied All</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 sm:size-4" />
                      <span className="hidden sm:inline">Copy All</span>
                    </>
                  )}
                </Button>
              </div>
              <div className="max-h-[400px] sm:max-h-[500px] overflow-auto custom-scrollbar p-4 sm:p-6 pt-12 sm:pt-14">
                <div className="space-y-6">
                  <p className="text-sm text-muted-foreground">
                    Run these commands in your terminal to set up your project with the selected tech stack.
                  </p>
                  {setupCommands.map((setup, idx) => (
                    <div key={idx} className="space-y-3">
                      <h3 className="font-medium text-sm">{setup.name}</h3>
                      <div className="space-y-2">
                        {setup.commands.map((cmd, cmdIdx) => (
                          <div 
                            key={cmdIdx} 
                            className="group flex items-center gap-2 bg-muted/50 rounded-lg p-3 font-mono text-sm"
                          >
                            <code className="flex-1 text-foreground">{cmd}</code>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => handleCopyCommand(cmd)}
                            >
                              {copiedCommand === cmd ? (
                                <Check className="size-3.5 text-green-500" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}

function MarkdownPreview({ content }: { content: string }) {
  const lines = content.split("\n")
  
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      {lines.map((line, index) => {
        if (line.startsWith("# ")) {
          return <h1 key={index} className="text-2xl font-bold mt-6 mb-4 first:mt-0">{line.slice(2)}</h1>
        }
        if (line.startsWith("## ")) {
          return <h2 key={index} className="text-xl font-semibold mt-5 mb-3">{line.slice(3)}</h2>
        }
        if (line.startsWith("### ")) {
          return <h3 key={index} className="text-lg font-medium mt-4 mb-2">{line.slice(4)}</h3>
        }
        if (line.startsWith("#### ")) {
          return <h4 key={index} className="text-base font-medium mt-3 mb-2">{line.slice(5)}</h4>
        }
        if (line.startsWith("- [ ] ") || line.startsWith("- [x] ")) {
          const checked = line.startsWith("- [x] ")
          const text = line.slice(6)
          return (
            <div key={index} className="flex items-start gap-2 my-1">
              <input type="checkbox" checked={checked} readOnly className="mt-1" />
              <span>{text}</span>
            </div>
          )
        }
        if (line.startsWith("- ")) {
          return <li key={index} className="ml-4 my-1">{line.slice(2)}</li>
        }
        if (line.match(/^\d+\.\s/)) {
          const text = line.replace(/^\d+\.\s/, "")
          return <li key={index} className="ml-4 my-1 list-decimal">{text}</li>
        }
        if (line.startsWith("```")) {
          return <div key={index} className="bg-muted rounded px-3 py-1 font-mono text-sm">{line.slice(3)}</div>
        }
        if (line.startsWith("|")) {
          return <div key={index} className="font-mono text-sm bg-muted/50 px-2">{line}</div>
        }
        if (line.trim() === "") {
          return <div key={index} className="h-2" />
        }
        const formatted = line
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.+?)\*/g, "<em>$1</em>")
          .replace(/`(.+?)`/g, '<code class="bg-muted px-1 rounded text-sm">$1</code>')
        return <p key={index} className="my-2" dangerouslySetInnerHTML={{ __html: formatted }} />
      })}
    </div>
  )
}
