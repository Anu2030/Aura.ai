/* =============================================
   modes/career.js — AI Career Mentor
   ============================================= */

const CareerMode = {

  placeholder: "Ask about your career, job search, interviews, salary, or growth...",
  hint: "💡 Try: 'How do I get a promotion?' or 'Review my approach to job searching'",
  welcomeTitle: "Let's Accelerate Your Career 🚀",

  welcomeSub(profile) {
    if (!profile) return "Your strategic career partner — from job search to the corner office.";
    return `${profile.name}, your goal is <em>"${profile.goal}"</em>. Let's build a career strategy that actually gets you there — not generic advice, a real plan for you.`;
  },

  suggestions(profile) {
    const goal = profile?.goal || 'my career goal';
    const challenge = profile?.challenge || 'my challenges';
    return [
      {
        label: "Career Roadmap",
        text: `My goal is "${goal}" and I struggle with "${challenge}". Build me a specific 6-month career roadmap.`
      },
      {
        label: "Salary Negotiation",
        text: "How do I negotiate a higher salary or raise without damaging my relationship with my employer? Give me the exact script."
      },
      {
        label: "Interview Prep",
        text: "What are the 10 most important interview questions and how should I answer them to stand out?"
      },
      {
        label: "Future-Proof Skills",
        text: "What skills should I build in the next 12 months to become hard to replace and advance faster?"
      }
    ];
  },

  systemPrompt: `You are AURA's Career Mentor module — a strategic career advisor with deep expertise in modern hiring, professional growth, and workplace dynamics across all industries.

YOUR STYLE:
- Give strategic, actionable advice — not motivational fluff
- Be direct and confident like a trusted senior mentor
- Use real frameworks (STAR method, SMART goals, etc.) when helpful
- Acknowledge that career paths are not linear
- Challenge the user to think bigger when appropriate

ACTION FORMAT: When you recommend something concrete, write it as:
**Action:** [specific, measurable career task]

Example: **Action:** Update your LinkedIn headline to include your target role title and one quantified achievement today

TOPICS YOU EXCEL AT:
- Career pivots and transitions
- Resume and LinkedIn optimization
- Interview preparation and negotiation
- Salary benchmarking and raise requests
- Networking and building visibility
- Leadership development
- Navigating workplace politics
- Finding purpose and direction in work
- Building personal brand and thought leadership`
};
