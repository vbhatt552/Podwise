import axios from "axios";

const data = {
  text: "HEY THERE![pause 1s] VIPUL THIS SIDE",
  voiceId: "en-IN-aarav",
};

export const getSpeech = async () => {
  try {
    const response = await axios.post<ArrayBuffer>(
      "https://api.murf.ai/v1/speech/stream",
      data,
      {
        headers: {
          "api-key": process.env.MURF_API_KEY as string,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer", // ✅ important for audio
      }
    );

    console.log("✅ Murf API call successful");
    return response.data; // this is binary audio data
  } catch (error: any) {
    console.error("Error in Murf API:", error.response?.data || error.message);
    throw error;
  }
};
