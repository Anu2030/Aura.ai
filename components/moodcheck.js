/* =============================================
   components/moodcheck.js
   Fixes: "Not emotionally aware"
   Daily mood check-in — adapts AI tone to mood
   ============================================= */

const MoodCheck = {

  _onComplete: null,
  _selected: null,

  show(profile, onComplete) {
    this._onComplete = onComplete;
    this._selected = null;

    const app = document.getElementById('app');
    const name = profile?.name || 'there';
    const hour = new Date().getHours();
    const greeting = hour < 5 ? 'Still up,' : hour < 12 ? 'Good morning,' : hour < 17 ? 'Good afternoon,' : 'Good evening,';

    // Get past mood trend for context
    const avgMood = Memory.getAverageMood(7);
    const moodTrend = avgMood ? `Your average mood this week has been ${avgMood}/5.` : '';

    app.innerHTML = `
      <div class="mood-screen">
        <div class="mood-card">
          <div class="mood-greeting">${greeting} ${name} 👋</div>
          <h2>How are you<br>feeling right now?</h2>
          <p class="mood-sub">
            AURA adapts its entire tone to your emotional state.
            ${moodTrend ? `<br><em style="color:var(--muted)">${moodTrend}</em>` : ''}
          </p>

          <div class="mood-scale">
            <button class="mood-btn" data-val="1" onclick="MoodCheck.select(this)">
              😞<span>Low</span>
            </button>
            <button class="mood-btn" data-val="2" onclick="MoodCheck.select(this)">
              😕<span>Meh</span>
            </button>
            <button class="mood-btn" data-val="3" onclick="MoodCheck.select(this)">
              😐<span>Okay</span>
            </button>
            <button class="mood-btn" data-val="4" onclick="MoodCheck.select(this)">
              😊<span>Good</span>
            </button>
            <button class="mood-btn" data-val="5" onclick="MoodCheck.select(this)">
              🔥<span>Great</span>
            </button>
          </div>

          <div id="mood-context" style="display:none; margin-bottom:16px;">
            <div id="mood-message" style="font-size:13px; color:var(--text2); background:var(--surface2); padding:12px 14px; border-radius:10px; border-left:3px solid var(--accent); margin-bottom:12px; line-height:1.5;"></div>
          </div>

          <textarea
            id="mood-note"
            placeholder="Optional: what's on your mind? AURA uses this to personalize how it talks to you..."
            rows="3"
          ></textarea>

          <button class="ob-btn" id="mood-continue" onclick="MoodCheck.save()" disabled>
            Let's Go →
          </button>

          <button class="skip-btn" onclick="MoodCheck.skip()">
            Skip for now
          </button>
        </div>
      </div>
    `;
  },

  select(btn) {
    // Update active state
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    this._selected = parseInt(btn.dataset.val);

    // Enable continue button
    document.getElementById('mood-continue').disabled = false;

    // Show contextual message based on mood
    const messages = {
      1: { text: "I hear you — rough days happen. I'll be gentle and supportive today, no pressure.", color: '#ff8fab' },
      2: { text: "Meh days are valid. I'll keep things simple and focus on what actually matters.", color: '#ffa94d' },
      3: { text: "Decent is a great starting point. Let's build some momentum together.", color: '#ffe66d' },
      4: { text: "You're in a good headspace — perfect time to make real progress on your goals.", color: '#a8e6cf' },
      5: { text: "You're fired up! Let's channel that energy and go all in on something big.", color: '#4ecdc4' }
    };

    const msg = messages[this._selected];
    const ctx = document.getElementById('mood-context');
    const msgEl = document.getElementById('mood-message');

    if (ctx && msgEl && msg) {
      msgEl.textContent = msg.text;
      msgEl.style.borderLeftColor = msg.color;
      ctx.style.display = 'block';
    }

    // Update button color
    const btn2 = document.getElementById('mood-continue');
    if (btn2) btn2.style.background = msg?.color || 'var(--accent)';
  },

  save() {
    if (!this._selected) return;
    const note = document.getElementById('mood-note')?.value.trim() || '';
    Memory.saveMood(this._selected, note);
    if (this._onComplete) this._onComplete({ mood: this._selected, note });
  },

  skip() {
    if (this._onComplete) this._onComplete(null);
  },

  // Get emoji for current mood
  getEmoji(mood) {
    return ['', '😞', '😕', '😐', '😊', '🔥'][mood] || '😐';
  },

  // Get label for current mood
  getLabel(mood) {
    return ['', 'Low', 'Meh', 'Okay', 'Good', 'Great'][mood] || 'Okay';
  },

  // Get color for mood
  getColor(mood) {
    return ['', '#ff8fab', '#ffa94d', '#ffe66d', '#a8e6cf', '#4ecdc4'][mood] || 'var(--accent)';
  }
};
