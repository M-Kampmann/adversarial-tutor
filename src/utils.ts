import type { Session, Message, Settings } from './types'

/**
 * Generate a unique session ID
 */
export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Create a new tutoring session
 */
export function createSession(topic: string, sourceUrl?: string): Session {
  return {
    id: generateSessionId(),
    topic,
    sourceUrl,
    messages: [],
    createdAt: Date.now(),
    status: 'active'
  }
}

/**
 * Add a message to a session
 */
export function addMessage(session: Session, role: Message['role'], content: string): Session {
  return {
    ...session,
    messages: [
      ...session.messages,
      { role, content, timestamp: Date.now() }
    ]
  }
}

/**
 * Mark session as completed
 */
export function completeSession(session: Session): Session {
  return {
    ...session,
    status: 'completed'
  }
}

/**
 * Validate API key format (basic check)
 */
export function isValidApiKey(apiKey: string): boolean {
  if (!apiKey || typeof apiKey !== 'string') return false
  // Anthropic keys start with 'sk-ant-' and are at least 20 chars
  return apiKey.startsWith('sk-ant-') && apiKey.length >= 20
}

/**
 * Get default settings
 */
export function getDefaultSettings(): Settings {
  return {
    apiKey: '',
    model: 'claude-sonnet-4-20250514',
    difficulty: 'normal'
  }
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  
  return date.toLocaleDateString()
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength - 3) + '...'
}

/**
 * Count words in text
 */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length
}

/**
 * Check if explanation is too short (likely hand-wavy)
 */
export function isExplanationTooShort(text: string, minWords: number = 10): boolean {
  return countWords(text) < minWords
}
