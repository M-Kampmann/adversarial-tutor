import type { Message } from "./types"

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'CHAT') {
    handleChatRequest(message.payload)
      .then(sendResponse)
      .catch(error => sendResponse({ error: error.message }))
    return true // Keep channel open for async response
  }
})

async function handleChatRequest(payload: {
  messages: Message[]
  apiKey: string
  model: string
}) {
  const { messages, apiKey, model } = payload

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: messages.map(m => ({ role: m.role, content: m.content })),
        temperature: 0.7,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error?.message || 'API request failed')
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content

    if (!content) {
      throw new Error('No response from AI')
    }

    return { content }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw error
  }
}

// Initialize side panel
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: false })
  .catch((error) => console.error('Side panel setup error:', error))

export {}
