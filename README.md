# 🎙️ PodWise

Turn any article or webpage into an engaging AI-generated podcast conversation.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create `.env.local` file:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧩 Features

- **URL Input**: Enter any website URL to analyze
- **AI Conversation**: Generate host-guest dialogue from content using Gemini AI
- **Audio Generation**: Convert conversation to podcast audio (mock implementation)
- **Modern UI**: Beautiful, responsive design with animations
- **Audio Player**: Built-in controls for playback, download, and sharing

## 🛠️ Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Google Gemini AI** for content generation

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
services/
├── gemini.service.ts            # Gemini AI integration
└── contentScraping.ts           # Web content extraction
prompts/
└── podcastPrompt.ts             # AI prompt templates
```

## 🔧 API Integration

### **Current Status:**
- ✅ **Frontend Complete**: All UI components and interactions
- ✅ **Gemini Integration**: Working AI conversation generation
- ⏳ **Content Scraping**: Static content (ready for real implementation)
- ⏳ **Audio Generation**: Mock implementation (ready for Murf TTS)

### **To Complete Integration:**

1. **Content Scraping** (`services/contentScraping.ts`):
   - Replace static content with actual URL scraping
   - Add HTML parsing (cheerio/jsdom)
   - Extract clean text from web pages

2. **Audio Generation** (`/api/generate-audio`):
   - Connect to Murf TTS API
   - Handle file upload and storage
   - Return actual audio file URLs

## 🎨 UI Features

- **Modern Design**: Gradient backgrounds and smooth animations
- **Responsive Layout**: Works on desktop and mobile
- **Interactive Components**: Hover effects and smooth transitions
- **Loading States**: Clear feedback during processing
- **Error Handling**: Graceful error messages

## 🚀 Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

## 🔑 Environment Variables

Create `.env.local`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 📝 Next Steps

1. **Implement Real Content Scraping**:
   - Add cheerio for HTML parsing
   - Extract clean text from web pages
   - Handle different content types

2. **Integrate Murf TTS**:
   - Connect to Murf API
   - Generate actual audio files
   - Handle file storage

3. **Add Advanced Features**:
   - User authentication
   - Podcast library
   - Custom voice selection
   - Advanced audio controls

---

**Built with ❤️ using Next.js 15 and modern web technologies**