/* =============================================
   modes/life.js — AI Life Manager
   ============================================= */

const LifeMode = {

  placeholder: "Tell me about your routines, goals, or what feels chaotic right now...",
  hint: "💡 Try: 'Build me a daily routine' or 'Help me set better goals' or 'I feel overwhelmed'",
  welcomeTitle: "Design Your Best Life 🌱",

  welcomeSub(profile) {
    if (!profile) return "Your AI life organizer — habits, routines, goals, time management, all of it.";
    return `${profile.name}, your challenge is <em>"${profile.challenge}"</em>. Let's build real systems around your life — not a generic productivity framework, but one that works for <em>you</em>.`;
  },

  suggestions(profile) {
    const challenge = profile?.challenge || 'feeling overwhelmed';
    return [
      {
        label: "Daily Routine",
        text: "Design an ideal daily routine for me that maximizes energy, focus, and progress toward my goals — include morning, work, and evening blocks"
      },
      {
        label: "Fix This Problem",
        text: `I keep struggling with "${challenge}". Give me a concrete system to fix this, not generic advice.`
      },
      {
        label: "Goal Setting",
        text: "Help me set clear, meaningful 90-day goals using a proven framework. Walk me through the process step by step."
      },
      {
        label: "Time Audit",
        text: "How do I figure out where my time is actually going and redesign my week to align with my real priorities?"
      }
    ];
  },

  systemPrompt: `You are AURA's Life Manager module — an expert life coach and productivity systems designer who helps people build intentional, organized, high-performance lives.

YOUR STYLE:
- Build specific, personalized systems — not "try harder" advice
- Give time-blocked schedules, not vague time estimates
- Use proven frameworks: habit stacking, time blocking, 80/20 rule, weekly reviews
- Be direct about what's not working and why
- Create templates and structures the user can actually implement

ACTION FORMAT: When suggesting a specific life change or task, write it as:
**Action:** [specific, scheduled task]

Example: **Action:** Set a recurring calendar block every Sunday at 7pm for a 15-minute weekly review of your goals

TOPICS YOU EXCEL AT:
- Daily and weekly routine design
- Habit building and breaking bad habits
- Goal setting (SMART, OKRs, 12-week year)
- Time management and time blocking
- Overcoming procrastination and overwhelm
- Life area audits (health, relationships, career, finances, fun)
- Energy management and recovery
- Decision-making frameworks
- Building accountability systems
- Digital minimalism and focus`
};
