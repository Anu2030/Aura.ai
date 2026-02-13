/* =============================================
   app.js — Main Application Controller
   Wires everything together
   ============================================= */

// ── MODE REGISTRY ─────────────────────────────
const MODES_CONFIG = {
  fitness:      { name: 'Fitness Coach',      icon: '🏋️', color: '#ff6b35', glow: 'rgba(255,107,53,0.15)',   module: FitnessMode },
  career:       { name: 'Career Mentor',      icon: '💼', color: '#4ecdc4', glow: 'rgba(78,205,196,0.15)',   module: CareerMode },
  study:        { name: 'Study Partner',      icon: '📚', color: '#ffe66d', glow: 'rgba(255,230,109,0.15)',  module: StudyMode },
  life:         { name: 'Life Manager',       icon: '🗓️', color: '#a8e6cf', glow: 'rgba(168,230,207,0.15)', module: LifeMode },
  relationship: { name: 'Relationship Coach', icon: '💞', color: '#ff8fab', glow: 'rgba(255,143,171,0.15)',  module: RelationshipMode },
  clarity:      { name: 'Mental Clarity',     icon: '🧠', color: '#c77dff', glow: 'rgba(199,125,255,0.15)', module: ClarityMode }
};

// ── STATE ─────────────────────────────────────
let currentMode    = null;   // current mode key
let currentMessages = [];    // conversation history
let userProfile    = null;   // cached user profile
let currentMood    = null;   // today's mood
let isLoading      = false;  // prevents double sends

// ══════════════════════════════════════════════
// BOOT SEQUENCE
// ══════════════════════════════════════════════

function boot() {
  userProfile = Memory.getProfile();

  if (!userProfile) {
    // First visit — show onboarding
    Onboarding.show((profile) => {
      userProfile = profile;
      checkMoodThenLaunch();
    });
  } else {
    checkMoodThenLaunch();
  }
}

function checkMoodThenLaunch() {
  if (!Memory.hasMoodToday()) {
    MoodCheck.show(userProfile, (mood) => {
      currentMood = mood;
      launchApp();
    });
  } else {
    currentMood = Memory.getLastMood();
    launchApp();
  }
}

// ══════════════════════════════════════════════
// MAIN APP SHELL
// ══════════════════════════════════════════════

function launchApp() {
  const app = document.getElementById('app');
  const moodEmoji = MoodCheck.getEmoji(currentMood?.mood);
  const moodLabel = MoodCheck.getLabel(currentMood?.mood);

  app.innerHTML = `
    <div class="shell">

      <!-- TOP BAR -->
      <header class="topbar">
        <div class="logo">AURA</div>
        <div class="topbar-center" id="modeBadge">Choose a Mode</div>
        <div class="topbar-right">
          <div class="user-pill" onclick="showProfileModal()" title="Your profile">
            ${userProfile?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <button class="clear-btn" onclick="newChat()">↺ New Chat</button>
        </div>
      </header>

      <!-- BODY LAYOUT -->
      <div class="layout">

        <!-- SIDEBAR -->
        <aside class="sidebar">
          <div class="sidebar-label">MODES</div>

          ${Object.entries(MODES_CONFIG).map(([key, m]) => `
            <div class="mode-card" id="card-${key}" data-mode="${key}"
              style="--c:${m.color}; --g:${m.glow};"
              onclick="setMode('${key}')">
              <div class="mode-icon">${m.icon}</div>
              <div class="mode-info">
                <div class="mode-name">${m.name}</div>
              </div>
            </div>
          `).join('')}

          <div class="sidebar-divider"></div>

          <!-- ACTIONS PANEL -->
          <div id="actionsPanel">${Actions.render()}</div>

          <!-- MOOD MINI -->
          <div class="mood-mini" onclick="recheckMood()" title="Update your mood">
            ${moodEmoji} Feeling ${moodLabel}
            <span class="mood-mini-change">update</span>
          </div>

        </aside>

        <!-- MAIN CONTENT -->
        <main class="main">

          <!-- WELCOME SCREEN -->
          <div class="welcome" id="welcomeScreen">
            ${buildHomeWelcome()}
          </div>

          <!-- MESSAGES AREA -->
          <div class="messages hidden" id="messagesArea"></div>

          <!-- INPUT AREA -->
          <div class="input-area">
            <div class="input-wrapper" id="inputWrapper">
              <textarea
                class="chat-input"
                id="chatInput"
                placeholder="Select a mode to start..."
                rows="1"
                disabled
                onkeydown="handleKey(event)"
                oninput="autoResize(this)"
              ></textarea>
              <button class="send-btn" id="sendBtn" onclick="sendMessage()" disabled>➤</button>
            </div>
            <div class="input-hint" id="inputHint">← Select a mode from the sidebar to activate your AI coach</div>
          </div>

        </main>
      </div>
    </div>
  `;

  // Proactive greeting if returning user
  if (userProfile) {
    triggerProactiveGreeting();
  }
}

