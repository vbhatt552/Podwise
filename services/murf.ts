import axios from "axios";


export const generateAudio = async () => {
    const data =  {
        text:"Hello I am Vipul Bhatt and I am a software engineer",
        voiceId:"en-IN-aarav"
    };
    const response = await axios.post("https://api.murf.ai/v1/speech/generate",data,{
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "api-key": process.env.MURF_API_KEY,
        },
    });
    return response.data.audioFile;
}