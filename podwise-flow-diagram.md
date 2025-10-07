# 🎙️ PodWise Application Flow Diagram

```mermaid
graph TD
    A["User enters website URL"] --> B["UrlInput Component"]
    B --> C["POST /api/generate-script"]
    C --> D["LoadingSpinner: Analyzing webpage..."]
    D --> E["ConversationViewer: Display chat bubbles"]
    E --> F["User clicks Generate Audio"]
    F --> G["POST /api/generate-audio"]
    G --> H["LoadingSpinner: Converting to audio..."]
    H --> I["AudioPlayer: Play podcast"]
    I --> J["Download/Share options"]
    J --> K["Create Another Podcast"]
    K --> A

    subgraph "Frontend Components"
        B
        D
        E
        H
        I
    end

    subgraph "API Routes"
        C
        G
    end

    subgraph "User Actions"
        A
        F
        J
        K
    end

    style A fill:#e1f5fe
    style I fill:#c8e6c9
    style C fill:#fff3e0
    style G fill:#fff3e0
```

## 🏗️ Architecture Overview

```mermaid
graph TB
    subgraph "Frontend Layer"
        A["Next.js 15 App Router"]
        B["React Components"]
        C["Tailwind CSS"]
        D["Framer Motion"]
    end

    subgraph "Component Layer"
        E["Header.tsx"]
        F["UrlInput.tsx"]
        G["ConversationViewer.tsx"]
        H["AudioPlayer.tsx"]
        I["LoadingSpinner.tsx"]
    end

    subgraph "API Layer"
        J["/api/generate-script"]
        K["/api/generate-audio"]
    end

    subgraph "External Services"
        L["Gemini API"]
        M["Murf TTS API"]
        N["File Storage"]
    end

    A --> B
    B --> E
    B --> F
    B --> G
    B --> H
    B --> I
    F --> J
    G --> K
    J --> L
    K --> M
    K --> N

    style A fill:#bbdefb
    style L fill:#c8e6c9
    style M fill:#c8e6c9
    style N fill:#c8e6c9
```

## 🔄 State Management Flow

```mermaid
stateDiagram-v2
    [*] --> input: App starts
    input --> conversation: Script generated
    conversation --> generating_audio: User clicks Generate Audio
    generating_audio --> audio_ready: Audio generated
    audio_ready --> input: Start over

    state input {
        [*] --> url_input
        url_input --> loading_script
        loading_script --> [*]
    }

    state conversation {
        [*] --> display_chat
        display_chat --> [*]
    }

    state generating_audio {
        [*] --> processing
        processing --> [*]
    }

    state audio_ready {
        [*] --> audio_player
        audio_player --> [*]
    }
```

## 🧩 Component Hierarchy

```mermaid
graph TD
    A["App Root"] --> B["Header Component"]
    A --> C["Main Page"]
    C --> D["UrlInput Component"]
    C --> E["ConversationViewer Component"]
    C --> F["AudioPlayer Component"]
    C --> G["LoadingSpinner Component"]

    D --> H["URL Form"]
    D --> I["Submit Button"]
    D --> J["Error Display"]

    E --> K["Chat Bubbles"]
    E --> L["Generate Audio Button"]

    F --> M["Audio Controls"]
    F --> N["Download Button"]
    F --> O["Share Button"]

    G --> P["Spinner Animation"]
    G --> Q["Loading Message"]

    style A fill:#e3f2fd
    style C fill:#f3e5f5
    style D fill:#fff8e1
    style E fill:#e8f5e8
    style F fill:#fce4ec
    style G fill:#f1f8e9
```

## 📊 Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Frontend
    participant API as API Routes
    participant AI as AI Services
    participant TTS as TTS Services

    U->>UI: Enter URL
    UI->>API: POST /generate-script
    API->>AI: Analyze content
    AI-->>API: Return conversation
    API-->>UI: JSON response
    UI->>U: Show conversation

    U->>UI: Click Generate Audio
    UI->>API: POST /generate-audio
    API->>TTS: Convert to speech
    TTS-->>API: Return audio URL
    API-->>UI: Audio file URL
    UI->>U: Show audio player
```

## 🎯 Key Features

- **Modern UI**: Gradient backgrounds, smooth animations
- **Responsive Design**: Works on all devices
- **Real-time Feedback**: Loading states and progress indicators
- **Audio Controls**: Play, pause, download, share
- **Error Handling**: Graceful error messages
- **State Management**: Clean flow between app states
- **TypeScript**: Full type safety
- **Mock APIs**: Ready for real integration
