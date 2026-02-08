# Adversarial Tutor

An AI-powered Chrome extension that acts as an adversarial tutor - it tests your understanding rather than explaining concepts. The rule: if you can't explain it cleanly, you don't advance.

## Philosophy

> "If you can't explain it to a 5th grader, you don't understand it." - Richard Feynman

The Adversarial Tutor doesn't teach—it tests. It challenges vague explanations, blocks hand-wavy statements, and demands clarity. You progress only when you demonstrate true understanding.

## Features

- **Popup Interface**: Quick session setup with topic and optional source URL
- **Side Panel Chat**: Full tutoring conversation interface
- **AI-Powered Testing**: Claude (Anthropic) models challenge your understanding
- **Difficulty Levels**: Choose from gentle, normal, or strict modes
- **Session History**: Track your learning sessions
- **Privacy First**: All data stored locally, API key encrypted

## Installation

### Development Mode

1. **Clone and Install**
   ```bash
   cd /home/matthias/clawd/extensions/adversarial-tutor
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `build/chrome-mv3-dev` folder

### Production Build

```bash
npm run build
```

The production build will be in `build/chrome-mv3-prod`.

## Setup

1. **Get Anthropic API Key**
   - Visit [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
   - Create a new API key
   - Copy the key (starts with `sk-ant-`)

2. **Configure Extension**
   - Click the extension icon and go to Settings
   - Paste your API key
   - Choose your preferred model (Claude Sonnet 4 recommended)
   - Select difficulty level
   - Click "Save Settings"

## Usage

1. **Start a Session**
   - Click the Adversarial Tutor extension icon
   - Enter a topic (e.g., "How transformers work in ML")
   - Optionally add a source URL
   - Click "Start Session"

2. **Explain Your Understanding**
   - The side panel opens
   - Explain the concept in your own words
   - The AI will challenge vague or incomplete explanations

3. **Iterate Until Clear**
   - Address feedback and clarify your explanation
   - The AI blocks progress until you demonstrate understanding
   - Click "I Understand" when you've mastered the concept

## Difficulty Levels

- **Gentle**: Encouraging but firm. Guides you with constructive feedback
- **Normal**: Moderately strict. Points out major gaps
- **Strict**: Extremely strict. Accepts nothing but crystal-clear explanations

## Privacy & Security

- ✓ API key stored in Chrome's encrypted sync storage
- ✓ All conversations stored locally in your browser
- ✓ No data sent to external servers (except Anthropic API)
- ✓ No analytics or tracking

## Tech Stack

- **Framework**: [Plasmo](https://docs.plasmo.com) - The browser extension framework
- **UI**: React + TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API

## Development

### Project Structure

```
adversarial-tutor/
├── src/
│   ├── popup.tsx          # Main popup UI
│   ├── sidepanel.tsx      # Chat interface
│   ├── options.tsx        # Settings page
│   ├── background.ts      # Service worker (API calls)
│   ├── types.ts           # TypeScript types
│   └── style.css          # Global styles (Tailwind)
├── assets/                # Extension icons
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

### Commands

```bash
npm run dev      # Development with hot reload
npm run build    # Production build
npm run package  # Create .zip for distribution
```

### Making Changes

1. Edit files in `src/`
2. Changes auto-reload in dev mode
3. Test in Chrome
4. Build for production when ready

## Roadmap

- [ ] Support for PDF/article parsing
- [ ] Progress tracking and analytics
- [ ] Spaced repetition reminders
- [ ] Export session transcripts
- [ ] Support for other LLM providers (OpenAI, etc.)

## License

MIT

## Credits

Built with [Plasmo](https://github.com/PlasmoHQ/plasmo) - The browser extension framework.

---

**Remember**: Understanding isn't about reading or memorizing. It's about explaining clearly. This extension makes you prove it.
