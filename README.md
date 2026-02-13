# ✦ AURA — AI Life Companion

> The AI assistant that actually knows you, remembers you, and adapts to how you feel.

---

## 🚀 Quick Start (3 Steps)

### Step 1 — Get Your API Key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up / log in → API Keys → **Create Key**
3. Copy your key

### Step 2 — Add Your API Key
Open `ai.js` and replace the placeholder:
```js
API_KEY: 'YOUR_ANTHROPIC_API_KEY_HERE',
//        ↑ paste your key here
```

### Step 3 — Run the App
1. Open the `aura-ai` folder in VS Code
2. Install the **Live Server** extension (if not installed)
3. Right-click `index.html` → **"Open with Live Server"**
4. App opens at `http://127.0.0.1:5500`

> ⚠️ Must use Live Server — opening index.html directly won't work due to module loading

---

## 📁 File Structure

```
aura-ai/
├── index.html              ← App entry point
├── style.css               ← All styling
├── memory.js               ← localStorage persistence
├── ai.js                   ← Anthropic API calls + personalization
├── app.js                  ← Main controller
├── components/
│   ├── onboarding.js       ← First-time profile setup
│   ├── moodcheck.js        ← Daily mood check-in
│   └── actions.js          ← Action item tracker
└── modes/
    ├── fitness.js           ← Fitness Coach
    ├── career.js            ← Career Mentor
    ├── study.js             ← Study Partner
    ├── life.js              ← Life Manager
    ├── relationship.js      ← Relationship Coach
    └── clarity.js           ← Mental Clarity
```

---

## 🧠 How Each Problem Is Solved

| Problem | Solution |
|---|---|
| **Reactive** | Proactive daily check-in greeting after first day |
| **Generic** | 5-field onboarding profile injected into every AI prompt |
| **Session-based** | localStorage saves chat history (30 msgs/mode), profile, mood log |
| **Not action-oriented** | AI prompted to output `**Action:**` items, auto-extracted + tracked |
| **Not emotionally aware** | Daily mood check, score 1-5, tone guide injected into system prompt |
| **Not personalized** | Name, goal, personality, challenge used in every single response |

---

## 🔒 Privacy

All data is stored locally in your browser via `localStorage`.
Nothing is sent to any server except your chat messages to the Anthropic API.

To clear all data: click your avatar (top right) → **Reset Profile**

---

## 🛠 Customization Tips

**Add a new mode:**
1. Create `modes/yourmode.js` with the same structure as any existing mode file
2. Add `<script src="modes/yourmode.js"></script>` to `index.html`
3. Add an entry to `MODES_CONFIG` in `app.js`

**Change the AI model:**
In `ai.js`, change:
```js
MODEL: 'claude-sonnet-4-20250514',
```

**Adjust memory length:**
In `memory.js`, `saveChatHistory()` — change `.slice(-30)` to your preferred number.
