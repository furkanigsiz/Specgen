import { NextRequest, NextResponse } from 'next/server'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { SaveHistoryRequest, SaveHistoryResponse } from '@/lib/types'

export async function POST(request: NextRequest): Promise<NextResponse<SaveHistoryResponse>> {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Supabase is not configured. Running in local-only mode.' },
        { status: 503 }
      )
    }

    const body: SaveHistoryRequest = await request.json()
    const { platformType, techStack, idea, specs, projectName } = body

    if (!platformType || !idea || !specs) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase!
      .from('spec_generations')
      .insert({
        platform_type: platformType,
        tech_stack: techStack || [],
        idea: idea.trim(),
        requirements_md: specs.requirements,
        design_md: specs.design,
        tasks_md: specs.tasks,
        project_name: projectName || null
      })
      .select('id')
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to save generation history.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      id: data.id
    })
  } catch (error) {
    console.error('History save error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save generation history.' },
      { status: 500 }
    )
  }
}
