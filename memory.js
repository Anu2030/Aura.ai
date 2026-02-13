/* =============================================
   memory.js — Persistent Memory Layer
   Solves: "Session-based — they forget your life"
   ============================================= */

const Memory = {

  // ── CORE STORAGE ──────────────────────────
  set(key, value) {
    try {
      localStorage.setItem('aura_' + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Memory.set failed:', e);
    }
  },

  get(key) {
    try {
      const val = localStorage.getItem('aura_' + key);
      return val ? JSON.parse(val) : null;
    } catch (e) {
      return null;
    }
  },

  remove(key) {
    localStorage.removeItem('aura_' + key);
  },

  // ── USER PROFILE ──────────────────────────
  // Fixes: "Generic" + "Not deeply personalized"
  saveProfile(profile) {
    this.set('profile', { ...profile, createdAt: new Date().toISOString() });
  },

  getProfile() {
    return this.get('profile');
  },

  updateProfile(updates) {
    const existing = this.getProfile() || {};
    this.saveProfile({ ...existing, ...updates });
  },

  // ── CHAT HISTORY ──────────────────────────
  // Fixes: "Session-based — they forget your life"
  saveChatHistory(mode, messages) {
    // Keep last 30 messages per mode for context
    const trimmed = messages.slice(-30);
    this.set('chat_' + mode, trimmed);
  },

  getChatHistory(mode) {
    return this.get('chat_' + mode) || [];
  },

  clearChatHistory(mode) {
    this.remove('chat_' + mode);
  },

  // ── MOOD LOG ──────────────────────────────
  // Fixes: "Not emotionally aware"
  saveMood(mood, note = '') {
    const log = this.get('moodlog') || [];
    log.push({
      mood,
      note,
      date: new Date().toISOString(),
      dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' })
    });
    // Keep 60 days of mood data
    this.set('moodlog', log.slice(-60));
  },

  getMoodLog() {
    return this.get('moodlog') || [];
  },

  getLastMood() {
    const log = this.getMoodLog();
    return log.length ? log[log.length - 1] : null;
  },

  hasMoodToday() {
    const log = this.getMoodLog();
    if (!log.length) return false;
    const last = new Date(log[log.length - 1].date);
    return last.toDateString() === new Date().toDateString();
  },

  // Average mood over last N days
  getAverageMood(days = 7) {
    const log = this.getMoodLog();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const recent = log.filter(m => new Date(m.date) > cutoff);
    if (!recent.length) return null;
    return (recent.reduce((sum, m) => sum + m.mood, 0) / recent.length).toFixed(1);
  },

  // ── ACTION ITEMS ──────────────────────────
  // Fixes: "Not action oriented"
  getActions() {
    return this.get('actions') || [];
  },

  saveActions(actions) {
    this.set('actions', actions);
  },

  addAction(text, mode) {
    const actions = this.getActions();
    // Avoid duplicates
    const exists = actions.some(a => a.text.toLowerCase() === text.toLowerCase());
    if (exists) return actions;
    actions.unshift({
      id: Date.now(),
      text,
      mode,
      done: false,
      date: new Date().toISOString()
    });
    // Keep max 20 actions
    const trimmed = actions.slice(0, 20);
    this.saveActions(trimmed);
    return trimmed;
  },

  toggleAction(id) {
    const actions = this.getActions().map(a =>
      a.id === id ? { ...a, done: !a.done, doneAt: !a.done ? new Date().toISOString() : null } : a
    );
    this.saveActions(actions);
    return actions;
  },

  deleteAction(id) {
    const actions = this.getActions().filter(a => a.id !== id);
    this.saveActions(actions);
    return actions;
  },

  // Auto-clean done items older than 3 days
  cleanOldActions() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 3);
    const actions = this.getActions().filter(a =>
      !a.done || !a.doneAt || new Date(a.doneAt) > cutoff
    );
    this.saveActions(actions);
  },

  // ── USAGE STATS ───────────────────────────
  // Fixes: "Reactive" — track what user uses most
  trackModeUsage(mode) {
    const stats = this.get('usage') || {};
    stats[mode] = (stats[mode] || 0) + 1;
    stats.lastMode = mode;
    stats.lastUsed = new Date().toISOString();
    this.set('usage', stats);
  },

  getMostUsedMode() {
    const stats = this.get('usage') || {};
    const modes = Object.entries(stats)
      .filter(([k]) => !['lastMode','lastUsed'].includes(k));
    if (!modes.length) return null;
    return modes.sort((a, b) => b[1] - a[1])[0][0];
  },

  // ── NOTES / INSIGHTS ──────────────────────
  saveInsight(mode, insight) {
    const insights = this.get('insights') || [];
    insights.push({ mode, insight, date: new Date().toISOString() });
    this.set('insights', insights.slice(-50));
  },

  getInsights(mode = null) {
    const all = this.get('insights') || [];
    return mode ? all.filter(i => i.mode === mode) : all;
  },

  // ── FULL RESET ────────────────────────────
  clearAll() {
    Object.keys(localStorage)
      .filter(k => k.startsWith('aura_'))
      .forEach(k => localStorage.removeItem(k));
  },

  // Export all data as JSON
  exportData() {
    const data = {};
    Object.keys(localStorage)
      .filter(k => k.startsWith('aura_'))
      .forEach(k => { data[k.replace('aura_', '')] = JSON.parse(localStorage.getItem(k)); });
    return data;
  }
};

// Auto-clean on load
Memory.cleanOldActions();
