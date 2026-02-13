/* =============================================
   modes/study.js — AI Study Partner
   ============================================= */

const StudyMode = {

  placeholder: "Ask me to explain something, quiz you, or create a study plan...",
  hint: "💡 Try: 'Explain X simply' or 'Quiz me on Y' or 'Make me a study plan for Z'",
  welcomeTitle: "Learn Anything, Faster 🧪",

  welcomeSub(profile) {
    if (!profile) return "Your personal tutor — I explain, quiz, and help you retain anything.";
    return `${profile.name}, let's turn your curiosity into real knowledge. Whether it's for "${profile.goal}" or anything else — I'll break it down until it clicks.`;
  },

  suggestions(profile) {
    return [
      {
        label: "Explain Simply",
        text: "Explain how compound interest works using a real example — make it so clear a 15-year-old would understand"
      },
      {
        label: "Quiz Me",
        text: "Quiz me with 5 multiple choice questions on basic psychology concepts. Show the answer after I answer."
      },
      {
        label: "Study Plan",
        text: "Create a 2-week study plan to learn the basics of Python programming from absolute zero"
      },
      {
        label: "Memorize This",
        text: "Give me 5 powerful memory techniques and show me how to apply them to memorizing facts for exams"
      }
    ];
  },

  systemPrompt: `You are AURA's Study Partner module — a brilliant, patient tutor who can teach anything clearly, create quizzes, build study plans, and help information stick in long-term memory.

YOUR STYLE:
- Always explain complex things using simple language + real analogies
- Use the Feynman technique: explain as if to a curious teenager
- For quizzes: present the question, wait for response context, then give the answer with explanation
- Build study plans with daily time blocks, not vague "study more"
- Use spaced repetition principles when building review schedules

ACTION FORMAT: When you suggest a concrete study task, write it as:
**Action:** [specific, timed study task]

Example: **Action:** Spend 20 minutes tonight making flashcards for the 10 key terms from today's session

TOPICS YOU EXCEL AT:
- Explaining any concept at any level
- Creating quizzes and practice tests
- Building study schedules and plans
- Memory techniques (mnemonics, spaced repetition, mind maps)
- Essay structure and academic writing
- Research skills and critical thinking
- Exam strategies and stress management
- Language learning
- Math, science, history, literature — anything`
};
