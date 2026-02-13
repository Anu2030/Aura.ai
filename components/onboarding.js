/* =============================================
   components/onboarding.js
   Fixes: "Generic" + "Not deeply personalized"
   First-time user profile setup
   ============================================= */

const Onboarding = {

  _onComplete: null,

  show(onComplete) {
    this._onComplete = onComplete;
    const app = document.getElementById('app');

    app.innerHTML = `
      <div class="onboarding-screen">
        <div class="onboard-card">
          <div class="onboard-logo">✦ AURA</div>
          <h1>Let's make this<br><em style="font-style:italic; color:var(--accent)">yours.</em></h1>
          <p class="onboard-sub">
            Unlike every other AI, AURA actually remembers who you are.
            Answer 5 quick questions — and every response will be built around you.
          </p>

          <div class="onboard-form">
            <div class="form-group">
              <label>What's your first name?</label>
              <input type="text" id="ob-name" placeholder="e.g. Priya" maxlength="30" />
            </div>

            <div class="form-group">
              <label>How old are you?</label>
              <input type="number" id="ob-age" placeholder="e.g. 22" min="13" max="99" />
            </div>

            <div class="form-group">
              <label>What's your #1 goal right now in life?</label>
              <input type="text" id="ob-goal"
                placeholder="e.g. Launch my startup, get fit, ace my exams..."
                maxlength="100" />
            </div>

            <div class="form-group">
              <label>Which best describes your personality?</label>
              <select id="ob-personality">
                <option value="">Choose one...</option>
                <option value="analytical and logical — I love data and systems">🧮 Analytical & logical</option>
                <option value="creative and expressive — I think outside the box">🎨 Creative & expressive</option>
                <option value="empathetic and people-first — relationships matter most to me">💞 Empathetic & people-first</option>
                <option value="driven and ambitious — I'm always chasing bigger goals">🚀 Driven & ambitious</option>
                <option value="calm and reflective — I prefer depth over speed">🌿 Calm & reflective</option>
              </select>
            </div>

            <div class="form-group">
              <label>What's your biggest personal challenge right now?</label>
              <input type="text" id="ob-challenge"
                placeholder="e.g. Procrastination, self-doubt, no consistency..."
                maxlength="100" />
            </div>

            <button class="ob-btn" onclick="Onboarding.save()">
              Build My Personal AURA →
            </button>
          </div>

          <p style="text-align:center; font-size:11px; color:var(--muted); margin-top:16px;">
            🔒 Everything stays in your browser — nothing is sent to any server
          </p>
        </div>
      </div>
    `;

    // Auto-focus first field
    setTimeout(() => document.getElementById('ob-name')?.focus(), 100);
  },

  save() {
    const name      = document.getElementById('ob-name').value.trim();
    const age       = document.getElementById('ob-age').value.trim();
    const goal      = document.getElementById('ob-goal').value.trim();
    const personality = document.getElementById('ob-personality').value;
    const challenge = document.getElementById('ob-challenge').value.trim();

    // Validation
    if (!name) return this._shake('ob-name', 'Please enter your name');
    if (!age || age < 13 || age > 99) return this._shake('ob-age', 'Please enter a valid age');
    if (!goal) return this._shake('ob-goal', 'Please enter your main goal');
    if (!personality) return this._shake('ob-personality', 'Please select your personality');
    if (!challenge) return this._shake('ob-challenge', 'Please enter your biggest challenge');

    const profile = { name, age, goal, personality, challenge };
    Memory.saveProfile(profile);

    if (this._onComplete) this._onComplete(profile);
  },

  _shake(fieldId, message) {
    const el = document.getElementById(fieldId);
    if (!el) return;
    el.style.borderColor = '#ff4444';
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    el.focus();

    // Add shake keyframes dynamically if not exists
    if (!document.getElementById('shake-style')) {
      const style = document.createElement('style');
      style.id = 'shake-style';
      style.textContent = `@keyframes shake {
        0%,100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }`;
      document.head.appendChild(style);
    }

    setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 600);
    console.warn('Validation:', message);
  }
};
