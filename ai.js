/* =============================================
   ai.js — Anthropic API Layer
   Handles all AI calls + personalization injection
   ============================================= */

const AI = {

  // ⚠️  PASTE YOUR ANTHROPIC API KEY HERE
  API_KEY: 'YOUR_ANTHROPIC_API_KEY_HERE',

  MODEL: 'claude-sonnet-4-20250514',
  MAX_TOKENS: 1024,

  // ── MAIN CHAT FUNCTION ────────────────────
  async chat(systemPrompt, messages) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: this.MODEL,
          max_tokens: this.MAX_TOKENS,
          system: systemPrompt,
          messages: messages
        })
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        if (response.status === 401) return '⚠️ Invalid API key. Please update your key in ai.js';
        if (response.status === 429) return '⚠️ Rate limit hit. Please wait a moment and try again.';
        return `⚠️ API error (${response.status}): ${err.error?.message || 'Unknown error'}`;
      }

      const data = await response.json();
      return data.content?.[0]?.text || 'No response received.';

    } catch (err) {
      console.error('AI.chat error:', err);
      if (err.message?.includes('fetch')) {
        return '⚠️ Network error. Check your internet connection. If running locally, make sure you\'re using Live Server (not opening the file directly).';
      }
      return '⚠️ Something went wrong. Please try again.';
    }
  },

  // ── PERSONALIZED SYSTEM PROMPT BUILDER ───
  // Fixes: "Generic" + "Not emotionally aware" + "Not deeply personalized"
  buildSystemPrompt(basePrompt, profile, mood) {
    let prompt = basePrompt;

    // Inject user profile for deep personalization
    if (profile) {
      prompt += `

━━━━━━━━━━━━━━━━━━━━━━
USER PROFILE (Use this to deeply personalize every response)
━━━━━━━━━━━━━━━━━━━━━━
• Name: ${profile.name}
• Age: ${profile.age}
• Primary Life Goal: "${profile.goal}"
• Personality Type: ${profile.personality}
• Biggest Challenge: "${profile.challenge}"
• Member Since: ${profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Recently'}

PERSONALIZATION RULES:
- Always call them by name (${profile.name}) at least once per response
- Reference their goal ("${profile.goal}") when relevant
- Tailor advice specifically to their personality type (${profile.personality})
- Acknowledge their challenge ("${profile.challenge}") — don't give generic advice that ignores it
- Never give generic one-size-fits-all responses`;
    }

    // Inject emotional context for emotionally-aware responses
    if (mood && mood.mood) {
      const moodLabels = ['', 'Low', 'Meh', 'Okay', 'Good', 'Great'];
      const moodLabel = moodLabels[mood.mood] || 'Okay';

      prompt += `

━━━━━━━━━━━━━━━━━━━━━━
CURRENT EMOTIONAL STATE (Adapt your tone to this)
━━━━━━━━━━━━━━━━━━━━━━
• Mood Level: ${mood.mood}/5 (${moodLabel})
${mood.note ? `• What's on their mind: "${mood.note}"` : ''}

EMOTIONAL TONE GUIDE:
${mood.mood <= 2
  ? '- They are feeling LOW. Be extra gentle, warm, and supportive. Reduce pressure. Start with empathy before advice. Keep responses shorter and more compassionate.'
  : mood.mood === 3
  ? '- They are feeling OKAY. Balanced tone — supportive but practical. Don\'t overload them.'
  : '- They are feeling GOOD/GREAT. Match their energy! Be enthusiastic, ambitious, and push them to aim higher. This is the time to challenge them.'
}`;
    }

    // Action-oriented instruction
    prompt += `

━━━━━━━━━━━━━━━━━━━━━━
ACTION-ORIENTATION RULES (Critical)
━━━━━━━━━━━━━━━━━━━━━━
- Don't just talk — give clear, actionable steps
- When you suggest something they should DO, format it as: **Action:** [specific task]
- Be specific about timing: "do this tonight", "try this for 7 days"
- End responses with 1-2 concrete next steps they can take immediately
- Avoid vague advice like "try to be more consistent" — be specific`;

    return prompt;
  },

  // ── PROACTIVE PROMPT BUILDER ──────────────
  // Fixes: "Reactive — they wait for prompts"
  buildProactiveGreeting(profile, mood, mostUsedMode) {
    const hour = new Date().getHours();
    const timeContext = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    const avgMood = Memory.getAverageMood(7);

    return `You are AURA, a proactive AI life companion. Generate a personalized, proactive check-in message.

User: ${profile?.name}, goal: "${profile?.goal}", challenge: "${profile?.challenge}"
Time: ${timeContext}
Today's mood: ${mood?.mood || 'unknown'}/5
7-day avg mood: ${avgMood || 'unknown'}
Most used mode: ${mostUsedMode || 'none yet'}

Write a SHORT (2-3 sentences), warm, proactive check-in that:
1. References their specific goal or challenge
2. Suggests something specific they could work on today
3. Feels like it came from someone who actually knows them
4. Does NOT start with "Hello" or "Hi" — be more creative

Be warm, direct, and genuinely helpful. No fluff.`;
  }
};
