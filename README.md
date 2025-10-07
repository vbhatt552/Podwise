# 🎙️ PodWise

Turn any article or webpage into an engaging AI-generated podcast conversation.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧩 Features

- **URL Input**: Enter any website URL to analyze
- **AI Conversation**: Generate host-guest dialogue from content
- **Audio Generation**: Convert conversation to podcast audio
- **Modern UI**: Beautiful, responsive design with animations
- **Audio Player**: Built-in controls for playback, download, and sharing

## 🛠️ Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## 📁 Project Structure

```
app/
├── (main)/
│   ├── components/
│   │   ├── Header.tsx           # App logo and tagline
│   │   ├── UrlInput.tsx         # URL input form
│   │   ├── ConversationViewer.tsx # Chat bubble display
│   │   ├── AudioPlayer.tsx      # Audio controls
│   │   └── LoadingSpinner.tsx   # Loading states
│   └── page.tsx                 # Main app page
├── api/
│   ├── generate-script/route.ts # Script generation API
│   └── generate-audio/route.ts   # Audio generation API
└── globals.css                  # Global styles
```

## 🔧 API Integration

The app currently uses mock data for demonstration. To integrate with real services:

1. **Script Generation** (`/api/generate-script`):
   - Replace mock conversation with actual AI service
   - Integrate with Gemini API or similar

2. **Audio Generation** (`/api/generate-audio`):
   - Replace mock audio URL with Murf TTS API
   - Handle file upload and storage

## 🎨 Customization

- Modify colors in `tailwind.config.js`
- Update animations in component files
- Customize conversation templates in API routes

## 📝 Next Steps

1. Integrate with Gemini API for content analysis
2. Connect to Murf TTS for audio generation
3. Add user authentication
4. Implement podcast storage and management
5. Add more voice options and customization

---

Built with ❤️ using Next.js and modern web technologies.
