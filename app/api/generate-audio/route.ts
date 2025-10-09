import { NextRequest, NextResponse } from 'next/server'
import { generateAudio } from '@/services/murf'
import { logger } from '@/utils/debug-utils/logger'
import { handleApiError } from '@/utils/debug-utils/errorHandler'

export async function POST(request: NextRequest) {
  const requestId = Math.random().toString(36).substr(2, 9);
  
  try {
    logger.info(`[${requestId}] Audio generation request started`);
    
    const { conversation } = await request.json();
    logger.debug(`[${requestId}] Processing conversation`, {
      messageCount: conversation?.length || 0,
      hasConversation: !!conversation
    });

    if (!conversation || !Array.isArray(conversation)) {
      logger.warn(`[${requestId}] Invalid conversation data`, {
        hasConversation: !!conversation,
        isArray: Array.isArray(conversation)
      });
      return NextResponse.json(
        { error: 'Conversation data is required', requestId },
        { status: 400 }
      );
    }

    logger.info(`[${requestId}] Generating audio for conversation with ${conversation.length} messages`);

    // Generate audio using Murf API
    const audioUrl = await generateAudio(conversation);
    
    logger.info(`[${requestId}] Audio generated successfully`, {
      audioUrl: audioUrl ? 'Present' : 'Missing',
      messageCount: conversation.length
    });

    return NextResponse.json({
      success: true,
      audioUrl: audioUrl,
      metadata: {
        requestId,
        duration: '3:45', // Mock duration - could be calculated from actual audio
        format: 'mp3',
        generatedAt: new Date().toISOString(),
        messageCount: conversation.length
      }
    });

  } catch (error) {
    const errorResponse = handleApiError(error, 'generate-audio');
    logger.error(`[${requestId}] Audio generation failed`, {
      error: errorResponse,
      requestId
    });
    
    return NextResponse.json(
      { 
        ...errorResponse,
        requestId
      },
      { status: errorResponse.code === 'INVALID_CONVERSATION' ? 400 : 500 }
    );
  }
}