/* =============================================
   components/actions.js
   Fixes: "Not action oriented — they talk more than they do"
   Auto-extracts action items from AI responses
   ============================================= */

const Actions = {

  // ── RENDER PANEL ──────────────────────────
  render() {
    const all = Memory.getActions();
    const pending = all.filter(a => !a.done);
    const recentDone = all.filter(a => a.done).slice(0, 3);

    return `
      <div class="actions-panel">
        <div class="actions-header">
          ⚡ Actions
          ${pending.length > 0 ? `<span class="action-count">${pending.length}</span>` : ''}
        </div>
        <div id="actionsList">
          ${pending.length === 0 && recentDone.length === 0
            ? `<div class="no-actions">Actions will appear here as you chat with AURA</div>`
            : ''
          }
          ${pending.map(a => `
            <div class="action-item" id="action-${a.id}">
              <button class="action-check" title="Mark done" onclick="Actions.toggle(${a.id})">○</button>
              <div style="flex:1; min-width:0;">
                <div class="action-text">${this._truncate(a.text, 45)}</div>
                <div style="font-size:10px; color:var(--muted); margin-top:2px;">${a.mode}</div>
              </div>
            </div>
          `).join('')}
          ${recentDone.map(a => `
            <div class="action-item done">
              <button class="action-check done" onclick="Actions.toggle(${a.id})">✓</button>
              <span class="action-text done">${this._truncate(a.text, 40)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // ── REFRESH PANEL ─────────────────────────
  refresh() {
    const panel = document.getElementById('actionsPanel');
    if (panel) panel.innerHTML = this.render();
  },

  // ── TOGGLE DONE ───────────────────────────
  toggle(id) {
    Memory.toggleAction(id);
    this.refresh();

    // Small celebration for completing
    const actions = Memory.getActions();
    const action = actions.find(a => a.id === id);
    if (action?.done) this._celebrate();
  },

  // ── AUTO-EXTRACT FROM AI RESPONSE ─────────
  // Detects **Action:** tags the AI is prompted to use
  extractAndSave(text, modeName) {
    let found = false;

    // Pattern 1: **Action:** [task] (primary format)
    const actionMatches = [...text.matchAll(/\*\*Action:\*\*\s*(.+?)(?:\n|$)/g)];
    actionMatches.forEach(m => {
      const task = m[1].trim().replace(/[*_`]/g, '');
      if (task.length > 5 && task.length < 200) {
        Memory.addAction(task, modeName);
        found = true;
      }
    });

    // Pattern 2: **Next Step:** or **To-Do:**
    const stepMatches = [...text.matchAll(/\*\*(?:Next Step|To-Do|Your Task):\*\*\s*(.+?)(?:\n|$)/g)];
    stepMatches.forEach(m => {
      const task = m[1].trim().replace(/[*_`]/g, '');
      if (task.length > 5 && task.length < 200) {
        Memory.addAction(task, modeName);
        found = true;
      }
    });

    if (found) this.refresh();
    return found;
  },

  // ── ADD MANUAL ACTION ─────────────────────
  add(text, mode) {
    Memory.addAction(text, mode);
    this.refresh();
  },

  // ── CELEBRATE COMPLETION ──────────────────
  _celebrate() {
    // Flash the actions panel briefly
    const panel = document.getElementById('actionsPanel');
    if (!panel) return;
    panel.style.transition = 'background 0.3s';
    panel.style.background = 'rgba(168,230,207,0.08)';
    setTimeout(() => { panel.style.background = ''; }, 600);
  },

  // ── UTILITY ───────────────────────────────
  _truncate(str, len) {
    return str.length > len ? str.slice(0, len) + '…' : str;
  }
};
