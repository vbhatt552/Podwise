'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import UrlInput, { ConversationMessage } from './components/UrlInput'
import ConversationViewer from './components/ConversationViewer'
import AudioPlayer from './components/AudioPlayer'
import LoadingSpinner from './components/LoadingSpinner'

type AppState = 'input' | 'conversation' | 'generating-audio' | 'audio-ready'

export default function Home() {
  const [appState, setAppState] = useState<AppState>('input')
  const [conversation, setConversation] = useState<ConversationMessage[]>([])
  const [audioUrl, setAudioUrl] = useState('')

  const handleScriptGenerated = (newConversation: ConversationMessage[]) => {
    setConversation(newConversation)
    setAppState('conversation')
  }

  const handleGenerateAudio = async () => {
    setAppState('generating-audio')
    
    try {
      const response = await fetch('/api/generate-audio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conversation }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate audio')
      }

      const data = await response.json()
      setAudioUrl(data.audioUrl)
      setAppState('audio-ready')
    } catch (error) {
      console.error('Error generating audio:', error)
      setAppState('conversation') // Go back to conversation view
    }
  }

  const handleStartOver = () => {
    setAppState('input')
    setConversation([])
    setAudioUrl('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {appState === 'input' && (
            <UrlInput onScriptGenerated={handleScriptGenerated} />
          )}

          {appState === 'conversation' && (
            <ConversationViewer
              conversation={conversation}
              onGenerateAudio={handleGenerateAudio}
              isGeneratingAudio={false}
            />
          )}

          {appState === 'generating-audio' && (
            <LoadingSpinner message="Converting conversation to audio podcast..." />
          )}

          {appState === 'audio-ready' && (
            <div className="space-y-6">
              <AudioPlayer audioUrl={audioUrl} />
              
              <motion.button
                onClick={handleStartOver}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-md mx-auto bg-gray-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
              >
                Create Another Podcast
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
