# Adversarial Tutor - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Load Extension in Chrome

1. Open Chrome and navigate to:
   ```
   chrome://extensions/
   ```

2. Enable **Developer mode** (toggle in top-right corner)

3. Click **"Load unpacked"**

4. Navigate to and select:
   ```
   /home/matthias/clawd/extensions/adversarial-tutor/build/chrome-mv3-prod
   ```

5. The Adversarial Tutor icon should appear in your Chrome toolbar ✓

### Step 2: Configure API Key

1. Click the **Adversarial Tutor** extension icon

2. Click **"⚙️ Settings"** at the bottom of the popup

3. Get your OpenAI API key:
   - Visit [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Click **"Create new secret key"**
   - Copy the key (starts with `sk-`)

4. Paste the API key in the settings page

5. Choose your model:
   - **GPT-4 Turbo** (recommended) - Best reasoning
   - **GPT-4** - High quality
   - **GPT-3.5 Turbo** - Faster and cheaper

6. Select difficulty level:
   - **Gentle** - Encouraging but firm
   - **Normal** - Moderately strict (recommended)
   - **Strict** - Extremely demanding

7. Click **"Save Settings"**

### Step 3: Start Your First Session

1. Click the **Adversarial Tutor** icon again

2. Enter a topic you want to learn:
   ```
   Example: "How neural networks learn through backpropagation"
   ```

3. (Optional) Add a source URL if you're studying from an article

4. Click **"Start Session"**

5. The side panel opens automatically

### Step 4: Test Your Understanding

1. **Explain the concept** in your own words in the chat

2. The AI will:
   - Challenge vague or incomplete explanations
   - Point out exactly what's missing
   - Block progress until you demonstrate clarity

3. **Iterate and improve** your explanation based on feedback

4. When you've mastered it, click **"✓ I Understand"**

## 💡 Tips for Success

### Write Clear Explanations
- Assume you're explaining to someone with no background
- Use concrete examples
- Avoid jargon unless you can define it
- Be specific, not general

### Handle Challenges Well
- Don't get defensive - the AI is helping you learn
- Address specific gaps the AI points out
- Rephrase and clarify rather than repeat
- It's okay to say "I don't fully understand X yet"

### Choose the Right Difficulty
- **New to topic?** Start with Gentle or Normal
- **Reviewing?** Use Normal or Strict
- **Testing mastery?** Use Strict mode

## 🛠 Development Mode (Optional)

For hot-reload during development:

```bash
cd /home/matthias/clawd/extensions/adversarial-tutor
npm run dev
```

Then load the extension from `build/chrome-mv3-dev` instead.

Changes to `src/` files will auto-reload the extension.

## 📝 Example Session

**Topic**: "How HTTP cookies work"

**You**: "Cookies are small files that websites store on your computer to remember things."

**AI**: "Your explanation is too vague. What KIND of things do cookies remember? WHERE exactly are they stored? Who creates them and when?"

**You**: "When you visit a website, the web server can send a cookie in the HTTP response header. The browser stores this cookie as a text file. The cookie contains key-value pairs like session IDs or user preferences. On subsequent requests to the same domain, the browser automatically sends the cookie in the request header, allowing the server to recognize you."

**AI**: "Much better! You've explained the mechanism. Now clarify: What prevents website A from reading cookies set by website B?"

*(And so on until you demonstrate complete understanding)*

## 🔒 Privacy Notes

- ✓ All conversations stored **locally** in your browser
- ✓ API key encrypted and synced via Chrome (never leaves your device)
- ✓ No analytics or tracking
- ✓ Only data sent out is to OpenAI API for chat completions

## 🐛 Troubleshooting

### Extension not appearing?
- Check Chrome extensions page: `chrome://extensions/`
- Ensure Developer mode is enabled
- Reload the extension

### API key not working?
- Verify the key starts with `sk-`
- Check you have OpenAI API credits
- Try re-saving in settings

### Side panel not opening?
- Click the extension icon and try again
- Check Chrome version (side panel requires Chrome 114+)
- Restart Chrome

### Build errors during development?
```bash
cd /home/matthias/clawd/extensions/adversarial-tutor
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 Learn More

- Full documentation: See `README.md`
- Plasmo docs: https://docs.plasmo.com
- OpenAI API: https://platform.openai.com/docs

---

**Ready to test your understanding?** Load the extension and start learning! 🚀
