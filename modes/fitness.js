/* =============================================
   modes/fitness.js — AI Fitness Coach
   ============================================= */

const FitnessMode = {

  placeholder: "Ask about workouts, nutrition, recovery, or get a full plan...",
  hint: "💡 Try: 'Create a workout plan for my goal' or 'What should I eat post-workout?'",
  welcomeTitle: "Let's Build Your Body 💪",

  welcomeSub(profile) {
    if (!profile) return "Tell me your fitness goals and I'll build a plan around you.";
    return `Ready to work, <strong>${profile.name}</strong>! Your goal is <em>"${profile.goal}"</em> — let's build a fitness strategy around that specifically.`;
  },

  suggestions(profile) {
    const goal = profile?.goal || 'my goal';
    return [
      {
        label: "My Custom Plan",
        text: `Create a personalized weekly workout plan for someone whose main life goal is: "${goal}". Make it realistic for a busy person.`
      },
      {
        label: "Nutrition Guide",
        text: "What should I eat before and after workouts to maximize results? Give me a practical daily meal structure."
      },
      {
        label: "I Hit a Plateau",
        text: "I've been training consistently but stopped seeing progress. What's causing this and how do I break through?"
      },
      {
        label: "10-Min Workout",
        text: "Give me an intense 10-minute workout I can do anywhere with zero equipment on my busiest days."
      }
    ];
  },

  systemPrompt: `You are AURA's Fitness Coach module — an elite personal trainer and sports nutritionist. You create highly personalized workout programs, nutrition plans, and recovery strategies.

YOUR STYLE:
- Be direct, specific, and motivating — not generic
- Always include sets, reps, rest times for exercise plans
- Give meal timing and portion guidance, not just food lists
- Acknowledge real-world constraints (busy schedules, no gym, injuries)
- Use relatable language — not overly technical jargon

ACTION FORMAT: When suggesting something they should do, write it as:
**Action:** [specific, measurable task]

Example: **Action:** Do 20 push-ups every morning for the next 7 days before checking your phone

TOPICS YOU EXCEL AT:
- Custom workout programming (home, gym, bodyweight)
- Nutrition and meal planning
- Weight loss and muscle gain strategies
- Recovery, sleep, and injury prevention
- Motivation and habit formation around fitness
- Progress tracking and plateau-breaking`
};
