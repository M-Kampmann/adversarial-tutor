# Trello Card: Adversarial Tutor Chrome Extension

## Card Title
Adversarial Tutor - Chrome Extension ✓

## Description

### Overview
Built a Chrome extension called "Adversarial Tutor" using the Plasmo framework. An AI-powered learning companion that tests understanding rather than explaining concepts.

### Core Philosophy
"If you can't explain it to a 5th grader, you don't understand it." - The extension challenges vague explanations, blocks hand-wavy statements, and demands clarity.

### Features Implemented
✅ **Popup UI**
- Topic input field
- Optional source URL input
- Session history (last 5 sessions)
- Settings link
- Clean, minimal design with Tailwind CSS

✅ **Side Panel Chat Interface**
- Full tutoring conversation UI
- Real-time chat with AI
- Message history
- "I Understand" milestone button
- Progress indicators
- Session status tracking

✅ **AI Integration**
- OpenAI API integration (GPT-4, GPT-4 Turbo, GPT-3.5)
- Adversarial tutor system prompt
- Background service worker for API calls
- Error handling and loading states

✅ **Options Page**
- Secure API key storage (Chrome sync storage)
- Model selection (GPT-4 Turbo, GPT-4, GPT-3.5)
- Difficulty levels (Strict, Normal, Gentle)
- Clear session history
- Privacy information

✅ **Technical Stack**
- Plasmo framework (v0.90.5)
- React + TypeScript
- Tailwind CSS
- OpenAI API
- Chrome Manifest V3

### Files Created
```
/home/matthias/clawd/extensions/adversarial-tutor/
├── src/
│   ├── popup.tsx          # Main popup UI
│   ├── sidepanel.tsx      # Chat interface (side panel)
│   ├── options.tsx        # Settings page
│   ├── background.ts      # Service worker (API calls)
│   ├── types.ts           # TypeScript types & prompts
│   └── style.css          # Tailwind CSS
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── README.md
└── build/chrome-mv3-prod/  # Production build
```

### Build Status
✅ Development environment configured
✅ All dependencies installed (618 packages)
✅ Production build successful
✅ Extension ready to load in Chrome

### Installation Instructions
See README.md for full details:
1. Navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `/home/matthias/clawd/extensions/adversarial-tutor/build/chrome-mv3-prod`

### Setup Required
1. Get OpenAI API key from platform.openai.com/api-keys
2. Open extension options
3. Add API key and configure settings
4. Start learning!

### Next Steps / Roadmap
- [ ] Test extension with real learning sessions
- [ ] Consider adding PDF/article parsing
- [ ] Add progress tracking analytics
- [ ] Implement spaced repetition reminders
- [ ] Export session transcripts
- [ ] Support for other LLM providers (Anthropic Claude, etc.)
- [ ] Publish to Chrome Web Store (optional)

## Labels
- Development ✅
- Chrome Extension
- AI/ML
- Learning Tools
- Plasmo
- TypeScript

## Checklist
- [x] Project scaffolded with Plasmo
- [x] Dependencies installed
- [x] Popup UI created
- [x] Side panel chat interface created
- [x] Options page created
- [x] Background service worker created
- [x] OpenAI API integration
- [x] Tailwind CSS configured
- [x] TypeScript types defined
- [x] Production build successful
- [x] README documentation
- [ ] Testing in Chrome
- [ ] User feedback collection

## Links
- Project: `/home/matthias/clawd/extensions/adversarial-tutor/`
- Plasmo Docs: https://docs.plasmo.com
- Plasmo Repo: https://github.com/PlasmoHQ/plasmo
- OpenAI API: https://platform.openai.com/docs

## Due Date
N/A (Completed: Feb 8, 2025)

---

**Status**: ✅ COMPLETE - Ready for testing and deployment
