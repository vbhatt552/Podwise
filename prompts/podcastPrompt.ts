//add article content to the prompt
export const podcastPrompt = (articleContent: string) => `
You are an AI scriptwriter creating a **two-voice podcast** based on the following article:

"""${articleContent}"""

Instructions:

1. Convert the article content into a **dialogue** between a "host" and a "guest".
2. The "host" introduces topics, asks questions, and guides the conversation.
3. The "guest" explains the concepts, gives insights, and responds naturally.
4. Keep each line concise (1–3 sentences) for smooth TTS conversion.
5. Make it engaging, conversational, and informative.
6. Generate at least 10–15 dialogue turns (more if the content is long).

**IMPORTANT: Return ONLY valid JSON, no markdown formatting, no code blocks, no explanations.**

Return in this exact format:
[
  {
    "role": "host",
    "content": "First line of the host introducing the topic."
  },
  {
    "role": "guest",
    "content": "Guest responds here with informative content."
  }
]

Do not include any extra text, explanations, or comments outside the JSON. Ensure the output is **well-formed JSON** that can be parsed programmatically.
`;