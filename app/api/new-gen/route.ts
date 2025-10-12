import { NextRequest, NextResponse } from 'next/server'
import { getSpeech } from '@/services/temp-murf'

export async function POST(request: NextRequest) {
    try{
    const response = await getSpeech();
    return new NextResponse(Buffer.from(response),{
        headers:{
            'Content-Type': 'audio/mpeg',
        },
    });
}catch(error){
    return NextResponse.json({error:'Failed to get speech'},{status:500});
}
}