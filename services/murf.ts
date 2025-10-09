import axios from "axios";


export const generateAudio = async (conversation: any) => {
    const text = conversation[0].content;
    const data =  {
        text:text,
        voiceId:"en-IN-aarav"
    };
    const api_key = process.env.MURF_API_KEY;
    const response = await axios.post("https://api.murf.ai/v1/speech/stream",data,{
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "api-key": api_key,
        },
    });
    return response.data.audioFile;
}