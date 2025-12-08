"use client"

import { useState } from "react"
import { Key, Eye, EyeOff, ExternalLink } from "lucide-react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

interface ApiKeyInputProps {
  value: string
  onChange: (value: string) => void
}

export function ApiKeyInput({ value, onChange }: ApiKeyInputProps) {
  const [showKey, setShowKey] = useState(false)
  const isValid = value.startsWith('AIza') && value.length >= 39

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Key className="size-4" />
        <span>Gemini API Key</span>
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 dark:text-amber-500 dark:hover:text-amber-400"
        >
          Get free key <ExternalLink className="size-3" />
        </a>
      </div>
      <div className="relative">
        <Input
          type={showKey ? "text" : "password"}
          placeholder="AIza..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "pr-10 font-mono text-sm",
            value && !isValid && "border-destructive focus-visible:ring-destructive"
          )}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
          onClick={() => setShowKey(!showKey)}
        >
          {showKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </Button>
      </div>
      {value && !isValid && (
        <p className="text-xs text-destructive">Invalid API key format</p>
      )}
      <p className="text-xs text-muted-foreground">
        Your key stays in your browser.{" "}
        <a
          href="https://github.com/furkanigsiz/Specgen"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-600 hover:text-amber-700 dark:text-amber-500 dark:hover:text-amber-400 underline underline-offset-2"
        >
          Don't trust us? Check the code
        </a>
      </p>
    </div>
  )
}
