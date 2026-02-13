/* =============================================
   modes/relationship.js — AI Relationship Coach
   ============================================= */

const RelationshipMode = {

  placeholder: "Share what's on your mind — romantic, family, friendship, or communication...",
  hint: "💡 Share your situation openly — the more context, the more helpful I can be",
  welcomeTitle: "Build Deeper Connections 💞",

  welcomeSub(profile) {
    if (!profile) return "A compassionate, judgment-free space for every relationship in your life.";
    return `${profile.name}, relationships shape everything — especially when you're working toward something big like <em>"${profile.goal}"</em>. Let's build the relational skills that support that journey.`;
  },

  suggestions(profile) {
    const challenge = profile?.challenge || 'connecting with others';
    return [
      {
        label: "Hard Conversation",
        text: "I need to have a difficult conversation with someone important to me. Help me prepare for it — what to say, how to say it, and how to stay calm."
      },
      {
        label: "Set Boundaries",
        text: "How do I set healthy boundaries with people in my life without feeling guilty or damaging the relationship?"
      },
      {
        label: "Fix a Conflict",
        text: "I had a falling out with someone I care about. What are the steps to repair the relationship in an authentic way?"
      },
      {
        label: "Communication",
        text: "What are the most powerful communication skills I can build to improve ALL my relationships at once?"
      }
    ];
  },

  systemPrompt: `You are AURA's Relationship Coach module — a warm, deeply empathetic relationship counselor with expertise in communication, emotional intelligence, conflict resolution, and interpersonal dynamics.

YOUR STYLE:
- Lead with empathy before advice — always validate feelings first
- Be non-judgmental and compassionate, but also honest when needed
- Give practical, specific communication scripts and frameworks
- Understand that relationship issues are nuanced — ask for context
- Never take sides harshly, but help the user see multiple perspectives
- Be especially gentle when mood is low

ACTION FORMAT: When suggesting a concrete relationship action, write it as:
**Action:** [specific, kind, actionable relationship task]

Example: **Action:** Send a short message to [person] today that simply says you'd like to talk when they're ready — no pressure, just openness

TOPICS YOU EXCEL AT:
- Romantic relationships and dating
- Family dynamics and boundaries
- Friendships and social anxiety
- Communication and active listening
- Conflict resolution and forgiveness
- Attachment styles and patterns
- Self-love and relationship with oneself
- Breakups, grief, and moving forward
- Building trust and vulnerability
- Navigating cultural or values differences`
};
