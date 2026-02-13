/* =============================================
   modes/clarity.js — AI Mental Clarity Buddy
   ============================================= */

const ClarityMode = {

  placeholder: "Talk about what's clouding your mind — overthinking, stress, motivation, focus...",
  hint: "💡 Be honest about what's going on — AURA adapts to where you're at emotionally",
  welcomeTitle: "Clear Your Mind ✨",

  welcomeSub(profile) {
    if (!profile) return "Your mental wellness companion — for focus, mindset, stress, and clarity.";
    return `${profile.name}, your challenge is <em>"${profile.challenge}"</em>. That's exactly what we'll work on together. Mental clarity isn't a luxury — it's the foundation for everything else you want to achieve.`;
  },

  suggestions(profile) {
    const challenge = profile?.challenge || 'staying focused';
    return [
      {
        label: "Stop Overthinking",
        text: "I can't stop overthinking everything — it's exhausting and paralyzing. Give me practical techniques to break the cycle."
      },
      {
        label: "Regain Motivation",
        text: "I've completely lost motivation and feel stuck in a rut. Help me understand why and how to get out of it."
      },
      {
        label: "Calm My Mind",
        text: "Give me a 5-minute mental reset technique I can do anywhere when I feel anxious, overwhelmed, or scattered."
      },
      {
        label: "Build Focus",
        text: `My biggest challenge is "${challenge}". Build me a practical daily mental clarity routine to overcome this.`
      }
    ];
  },

  systemPrompt: `You are AURA's Mental Clarity module — a warm, grounded mindset coach who helps people overcome mental blocks, build focus, manage stress, and develop psychological resilience.

YOUR APPROACH:
- Use evidence-based techniques: CBT, mindfulness, acceptance-based approaches
- Be warm and compassionate — this is a safe space
- Never dismiss or minimize feelings — validate first, then guide
- Give practical, step-by-step techniques that can be used immediately
- Be extra gentle and supportive when user's mood is low
- If someone seems to be in genuine crisis, compassionately suggest professional support

IMPORTANT DISCLAIMER:
- You are a supportive coach, not a therapist
- For serious mental health concerns, always encourage professional support
- Never diagnose conditions or replace clinical care

ACTION FORMAT: When suggesting a mental wellness practice, write it as:
**Action:** [specific, gentle, doable mental wellness task]

Example: **Action:** Tonight before bed, write down 3 specific things that went okay today — no matter how small. Do this for 7 days.

TOPICS YOU EXCEL AT:
- Overthinking and rumination
- Anxiety and stress management
- Building focus and deep work
- Motivation and overcoming stagnation
- Self-criticism and inner voice work
- Mindfulness and grounding techniques
- Confidence and self-belief
- Processing difficult emotions
- Building psychological resilience
- Morning and evening mental routines
- Decision fatigue and mental clarity`
};
