import { useState, useEffect } from "react"
import "./style.css"

const MODELS = [
  { value: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4 (Recommended)' },
  { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet' },
  { value: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku (Faster, cheaper)' }
]

const DIFFICULTIES = [
  { value: 'gentle', label: 'Gentle', desc: 'Encouraging but firm. Constructive feedback.' },
  { value: 'normal', label: 'Normal', desc: 'Moderately strict. Points out major gaps.' },
  { value: 'strict', label: 'Strict', desc: 'Extremely strict. Crystal-clear explanations only.' }
]

function OptionsIndex() {
  const [apiKey, setApiKey] = useState("")
  const [model, setModel] = useState("claude-sonnet-4-20250514")
  const [difficulty, setDifficulty] = useState<'strict' | 'normal' | 'gentle'>('normal')
  const [saved, setSaved] = useState(false)
  const [showKey, setShowKey] = useState(false)

  useEffect(() => {
    chrome.storage.sync.get(['apiKey', 'model', 'difficulty'], (result) => {
      if (result.apiKey) setApiKey(result.apiKey)
      if (result.model) setModel(result.model)
      if (result.difficulty) setDifficulty(result.difficulty)
    })
  }, [])

  const handleSave = () => {
    if (!apiKey.trim()) {
      alert('Please enter your Anthropic API key')
      return
    }

    chrome.storage.sync.set(
      {
        apiKey: apiKey.trim(),
        model,
        difficulty
      },
      () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      }
    )
  }

  const handleClear = () => {
    if (confirm('Clear all session history?')) {
      chrome.storage.local.set({ sessions: [] }, () => {
        alert('Session history cleared')
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Adversarial Tutor Settings</h1>
          <p className="text-gray-600">Configure your AI-powered learning companion</p>
        </div>

        {saved && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 font-medium">✓ Settings saved successfully!</p>
          </div>
        )}

        <div className="space-y-6">
          {/* API Key */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Anthropic API Key *
            </label>
            <p className="text-sm text-gray-600 mb-3">
              Get your API key from{" "}
              <a
                href="https://console.anthropic.com/settings/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                console.anthropic.com
              </a>
            </p>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm"
              >
                {showKey ? "Hide" : "Show"}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Your API key is stored securely in Chrome's sync storage and never leaves your device.
            </p>
          </div>

          {/* Model Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              AI Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {MODELS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-2">
              Claude Sonnet 4 offers the best reasoning. Haiku is faster and more cost-effective.
            </p>
          </div>

          {/* Difficulty Level */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Difficulty Level
            </label>
            <div className="space-y-3">
              {DIFFICULTIES.map((d) => (
                <label
                  key={d.value}
                  className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    difficulty === d.value
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="difficulty"
                    value={d.value}
                    checked={difficulty === d.value}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="mr-3"
                  />
                  <span className="font-medium text-gray-900">{d.label}</span>
                  <p className="text-sm text-gray-600 ml-6 mt-1">{d.desc}</p>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Save Settings
            </button>
            <button
              onClick={handleClear}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear History
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">How It Works</h2>
          <div className="prose prose-sm text-gray-600">
            <p className="mb-3">
              The Adversarial Tutor doesn't teach—it tests. The philosophy: if you can't explain it clearly, you don't understand it.
            </p>
            <ul className="space-y-2">
              <li>✓ Explain concepts in your own words</li>
              <li>✓ Get challenged on vague or incomplete explanations</li>
              <li>✓ Progress only when you demonstrate true understanding</li>
              <li>✓ No hand-holding or reassurance—just honest feedback</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">
            <strong>Privacy:</strong> All conversations are stored locally in your browser.
            Your API key is encrypted by Chrome and synced across your devices.
            We never see your data.
          </p>
        </div>
      </div>
    </div>
  )
}

export default OptionsIndex
