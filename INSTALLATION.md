# Installation & Testing Guide

## 📦 Pre-Installation Checklist

Before loading the extension, verify:

```bash
cd /home/matthias/clawd/extensions/adversarial-tutor

# 1. Check production build exists
ls -la build/chrome-mv3-prod/

# Should see:
# - manifest.json
# - popup.html, sidepanel.html, options.html
# - *.js files
# - icon*.png files

# 2. Verify package installation
ls node_modules/ | wc -l
# Should show ~618 packages

# 3. Test build command (optional)
npm run build
# Should complete without errors
```

---

## 🚀 Installation Steps

### 1. Open Chrome Extensions Page

In Chrome browser:
- Navigate to: `chrome://extensions/`
- OR: Menu → Extensions → Manage Extensions
- OR: Press `Cmd+Shift+X` (Mac) or `Ctrl+Shift+X` (Windows/Linux)

### 2. Enable Developer Mode

- Find the **Developer mode** toggle in the top-right corner
- Turn it **ON** (should turn blue/enabled)

### 3. Load the Extension

Click **"Load unpacked"** button (appears after enabling Developer mode)

Navigate to:
```
/home/matthias/clawd/extensions/adversarial-tutor/build/chrome-mv3-prod
```

Click **"Select"** or **"Open"**

### 4. Verify Installation

You should now see:
- ✅ **Adversarial tutor** card in the extensions list
- ✅ Extension icon in Chrome toolbar (top-right)
- ✅ Status: **Enabled** (toggle should be blue)
- ✅ No error messages

---

## ⚙️ Initial Configuration

### 1. Open Extension Settings

Click the extension icon → Click **"⚙️ Settings"** at the bottom

### 2. Get OpenAI API Key

1. Visit: https://platform.openai.com/api-keys
2. Log in to your OpenAI account
3. Click **"+ Create new secret key"**
4. Name it: "Adversarial Tutor" (or anything)
5. Copy the key (starts with `sk-...`)
6. **Important**: Save it somewhere safe (shown only once!)

### 3. Configure Settings

In the extension options page:

1. **Paste API Key** in the first field
2. **Select Model**:
   - GPT-4 Turbo (recommended) - Best quality
   - GPT-4 - High quality
   - GPT-3.5 Turbo - Faster, cheaper
3. **Choose Difficulty**:
   - Gentle - For beginners
   - Normal - Balanced (recommended)
   - Strict - For testing mastery
4. Click **"Save Settings"**

Wait for the green success message: "✓ Settings saved successfully!"

---

## 🧪 Testing the Extension

### Test 1: Popup Interface

1. Click the extension icon
2. Verify you see:
   - "Adversarial Tutor" title
   - Topic input field
   - Source URL field (optional)
   - "Start Session" button
   - Settings link at bottom

### Test 2: Start a Simple Session

1. In the popup, enter a simple topic:
   ```
   How HTTP requests work
   ```
2. Click **"Start Session"**
3. Verify:
   - Side panel opens automatically
   - Topic appears in header
   - Empty chat with instruction message
   - Text input at bottom

### Test 3: Chat Functionality

1. In the side panel, type an explanation:
   ```
   HTTP requests are when a browser asks a web server for information.
   ```
2. Press **Send**
3. Verify:
   - Your message appears (blue bubble, right side)
   - Loading indicator shows (3 bouncing dots)
   - AI response appears (white bubble, left side)
   - AI challenges vague explanation ✓

### Test 4: Complete a Session

1. Continue the conversation
2. Improve your explanation based on feedback
3. Click **"✓ I Understand"** button when ready
4. Verify:
   - Session marked as complete
   - Green completion message appears
   - Can start new session

### Test 5: Session History

1. Click extension icon
2. Start 2-3 different sessions
3. Click icon again
4. Verify "Recent Sessions" section shows your sessions
5. Click a past session
6. Verify it loads in side panel

---

## ✅ Verification Checklist

After installation and testing, confirm:

- [ ] Extension loads without errors
- [ ] Icon appears in toolbar
- [ ] Popup opens when clicked
- [ ] Settings page accessible
- [ ] API key saved successfully
- [ ] Can start new sessions
- [ ] Side panel opens correctly
- [ ] Chat sends and receives messages
- [ ] AI responses are challenging/adversarial
- [ ] Can mark sessions complete
- [ ] Session history persists
- [ ] Can switch between sessions

---

## 🐛 Troubleshooting

### Extension Won't Load

**Error**: "Manifest file is missing or unreadable"
```bash
# Rebuild the extension
cd /home/matthias/clawd/extensions/adversarial-tutor
npm run build

# Try loading from build/chrome-mv3-prod again
```

### API Key Error

**Error**: "Invalid API key" or "401 Unauthorized"
- Verify key starts with `sk-`
- Check for extra spaces when pasting
- Verify you have OpenAI API credits
- Try creating a new key

### Side Panel Won't Open

**Requirements**: Chrome 114 or later
```bash
# Check Chrome version
chrome://version/

# If < 114, update Chrome
```

**Alternative**: The extension will fall back to opening in a new tab if side panel is unavailable.

### No AI Response

1. Open Chrome DevTools (F12)
2. Go to Console tab
3. Look for error messages
4. Check:
   - API key is set
   - Internet connection works
   - OpenAI API is operational (status.openai.com)

### Build Errors

```bash
# Clean install
cd /home/matthias/clawd/extensions/adversarial-tutor
rm -rf node_modules package-lock.json build .plasmo
npm install
npm run build
```

---

## 🔍 Development Mode (Optional)

For active development with hot-reload:

```bash
cd /home/matthias/clawd/extensions/adversarial-tutor
npm run dev
```

Load from: `build/chrome-mv3-dev`

Changes to `src/` files auto-reload the extension.

Press `Ctrl+C` to stop dev server.

---

## 📊 Verify Extension Permissions

In `chrome://extensions/`, click "Details" on Adversarial Tutor.

Should show:
- ✅ **Storage**: Save sessions and settings
- ✅ **Side Panel**: Open tutoring interface
- ✅ **Tabs**: Manage browser tabs
- ✅ **Host Access**: `https://*/*` (for OpenAI API)

All permissions are necessary for core functionality.

---

## 🎓 Ready to Learn!

Once all tests pass, you're ready to use the Adversarial Tutor!

**Tips for your first real session**:
1. Pick a topic you *think* you understand
2. Try explaining it without looking at notes
3. Let the AI challenge your explanation
4. Iterate until you can explain it clearly
5. Remember: clarity = understanding

---

## 📞 Support

- **Documentation**: See `README.md`
- **Quick Start**: See `QUICKSTART.md`
- **Project Summary**: See `PROJECT_SUMMARY.md`
- **Trello Card**: See `TRELLO_CARD.md`

---

**Installation Complete!** ✅

You now have a working AI tutor that will relentlessly test your understanding. Good luck! 🚀
