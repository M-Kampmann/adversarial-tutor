import { useState, useEffect, useRef } from "react"
import "./style.css"
import type { Message, Session, Settings } from "./types"
import { SYSTEM_PROMPT_TEMPLATE, DIFFICULTY_PROMPTS } from "./types"

function SidePanel() {
  const [session, setSession] = useState<Session | null>(null)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState<Settings | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load current session and settings
    chrome.storage.local.get(['currentSession'], (result) => {
      if (result.currentSession) {
        setSession(result.currentSession)
      }
    })

    chrome.storage.sync.get(['apiKey', 'model', 'difficulty'], (result) => {
      setSettings({
        apiKey: result.apiKey || '',
        model: result.model || 'claude-sonnet-4-20250514',
        difficulty: result.difficulty || 'normal'
      })
    })
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [session?.messages])

  const sendMessage = async () => {
    if (!input.trim() || !session || !settings?.apiKey) return

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: Date.now()
    }

    // Update UI immediately
    const updatedSession = {
      ...session,
      messages: [...session.messages, userMessage]
    }
    setSession(updatedSession)
    setInput("")
    setLoading(true)

    try {
      // Call background script to handle OpenAI API
      const response = await chrome.runtime.sendMessage({
        type: 'CHAT',
        payload: {
          messages: buildMessages(updatedSession),
          apiKey: settings.apiKey,
          model: settings.model
        }
      })

      if (response.error) {
        throw new Error(response.error)
      }

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.content,
        timestamp: Date.now()
      }

      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, assistantMessage]
      }

      setSession(finalSession)

      // Save to storage
      chrome.storage.local.get(['sessions'], (result) => {
        const sessions = result.sessions || []
        const index = sessions.findIndex((s: Session) => s.id === session.id)
        if (index !== -1) {
          sessions[index] = finalSession
        }
        chrome.storage.local.set({ sessions, currentSession: finalSession })
      })

    } catch (error) {
      console.error('Chat error:', error)
      alert(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const buildMessages = (session: Session): Message[] => {
    const systemPrompt = SYSTEM_PROMPT_TEMPLATE(
      session.topic,
      session.sourceUrl
    ) + (settings ? DIFFICULTY_PROMPTS[settings.difficulty] : '')

    return [
      { role: 'system', content: systemPrompt },
      ...session.messages
    ]
  }

  const markComplete = () => {
    if (!session) return
    
    const updatedSession = { ...session, status: 'completed' as const }
    setSession(updatedSession)

    chrome.storage.local.get(['sessions'], (result) => {
      const sessions = result.sessions || []
      const index = sessions.findIndex((s: Session) => s.id === session.id)
      if (index !== -1) {
        sessions[index] = updatedSession
      }
      chrome.storage.local.set({ sessions, currentSession: updatedSession })
    })
  }

  const startNewSession = () => {
    chrome.action.openPopup()
  }

  if (!session) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50 p-8">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Active Session</h2>
          <p className="text-gray-600 mb-4">Open the extension popup to start a new tutoring session</p>
          <button
            onClick={startNewSession}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Start Session
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-gray-900">{session.topic}</h1>
            {session.sourceUrl && (
              <a
                href={session.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                View source →
              </a>
            )}
          </div>
          <div className="flex gap-2">
            {session.status === 'active' && (
              <button
                onClick={markComplete}
                className="text-sm px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                ✓ I Understand
              </button>
            )}
            <button
              onClick={startNewSession}
              className="text-sm px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              New Session
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {session.messages.length === 0 && (
          <div className="text-center py-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="font-semibold text-blue-900 mb-2">Ready to test your understanding?</h3>
              <p className="text-sm text-blue-800">
                Explain the core concept in your own words. I'll challenge any gaps or unclear statements.
                You advance only when your explanation is precise.
              </p>
            </div>
          </div>
        )}

        {session.messages.map((message, idx) => (
          message.role !== 'system' && (
            <div
              key={idx}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-900'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          )
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        {session.status === 'completed' ? (
          <div className="text-center py-4 bg-green-50 rounded-lg">
            <p className="text-green-800 font-medium">✓ Session Complete!</p>
            <p className="text-sm text-green-700 mt-1">You've demonstrated clear understanding.</p>
          </div>
        ) : (
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage()
                }
              }}
              placeholder="Explain the concept in your own words..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SidePanel
