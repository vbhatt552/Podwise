import {voicePack} from "@/utils/voicePack";

export interface VoiceAssigner {
hostVoice:string;
guestVoice:string;
}

export const getVoiceAssignment = (): VoiceAssigner =>{
const hostVoices = voicePack.filter(v=>v.displayName.includes("(F)"));
const guestVoices = voicePack.filter(v=>v.displayName.includes("(M)"));

return{
    hostVoice:hostVoices[0].voiceId||'en-IN-isha',
    guestVoice:guestVoices[0].voiceId||'en-IN-aarav'
};
};

export const getVoiceForRole = (role:string):string=>{
    if(role==='host'){
        return getVoiceAssignment().hostVoice;
    }
    return getVoiceAssignment().guestVoice;
};

