import axios from "axios";
import { voicePack } from "../utils/voicePack";
import { logger } from "../utils/debug-utils/logger";
import { withTiming } from "../utils/debug-utils/performance";
import { AppError } from "../utils/debug-utils/errorHandler";

export const generateAudio = async (conversation: any) => {
    const requestId = Math.random().toString(36).substr(2, 9);
    
    return withTiming(async () => {
        try {
            logger.debug(`[${requestId}] Starting audio generation`);
            
            if (!conversation || !Array.isArray(conversation) || conversation.length === 0) {
                throw new AppError('Invalid conversation data', 'INVALID_CONVERSATION', 400);
            }

            const text = `Hello I am ${voicePack[0].displayName} and we will discuss UP today` + conversation[0].content;
            logger.debug(`[${requestId}] Generated text for TTS`, { 
                textLength: text.length,
                voiceId: voicePack[0].voiceId,
                voiceName: voicePack[0].displayName
            });

            const data = {
                text: text,
                voiceId: voicePack[0].voiceId
            };

            const api_key = process.env.MURF_API_KEY;
            if (!api_key) {
                throw new AppError('Murf API key not configured', 'MISSING_API_KEY', 500);
            }

            logger.debug(`[${requestId}] Calling Murf API`);
            const response = await axios.post("https://api.murf.ai/v1/speech/generate", data, {
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "api-key": api_key,
                },
            });

            logger.info(`[${requestId}] Audio generated successfully`, {
                audioFile: response.data.audioFile ? 'Present' : 'Missing'
            });

            return response.data.audioFile;
        } catch (error) {
            logger.error(`[${requestId}] Audio generation failed`, {
                error: error instanceof Error ? error.message : 'Unknown error',
                conversationLength: conversation?.length || 0
            });
            throw error;
        }
    }, `generateAudio-${requestId}`);
}