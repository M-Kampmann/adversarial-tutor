import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  generateSessionId,
  createSession,
  addMessage,
  completeSession,
  isValidApiKey,
  getDefaultSettings,
  formatTimestamp,
  truncateText,
  countWords,
  isExplanationTooShort
} from '../utils'

describe('generateSessionId', () => {
  it('should generate a unique ID', () => {
    const id1 = generateSessionId()
    const id2 = generateSessionId()
    
    expect(id1).not.toBe(id2)
  })

  it('should start with "session-"', () => {
    const id = generateSessionId()
    
    expect(id.startsWith('session-')).toBe(true)
  })

  it('should contain a timestamp', () => {
    const before = Date.now()
    const id = generateSessionId()
    const after = Date.now()
    
    const parts = id.split('-')
    const timestamp = parseInt(parts[1])
    
    expect(timestamp).toBeGreaterThanOrEqual(before)
    expect(timestamp).toBeLessThanOrEqual(after)
  })
})

describe('createSession', () => {
  it('should create a session with topic', () => {
    const session = createSession('React Hooks')
    
    expect(session.topic).toBe('React Hooks')
    expect(session.status).toBe('active')
    expect(session.messages).toEqual([])
    expect(session.sourceUrl).toBeUndefined()
  })

  it('should create a session with topic and sourceUrl', () => {
    const session = createSession('React Hooks', 'https://react.dev')
    
    expect(session.topic).toBe('React Hooks')
    expect(session.sourceUrl).toBe('https://react.dev')
  })

  it('should have a valid createdAt timestamp', () => {
    const before = Date.now()
    const session = createSession('Test')
    const after = Date.now()
    
    expect(session.createdAt).toBeGreaterThanOrEqual(before)
    expect(session.createdAt).toBeLessThanOrEqual(after)
  })
})

describe('addMessage', () => {
  it('should add a message to the session', () => {
    const session = createSession('Test')
    const updated = addMessage(session, 'user', 'Hello')
    
    expect(updated.messages).toHaveLength(1)
    expect(updated.messages[0].role).toBe('user')
    expect(updated.messages[0].content).toBe('Hello')
  })

  it('should not mutate the original session', () => {
    const session = createSession('Test')
    const updated = addMessage(session, 'user', 'Hello')
    
    expect(session.messages).toHaveLength(0)
    expect(updated.messages).toHaveLength(1)
  })

  it('should preserve existing messages', () => {
    let session = createSession('Test')
    session = addMessage(session, 'user', 'First')
    session = addMessage(session, 'assistant', 'Second')
    
    expect(session.messages).toHaveLength(2)
    expect(session.messages[0].content).toBe('First')
    expect(session.messages[1].content).toBe('Second')
  })
})

describe('completeSession', () => {
  it('should set status to completed', () => {
    const session = createSession('Test')
    const completed = completeSession(session)
    
    expect(completed.status).toBe('completed')
  })

  it('should not mutate the original session', () => {
    const session = createSession('Test')
    const completed = completeSession(session)
    
    expect(session.status).toBe('active')
    expect(completed.status).toBe('completed')
  })
})

describe('isValidApiKey', () => {
  it('should return true for valid Anthropic key', () => {
    expect(isValidApiKey('sk-ant-1234567890abcdefghij')).toBe(true)
    expect(isValidApiKey('sk-ant-api03-1234567890abcdefghij')).toBe(true)
  })

  it('should return false for invalid keys', () => {
    expect(isValidApiKey('')).toBe(false)
    expect(isValidApiKey('invalid-key')).toBe(false)
    expect(isValidApiKey('sk-ant-short')).toBe(false)
    expect(isValidApiKey('sk-1234567890abcdefghij')).toBe(false) // OpenAI format
    expect(isValidApiKey(null as any)).toBe(false)
    expect(isValidApiKey(undefined as any)).toBe(false)
  })
})

describe('getDefaultSettings', () => {
  it('should return default settings', () => {
    const settings = getDefaultSettings()
    
    expect(settings.apiKey).toBe('')
    expect(settings.model).toBe('claude-sonnet-4-20250514')
    expect(settings.difficulty).toBe('normal')
  })
})

describe('formatTimestamp', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should show "Just now" for recent timestamps', () => {
    const now = Date.now()
    vi.setSystemTime(now)
    
    expect(formatTimestamp(now - 30000)).toBe('Just now') // 30 seconds ago
  })

  it('should show minutes ago', () => {
    const now = Date.now()
    vi.setSystemTime(now)
    
    expect(formatTimestamp(now - 5 * 60000)).toBe('5m ago')
    expect(formatTimestamp(now - 30 * 60000)).toBe('30m ago')
  })

  it('should show hours ago', () => {
    const now = Date.now()
    vi.setSystemTime(now)
    
    expect(formatTimestamp(now - 2 * 3600000)).toBe('2h ago')
    expect(formatTimestamp(now - 12 * 3600000)).toBe('12h ago')
  })

  it('should show days ago', () => {
    const now = Date.now()
    vi.setSystemTime(now)
    
    expect(formatTimestamp(now - 2 * 86400000)).toBe('2d ago')
    expect(formatTimestamp(now - 5 * 86400000)).toBe('5d ago')
  })
})

describe('truncateText', () => {
  it('should not truncate short text', () => {
    expect(truncateText('Hello', 10)).toBe('Hello')
  })

  it('should truncate long text with ellipsis', () => {
    expect(truncateText('Hello World!', 10)).toBe('Hello W...')
  })

  it('should handle exact length', () => {
    expect(truncateText('Hello', 5)).toBe('Hello')
  })
})

describe('countWords', () => {
  it('should count words correctly', () => {
    expect(countWords('Hello world')).toBe(2)
    expect(countWords('One two three four five')).toBe(5)
  })

  it('should handle extra whitespace', () => {
    expect(countWords('  Hello   world  ')).toBe(2)
  })

  it('should handle empty string', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('   ')).toBe(0)
  })
})

describe('isExplanationTooShort', () => {
  it('should return true for short explanations', () => {
    expect(isExplanationTooShort('Just this.')).toBe(true)
    expect(isExplanationTooShort('A few words only.')).toBe(true)
  })

  it('should return false for adequate explanations', () => {
    const adequate = 'This is a longer explanation that contains more than ten words in total.'
    expect(isExplanationTooShort(adequate)).toBe(false)
  })

  it('should respect custom minimum', () => {
    expect(isExplanationTooShort('Five words is just enough', 5)).toBe(false)
    expect(isExplanationTooShort('Four words only', 5)).toBe(true)
  })
})