// ── HOME WELCOME (before any mode is selected) ──
function buildHomeWelcome() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const name = userProfile?.name || 'there';
  const goal = userProfile?.goal;
  const mostUsed = Memory.getMostUsedMode();
  const mostUsedConfig = mostUsed ? MODES_CONFIG[mostUsed] : null;

  return `
    <div class="welcome-inner">
      <div class="welcome-wave">👋</div>
      <h1>${greeting}, ${name}!</h1>
      <p>
        ${goal ? `Your goal: <strong>"${goal}"</strong><br>` : ''}
        I remember everything. Pick a mode and let's make real progress today.
      </p>
      ${mostUsedConfig ? `
        <p style="font-size:13px; color:var(--muted); margin-top:-8px;">
          Jump back into your most-used coach →
        </p>
        <div class="quick-mode-chip"
          style="border-color:${mostUsedConfig.color}; background:${mostUsedConfig.glow}; color:${mostUsedConfig.color};"
          onclick="setMode('${mostUsed}')">
          ${mostUsedConfig.icon} ${mostUsedConfig.name}
        </div>
      ` : ''}
      <div class="quick-modes" style="margin-top:8px;">
        ${Object.entries(MODES_CONFIG).map(([key, m]) => `
          <div class="quick-mode-chip"
            style="border-color:${m.color}; background:transparent; color:var(--text2);"
            onclick="setMode('${key}')">
            ${m.icon} ${m.name}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── PROACTIVE GREETING (Fixes "Reactive") ──────
async function triggerProactiveGreeting() {
  // Only show once per session
  if (sessionStorage.getItem('aura_greeted')) return;
  sessionStorage.setItem('aura_greeted', '1');

  // Only if user has been using the app for at least 1 day
  const profile = Memory.getProfile();
  if (!profile?.createdAt) return;
  const daysSinceCreated = (Date.now() - new Date(profile.createdAt)) / (1000 * 60 * 60 * 24);
  if (daysSinceCreated < 1) return;

  // Show a subtle proactive prompt in the welcome area after 2 seconds
  setTimeout(async () => {
    const welcomeEl = document.getElementById('welcomeScreen');
    if (!welcomeEl || currentMode) return;

    const mostUsed = Memory.getMostUsedMode();
    const promptText = AI.buildProactiveGreeting(userProfile, currentMood, mostUsed);
    const greeting = await AI.chat(promptText, [{ role: 'user', content: 'Generate my proactive greeting.' }]);

    // Inject proactive greeting bubble into welcome screen
    const inner = welcomeEl.querySelector('.welcome-inner');
    if (!inner) return;

    const bubble = document.createElement('div');
    bubble.style.cssText = `
      background: var(--surface); border: 1px solid var(--border2);
      border-radius: 14px; padding: 14px 18px;
      font-size: 13.5px; color: var(--text2); line-height: 1.6;
      max-width: 460px; text-align: left; margin-top: 4px;
      animation: msgIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
      border-left: 3px solid var(--accent);
    `;
    bubble.innerHTML = `<span style="font-size:11px; color:var(--muted); display:block; margin-bottom:6px; text-transform:uppercase; letter-spacing:0.8px;">✦ AURA check-in</span>${greeting}`;
    inner.appendChild(bubble);
  }, 2000);
}

// ══════════════════════════════════════════════
// MODE MANAGEMENT
// ══════════════════════════════════════════════

