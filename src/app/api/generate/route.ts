import { NextRequest, NextResponse } from 'next/server'
import { getGeminiModel, isGeminiConfigured } from '@/lib/gemini'
import { getRequirementsPrompt, getDesignPrompt, getTasksPrompt, extractProjectName } from '@/lib/prompts'
import { GenerateRequest, GenerateResponse, GeneratedSpecs } from '@/lib/types'

async function generateContent(prompt: string, apiKey?: string): Promise<string> {
  const model = getGeminiModel(apiKey)
  const result = await model.generateContent(prompt)
  const response = result.response
  return response.text()
}

export async function POST(request: NextRequest): Promise<NextResponse<GenerateResponse>> {
  try {
    if (!isGeminiConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Gemini API is not configured. Please set GEMINI_API_KEY.' },
        { status: 500 }
      )
    }

    const body: GenerateRequest = await request.json()
    const { platformType, idea, techStack, letAIDecideTechStack, apiKey } = body

    if (!apiKey && !isGeminiConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Please provide your Gemini API key.' },
        { status: 400 }
      )
    }

    if (!platformType || !idea) {
      return NextResponse.json(
        { success: false, error: 'Platform type and idea are required.' },
        { status: 400 }
      )
    }

    if (idea.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: 'Idea must be at least 10 characters.' },
        { status: 400 }
      )
    }

    const context = {
      platformType,
      idea: idea.trim(),
      techStack: techStack || [],
      letAIDecideTechStack: letAIDecideTechStack || false
    }

    const [requirements, design, tasks] = await Promise.all([
      generateContent(getRequirementsPrompt(context), apiKey),
      generateContent(getDesignPrompt(context), apiKey),
      generateContent(getTasksPrompt(context), apiKey)
    ])

    const specs: GeneratedSpecs = {
      requirements: cleanMarkdownOutput(requirements),
      design: cleanMarkdownOutput(design),
      tasks: cleanMarkdownOutput(tasks)
    }


    const projectName = extractProjectName(idea)

    return NextResponse.json({
      success: true,
      specs,
      projectName
    })
  } catch (error) {
    console.error('Generation error:', error)
    
    if (error instanceof Error && error.message.includes('429')) {
      return NextResponse.json(
        { success: false, error: 'Rate limit exceeded. Please try again in a few moments.' },
        { status: 429 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to generate specs. Please try again.' },
      { status: 500 }
    )
  }
}

function cleanMarkdownOutput(content: string): string {
  let cleaned = content.trim()
  if (cleaned.startsWith('```markdown')) {
    cleaned = cleaned.slice(11)
  } else if (cleaned.startsWith('```md')) {
    cleaned = cleaned.slice(5)
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3)
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3)
  }
  return cleaned.trim()
}
