import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Chrome APIs
const mockChrome = {
  storage: {
    local: {
      get: vi.fn().mockImplementation((keys, callback) => {
        if (callback) callback({})
        return Promise.resolve({})
      }),
      set: vi.fn().mockImplementation((items, callback) => {
        if (callback) callback()
        return Promise.resolve()
      }),
    },
    sync: {
      get: vi.fn().mockImplementation((keys, callback) => {
        if (callback) callback({})
        return Promise.resolve({})
      }),
      set: vi.fn().mockImplementation((items, callback) => {
        if (callback) callback()
        return Promise.resolve()
      }),
    },
  },
  runtime: {
    sendMessage: vi.fn().mockResolvedValue({}),
    onMessage: {
      addListener: vi.fn(),
      removeListener: vi.fn(),
    },
  },
  sidePanel: {
    open: vi.fn().mockResolvedValue(undefined),
    setOptions: vi.fn().mockResolvedValue(undefined),
  },
  tabs: {
    query: vi.fn().mockResolvedValue([{ id: 1 }]),
  },
}

// @ts-ignore
global.chrome = mockChrome