function setMode(key) {
  const config = MODES_CONFIG[key];
  if (!config) return;

  currentMode = key;
  currentMessages = Memory.getChatHistory(key);

  // Track usage for proactive suggestions
  Memory.trackModeUsage(key);

  // Update sidebar active state
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById('card-' + key);
  if (card) card.classList.add('active');

  // Update CSS accent
  document.documentElement.style.setProperty('--accent', config.color);
  document.documentElement.style.setProperty('--accent-glow', config.glow);

  // Update mode badge
  const badge = document.getElementById('modeBadge');
  if (badge) {
    badge.textContent = config.name;
    badge.style.color = config.color;
    badge.style.borderColor = config.color;
    badge.style.background = config.glow;
  }

  // Update input
  const input = document.getElementById('chatInput');
  if (input) {
    input.placeholder = config.module.placeholder;
    input.disabled = false;
    input.focus();
  }
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) sendBtn.disabled = false;

  const hint = document.getElementById('inputHint');
  if (hint) hint.textContent = config.module.hint;

  // Show chat or mode welcome
  if (currentMessages.length > 0) {
    showChatView();
    renderHistory();
  } else {
    showModeWelcome(config, key);
  }
}

function showModeWelcome(config, key) {
  document.getElementById('welcomeScreen').classList.remove('hidden');
  document.getElementById('messagesArea').classList.add('hidden');

  document.getElementById('welcomeScreen').innerHTML = `
    <div class="welcome-inner">
      <div class="mode-welcome-icon"
        style="background:${config.glow}; border-color:${config.color}; box-shadow:0 0 30px ${config.glow}, 0 0 60px ${config.glow};">
        ${config.icon}
      </div>
      <h2 style="color:${config.color}">${config.module.welcomeTitle}</h2>
      <p>${config.module.welcomeSub(userProfile)}</p>
      <div class="suggestion-grid">
        ${config.module.suggestions(userProfile).map(s => `
          <div class="suggestion-chip"
            style="--c:${config.color}; --g:${config.glow};"
            onclick="sendSuggestion('${escapeForAttr(s.text)}')">
            <span class="chip-label" style="color:${config.color};">${s.label}</span>
            ${s.text}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function showChatView() {
  document.getElementById('welcomeScreen').classList.add('hidden');
  document.getElementById('messagesArea').classList.remove('hidden');
}

// ══════════════════════════════════════════════
// MESSAGING
// ══════════════════════════════════════════════

async function sendMessage() {
  if (!currentMode || isLoading) return;

  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  // Switch to chat view
  showChatView();
  input.value = '';
  input.style.height = 'auto';

  // Add user message to UI + memory
  addMessageToUI('user', text);
  currentMessages.push({ role: 'user', content: text });

  // Lock UI
  isLoading = true;
  document.getElementById('sendBtn').disabled = true;
  const typingId = showTyping();

  // Build personalized system prompt
  const config = MODES_CONFIG[currentMode];
  const systemPrompt = AI.buildSystemPrompt(
    config.module.systemPrompt,
    userProfile,
    currentMood
  );

  // Call AI
  const aiText = await AI.chat(systemPrompt, currentMessages);

  // Remove typing, show response
  removeTyping(typingId);
  addMessageToUI('ai', aiText);
  currentMessages.push({ role: 'assistant', content: aiText });

  // Persist conversation
  Memory.saveChatHistory(currentMode, currentMessages);

  // Auto-extract action items
  Actions.extractAndSave(aiText, config.name);

  // Unlock UI
  isLoading = false;
  document.getElementById('sendBtn').disabled = false;
  document.getElementById('chatInput').focus();
}

function renderHistory() {
  const area = document.getElementById('messagesArea');
  area.innerHTML = '';
  currentMessages.forEach(m => addMessageToUI(
    m.role === 'user' ? 'user' : 'ai',
    m.content,
    true // no animation for history
  ));
}

function addMessageToUI(role, text, noAnim = false) {
  const area = document.getElementById('messagesArea');
  if (!area) return;

  const config = currentMode ? MODES_CONFIG[currentMode] : null;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const div = document.createElement('div');
  div.className = `msg ${role}${noAnim ? ' no-anim' : ''}`;

  const avatar = role === 'ai'
    ? `<div class="msg-avatar ai-avatar" style="background:${config?.glow || 'transparent'}; border-color:${config?.color || 'var(--border)'};">${config?.icon || '✦'}</div>`
    : `<div class="msg-avatar user-avatar">${userProfile?.name?.[0]?.toUpperCase() || 'U'}</div>`;

  div.innerHTML = `
    ${avatar}
    <div class="msg-content">
      <div class="msg-bubble">${formatText(text)}</div>
      <div class="msg-time">${time}</div>
    </div>
  `;

  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

// ── TYPING INDICATOR ──────────────────────────
let typingCounter = 0;

function showTyping() {
  const area = document.getElementById('messagesArea');
  const id = 'typing-' + (++typingCounter);
  const config = MODES_CONFIG[currentMode];

  const div = document.createElement('div');
  div.className = 'msg ai no-anim';
  div.id = id;
  div.innerHTML = `
    <div class="msg-avatar ai-avatar" style="background:${config.glow}; border-color:${config.color};">${config.icon}</div>
    <div class="msg-content">
      <div class="typing-bubble">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;

  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
  return id;
}

function removeTyping(id) {
  document.getElementById(id)?.remove();
}

// ══════════════════════════════════════════════
// UI HELPERS
// ══════════════════════════════════════════════

function sendSuggestion(text) {
  const input = document.getElementById('chatInput');
  if (!input || input.disabled) return;
  input.value = text;
  sendMessage();
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function newChat() {
  if (!currentMode) return;
  currentMessages = [];
  Memory.saveChatHistory(currentMode, []);
  const area = document.getElementById('messagesArea');
  if (area) area.innerHTML = '';
  setMode(currentMode);
}

function recheckMood() {
  MoodCheck.show(userProfile, (mood) => {
    currentMood = mood;
    // Update the mood mini display
    const mini = document.querySelector('.mood-mini');
    if (mini) {
      mini.innerHTML = `${MoodCheck.getEmoji(mood?.mood)} Feeling ${MoodCheck.getLabel(mood?.mood)} <span class="mood-mini-change">update</span>`;
    }
    // Update accent based on mood
    if (mood?.mood) {
      const moodColor = MoodCheck.getColor(mood.mood);
      // Only update if no mode is active
      if (!currentMode) {
        document.documentElement.style.setProperty('--accent', moodColor);
      }
    }
    launchApp();
    if (currentMode) setTimeout(() => setMode(currentMode), 50);
  });
}

function showProfileModal() {
  const profile = Memory.getProfile();
  if (!profile) return;

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

  modal.innerHTML = `
    <div class="modal-card">
      <h3>Your Profile</h3>
      <div class="profile-row">
        <span class="profile-key">Name</span>
        <span class="profile-val">${profile.name}</span>
      </div>
      <div class="profile-row">
        <span class="profile-key">Age</span>
        <span class="profile-val">${profile.age}</span>
      </div>
      <div class="profile-row">
        <span class="profile-key">Main Goal</span>
        <span class="profile-val">${profile.goal}</span>
      </div>
      <div class="profile-row">
        <span class="profile-key">Personality</span>
        <span class="profile-val">${profile.personality.split('—')[0].trim()}</span>
      </div>
      <div class="profile-row">
        <span class="profile-key">Challenge</span>
        <span class="profile-val">${profile.challenge}</span>
      </div>
      <div class="profile-row">
        <span class="profile-key">7-day avg mood</span>
        <span class="profile-val">${Memory.getAverageMood(7) || 'No data yet'}/5</span>
      </div>
      <div class="modal-btns">
        <button class="modal-btn-secondary" onclick="resetProfile()">Reset Profile</button>
        <button class="modal-btn-primary" onclick="document.querySelector('.modal-overlay').remove()">Close</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
}

function resetProfile() {
  if (confirm('Reset your profile? This will clear your personalization data. Chat history stays.')) {
    Memory.clearAll();
    document.querySelector('.modal-overlay')?.remove();
    boot();
  }
}

// ── TEXT FORMATTING ───────────────────────────
function formatText(raw) {
  let text = raw
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Numbered lists
    .replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>')
    // Bullet lists
    .replace(/^[-•]\s+(.+)$/gm, '<li>$1</li>')
    // Wrap consecutive <li> items
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`);

  // Paragraphs
  text = text
    .split(/\n\n+/)
    .map(p => p.trim())
    .filter(p => p)
    .map(p => p.startsWith('<ul>') || p.startsWith('<li>') ? p : `<p>${p.replace(/\n/g, '<br>')}</p>`)
    .join('');

  return text;
}

// ── ATTR ESCAPE ───────────────────────────────
function escapeForAttr(str) {
  return str.replace(/'/g, '&#39;').replace(/"/g, '&quot;');
}

// ══════════════════════════════════════════════
// START
// ══════════════════════════════════════════════
boot();
