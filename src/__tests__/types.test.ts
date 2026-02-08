import { describe, it, expect } from 'vitest'
import { 
  SYSTEM_PROMPT_TEMPLATE, 
  DIFFICULTY_PROMPTS,
  type Message,
  type Session,
  type Settings
} from '../types'

describe('SYSTEM_PROMPT_TEMPLATE', () => {
  it('should generate prompt with topic only', () => {
    const prompt = SYSTEM_PROMPT_TEMPLATE('React Hooks')
    
    expect(prompt).toContain('Topic: React Hooks')
    expect(prompt).toContain('Act as an adversarial tutor')
    expect(prompt).toContain('Your job is NOT to explain')
    expect(prompt).not.toContain('Sources:')
  })

  it('should generate prompt with topic and source URL', () => {
    const prompt = SYSTEM_PROMPT_TEMPLATE('React Hooks', 'https://react.dev/reference/react')
    
    expect(prompt).toContain('Topic: React Hooks')
    expect(prompt).toContain('Sources: https://react.dev/reference/react')
  })

  it('should include all 5 core rules', () => {
    const prompt = SYSTEM_PROMPT_TEMPLATE('Any Topic')
    
    expect(prompt).toContain('Ask user to explain the core idea')
    expect(prompt).toContain('unclear, incomplete, or hand-wavy')
    expect(prompt).toContain('Do NOT let them move forward')
    expect(prompt).toContain("can't explain it to a 5th grader")
    expect(prompt).toContain('Do NOT reassure. Correct or block')
  })
})

describe('DIFFICULTY_PROMPTS', () => {
  it('should have all three difficulty levels', () => {
    expect(DIFFICULTY_PROMPTS).toHaveProperty('strict')
    expect(DIFFICULTY_PROMPTS).toHaveProperty('normal')
    expect(DIFFICULTY_PROMPTS).toHaveProperty('gentle')
  })

  it('strict should emphasize being extremely strict', () => {
    expect(DIFFICULTY_PROMPTS.strict).toContain('extremely strict')
    expect(DIFFICULTY_PROMPTS.strict).toContain('crystal-clear')
  })

  it('normal should be moderately strict', () => {
    expect(DIFFICULTY_PROMPTS.normal).toContain('moderately strict')
    expect(DIFFICULTY_PROMPTS.normal).toContain('major gaps')
  })

  it('gentle should be encouraging but firm', () => {
    expect(DIFFICULTY_PROMPTS.gentle).toContain('encouraging but firm')
    expect(DIFFICULTY_PROMPTS.gentle).toContain('constructive feedback')
  })
})

describe('Type Validation', () => {
  it('should allow valid Message object', () => {
    const message: Message = {
      role: 'user',
      content: 'Test message',
      timestamp: Date.now()
    }
    
    expect(message.role).toBe('user')
    expect(message.content).toBe('Test message')
    expect(typeof message.timestamp).toBe('number')
  })

  it('should allow Message without optional timestamp', () => {
    const message: Message = {
      role: 'assistant',
      content: 'Response'
    }
    
    expect(message.timestamp).toBeUndefined()
  })

  it('should allow valid Session object', () => {
    const session: Session = {
      id: 'session-123',
      topic: 'TypeScript Generics',
      sourceUrl: 'https://typescriptlang.org',
      messages: [],
      createdAt: Date.now(),
      status: 'active'
    }
    
    expect(session.id).toBe('session-123')
    expect(session.topic).toBe('TypeScript Generics')
    expect(session.status).toBe('active')
  })

  it('should allow Session without optional sourceUrl', () => {
    const session: Session = {
      id: 'session-456',
      topic: 'JavaScript Closures',
      messages: [],
      createdAt: Date.now(),
      status: 'completed'
    }
    
    expect(session.sourceUrl).toBeUndefined()
    expect(session.status).toBe('completed')
  })

  it('should allow valid Settings object', () => {
    const settings: Settings = {
      apiKey: 'sk-test-key',
      model: 'gpt-4-turbo',
      difficulty: 'strict'
    }
    
    expect(settings.apiKey).toBe('sk-test-key')
    expect(settings.model).toBe('gpt-4-turbo')
    expect(settings.difficulty).toBe('strict')
  })
})
