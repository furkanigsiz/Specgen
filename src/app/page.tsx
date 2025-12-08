"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { FileText, Zap, Layers, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WizardContainer } from "@/components/wizard-container"

const ThemeToggle = dynamic(() => import("@/components/theme-toggle").then(mod => ({ default: mod.ThemeToggle })), { ssr: false })

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/40 via-background to-background dark:from-amber-950/20" />
      
      <header className="relative border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
            SpecGen
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link href="/how-to-implement">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground active:scale-95 transition-transform">
                <BookOpen className="size-4" />
                <span className="hidden sm:inline">How to Use</span>
              </Button>
            </Link>
            <Link href="/examples">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground active:scale-95 transition-transform">
                <FileText className="size-4" />
                <span className="hidden sm:inline">Examples</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative">
        <section className="container mx-auto px-4 sm:px-6 pt-8 sm:pt-12 md:pt-24 pb-6 sm:pb-8 md:pb-12">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              <Zap className="size-3 sm:size-3.5" />
              AI-Powered Documentation
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4 bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text">
              Turn Your App Idea Into
              <span className="block text-amber-600 dark:text-amber-500">Professional Specs</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto px-2">
              Generate comprehensive requirements, design documents, and implementation tasks in seconds. 
              Just describe your idea and let AI do the heavy lifting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mb-8 sm:mb-12">
            <FeatureCard 
              icon={<FileText className="size-4" />}
              title="Requirements"
              description="EARS-compliant specs"
            />
            <FeatureCard 
              icon={<Layers className="size-4" />}
              title="Design Docs"
              description="Architecture & models"
            />
            <FeatureCard 
              icon={<Zap className="size-4" />}
              title="Task Lists"
              description="Actionable steps"
            />
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-xl sm:rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-4 sm:p-6 md:p-8 shadow-sm">
              <WizardContainer />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border/40 py-4 sm:py-6">
        <div className="container mx-auto px-4 sm:px-6 text-center text-xs sm:text-sm text-muted-foreground">
          No PMs were mass-produced in the making of this tool 🤖
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border/40 active:scale-[0.98] transition-transform touch-manipulation">
      <div className="size-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="text-left">
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
    </div>
  )
}
