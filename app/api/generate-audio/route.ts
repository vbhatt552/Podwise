import { NextRequest, NextResponse } from 'next/server'
import { generateAudio } from '@/services/murf'
export async function POST(request: NextRequest) {
  try {
    const { conversation } = await request.json()

    if (!conversation || !Array.isArray(conversation)) {
      return NextResponse.json(
        { error: 'Conversation data is required' },
        { status: 400 }
      )
    }

    // TODO: Replace with actual Murf TTS API implementation
    // This is a mock response for now
    console.log('Generating audio for conversation with', conversation.length, 'messages')

    // Simulate processing time (TTS generation can take a while)
    await new Promise(resolve => setTimeout(resolve, 5000))

    // Mock audio URL - in real implementation, this would be the actual audio file URL
    const mockAudioUrl = await generateAudio(conversation);

    return NextResponse.json({
      success: true,
      audioUrl: mockAudioUrl,
      metadata: {
        duration: '3:45', // Mock duration
        format: 'mp3',
        generatedAt: new Date().toISOString(),
        messageCount: conversation.length
      }
    })

  } catch (error) {
    console.error('Error generating audio:', error)
    return NextResponse.json(
      { error: 'Failed to generate audio' },
      { status: 500 }
    )
  }
}