"use client"

import { useCallback, useEffect, useState, useRef } from "react"
import { toast } from "sonner"
import { useWizard } from "@/lib/use-wizard"
import { PlatformSelector } from "./platform-selector"
import { IdeaInput } from "./idea-input"
import { TechStackSelector } from "./tech-stack-selector"
import { LoadingState } from "./loading-state"
import { SpecPreview } from "./spec-preview"
import { ApiKeyInput } from "./api-key-input"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"
import type { GenerateResponse, GeneratedSpecs, SaveHistoryResponse, WizardStep } from "@/lib/types"
import { isSupabaseConfigured } from "@/lib/supabase"

const STEP_ORDER: WizardStep[] = ['platform', 'idea', 'techStack', 'generating', 'result']

export function WizardContainer() {
  const {
    state,
    selectPlatform,
    setIdea,
    submitIdea,
    toggleTech,
    skipTechStack,
    letAIDecideTechStack,
    submitTechStack,
    setResult,
    setError,
    clearError,
    goBack,
    reset,
    setApiKey,
    initApiKey,
  } = useWizard()

  useEffect(() => {
    initApiKey()
  }, [initApiKey])

  const [isAnimating, setIsAnimating] = useState(false)
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward')
  const [projectName, setProjectName] = useState("")
  const [generationPhase, setGenerationPhase] = useState<'requirements' | 'design' | 'tasks'>('requirements')
  const prevStepRef = useRef<WizardStep>(state.step)

  const handleStepChange = useCallback(() => {
    const prevIndex = STEP_ORDER.indexOf(prevStepRef.current)
    const currentIndex = STEP_ORDER.indexOf(state.step)
    setAnimationDirection(currentIndex >= prevIndex ? 'forward' : 'backward')
    prevStepRef.current = state.step
    
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 300)
    return () => clearTimeout(timer)
  }, [state.step])

  useEffect(() => {
    handleStepChange()
  }, [state.step, handleStepChange])

  const saveHistory = useCallback(async (specs: GeneratedSpecs, name: string) => {
    if (!state.platformType || !isSupabaseConfigured()) return

    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformType: state.platformType,
          techStack: state.techStack,
          idea: state.idea,
          specs,
          projectName: name,
        }),
      })

      const data: SaveHistoryResponse = await response.json()
      if (!data.success) {
        console.warn("Failed to save history:", data.error)
      }
    } catch (err) {
      console.warn("History save error:", err)
    }
  }, [state.platformType, state.techStack, state.idea])

  const generateSpecs = useCallback(async () => {
    if (!state.platformType) return

    setGenerationPhase('requirements')
    const phaseTimer1 = setTimeout(() => setGenerationPhase('design'), 4000)
    const phaseTimer2 = setTimeout(() => setGenerationPhase('tasks'), 8000)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformType: state.platformType,
          idea: state.idea,
          techStack: state.techStack,
          letAIDecideTechStack: state.letAIDecideTechStack,
          apiKey: state.apiKey || undefined,
        }),
      })

      const data: GenerateResponse = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate specs")
      }

      clearTimeout(phaseTimer1)
      clearTimeout(phaseTimer2)

      if (data.specs) {
        setResult(data.specs)
        const name = data.projectName || "project"
        setProjectName(name)
        toast.success("Specs generated successfully!")
        saveHistory(data.specs, name)
      }
    } catch (err) {
      clearTimeout(phaseTimer1)
      clearTimeout(phaseTimer2)
      const message = err instanceof Error ? err.message : "An unexpected error occurred"
      setError(message)
      toast.error(message)
    }
  }, [state.platformType, state.idea, state.techStack, state.letAIDecideTechStack, state.apiKey, setResult, setError, saveHistory])

  useEffect(() => {
    if (state.step === "generating") {
      generateSpecs()
    }
  }, [state.step, generateSpecs])

  const renderStep = () => {
    switch (state.step) {
      case "platform":
        return (
          <div className="space-y-8">
            <PlatformSelector
              onSelect={selectPlatform}
              selected={state.platformType}
            />
            <div className="max-w-md mx-auto">
              <ApiKeyInput value={state.apiKey} onChange={setApiKey} />
            </div>
          </div>
        )

      case "idea":
        return (
          <IdeaInput
            value={state.idea}
            onChange={setIdea}
            onSubmit={submitIdea}
            onBack={goBack}
            error={state.error}
          />
        )

      case "techStack":
        return state.platformType ? (
          <TechStackSelector
            platformType={state.platformType}
            selected={state.techStack}
            onToggle={toggleTech}
            onSkip={skipTechStack}
            onSubmit={submitTechStack}
            onBack={goBack}
            onLetAIDecide={letAIDecideTechStack}
          />
        ) : null

      case "generating":
        return <LoadingState message="Generating your specs..." currentPhase={generationPhase} />

      case "result":
        return state.generatedSpecs ? (
          <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
            <SpecPreview 
              specs={state.generatedSpecs} 
              projectName={projectName}
              techStack={state.techStack}
              platformType={state.platformType || undefined}
            />
            <div className="flex justify-center">
              <Button onClick={reset} variant="outline" className="gap-2 active:scale-95 transition-transform">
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
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Start New Project
              </Button>
            </div>
          </div>
        ) : null

      default:
        return null
    }
  }

  return (
    <div className="w-full">
      {state.error && state.step !== "idea" && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg animate-slide-down">
          <div className="flex items-start gap-3">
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
              className="text-destructive flex-shrink-0 mt-0.5"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
            <div className="flex-1">
              <p className="text-sm text-destructive font-medium">Something went wrong</p>
              <p className="text-sm text-destructive/80 mt-1">{state.error}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearError}
              className="text-destructive hover:text-destructive hover:bg-destructive/10 active:scale-95 transition-transform"
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      <div
        className={cn(
          "transition-all duration-300 ease-out",
          isAnimating 
            ? cn(
                "opacity-0",
                animationDirection === 'forward' ? "translate-y-3" : "-translate-y-3"
              )
            : "opacity-100 translate-y-0"
        )}
      >
        {renderStep()}
      </div>
    </div>
  )
}
