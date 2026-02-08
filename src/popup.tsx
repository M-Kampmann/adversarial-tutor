import { useState, useEffect } from "react"
import "./style.css"

interface Session {
  id: string
  topic: string
  createdAt: number
  status: 'active' | 'completed'
}

function IndexPopup() {
  const [topic, setTopic] = useState("")
  const [sourceUrl, setSourceUrl] = useState("")
  const [sessions, setSessions] = useState<Session[]>([])
  const [hasApiKey, setHasApiKey] = useState(false)

  useEffect(() => {
    // Check if API key is set
    chrome.storage.sync.get(['apiKey'], (result) => {
      setHasApiKey(!!result.apiKey)
    })

    // Load session history
    chrome.storage.local.get(['sessions'], (result) => {
      if (result.sessions) {
        setSessions(result.sessions.slice(0, 5)) // Show last 5
      }
    })
  }, [])

  const handleStartSession = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic')
      return
    }

    if (!hasApiKey) {
      alert('Please set your Anthropic API key in the options page')
      chrome.runtime.openOptionsPage()
      return
    }

    const sessionId = Date.now().toString()
    const newSession = {
      id: sessionId,
      topic: topic.trim(),
      sourceUrl: sourceUrl.trim() || undefined,
      messages: [],
      createdAt: Date.now(),
      status: 'active' as const
    }

    // Save session
    chrome.storage.local.get(['sessions'], (result) => {
      const sessions = result.sessions || []
      sessions.unshift(newSession)
      chrome.storage.local.set({ sessions, currentSession: newSession })
    })

    // Open side panel
    chrome.sidePanel.open({ windowId: (await chrome.windows.getCurrent()).id })
    
    // Clear form
    setTopic("")
    setSourceUrl("")
  }

  const openSession = async (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId)
    if (session) {
      chrome.storage.local.set({ currentSession: session })
      chrome.sidePanel.open({ windowId: (await chrome.windows.getCurrent()).id })
    }
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    
    if (diff < 3600000) {
      return `${Math.floor(diff / 60000)}m ago`
    } else if (diff < 86400000) {
      return `${Math.floor(diff / 3600000)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <div className="w-[400px] p-4 bg-white">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Adversarial Tutor</h1>
        <p className="text-sm text-gray-600">Test your understanding, don't just read</p>
      </div>

      {!hasApiKey && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">Setup required:</span>{" "}
            <button
              onClick={() => chrome.runtime.openOptionsPage()}
              className="underline hover:text-yellow-900"
            >
              Configure your Anthropic API key
            </button>
          </p>
        </div>
      )}

      <div className="space-y-3 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Topic *
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., How transformers work in ML"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && handleStartSession()}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Source URL (optional)
          </label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleStartSession}
          disabled={!topic.trim() || !hasApiKey}
          className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Start Session
        </button>
      </div>

      {sessions.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Recent Sessions</h2>
          <div className="space-y-2">
            {sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => openSession(session.id)}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium text-gray-900 text-sm truncate">
                  {session.topic}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatDate(session.createdAt)}
                  <span className={`ml-2 ${session.status === 'active' ? 'text-blue-600' : 'text-green-600'}`}>
                    {session.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200">
        <button
          onClick={() => chrome.runtime.openOptionsPage()}
          className="text-sm text-gray-600 hover:text-gray-900"
        >
          ⚙️ Settings
        </button>
      </div>
    </div>
  )
}

export default IndexPopup
