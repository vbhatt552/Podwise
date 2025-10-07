import { NextRequest, NextResponse } from 'next/server'
import { generateScript } from '@/services/gemini.service'
import { scrapedContent } from '@/services/contentScraping'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }

    // Scrape content from URL
    const articleContent = await scrapedContent(url);
    
    // Generate conversation using Gemini
    const conversation = await generateScript(articleContent);

    return NextResponse.json({
      success: true,
      conversation: conversation,
      metadata: {
        sourceUrl: url,
        generatedAt: new Date().toISOString(),
        messageCount: conversation.length
      }
    })

  } catch (error) {
    console.error('Error generating script:', error)
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    )
  }
}