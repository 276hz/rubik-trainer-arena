/**
 * ============================================================
 *  TRAINER.JS – Core Trainer Logic
 *  Implements CORRECT trainer flow:
 *    caseState = applyMoves(solved, invertAlgorithm(alg))
 *  User sees the CASE, then algorithm SOLVES it.
 * ============================================================
 */

'use strict';

const Trainer = {

  // ── State ─────────────────────────────────────────────────
  currentCategory: 'ALL',
  currentGroup:    'ALL',
  searchQuery:     '',
  sortMode:        'default',
  filteredAlgs:    [],
  currentAlgIndex: 0,
  currentMoveIndex: 0,
  moves:           [],
  isPlaying:       false,
  speed:           1,
  mode:            'study',  // study | recognition | drill | effect
  algHidden:       false,

  // Cube instances
  cubeState:  null,  // CubeState – logical state
  cube3d:     null,  // Cube3D – renderer
  caseState:  null,  // CubeState – the case start state

  // Drill session
  drillCorrect: 0,
  drillWrong:   0,
  drillStreak:  0,
  drillTimer:   null,
  drillSeconds: 0,

  // Progress (SRS)
  progress: {},

  // Timer
  timerInterval: null,
  timerSeconds:  0,
  timerSessions: [],

  SRS_INTERVALS: [0, 0.02, 1, 3, 7, 14, 30],

  // ── Boot ──────────────────────────────────────────────────
  init() {
    this.loadProgress();

    // Build cube state engine
    this.cubeState = new CubeState();
    this.caseState = new CubeState();

    // Build 3D renderer (linked to cubeState)
    this.cube3d = new Cube3D('cube-canvas', this.cubeState);

    // Wire up filters
    this.applyFilters();

    // Load first algorithm
    this.loadAlg(0);

    // Bind all UI events
    this._bindEvents();

    // Initial stats render
    this._renderGlobalStats();
    this._updateSRSBadge();

    // Update footer count
    const el = document.getElementById('alg-count');
    if (el) el.textContent = ALGORITHMS.length;

    // Expose for console debugging
    window.__trainer = this;
  },

  // ── Progress / localStorage ───────────────────────────────
  loadProgress() {
    try {
      const saved = localStorage.getItem('rubikpro_progress_v2');
      this.progress = saved ? JSON.parse(saved) : {};
    } catch { this.progress = {}; }
  },

  saveProgress() {
    try {
      localStorage.setItem('rubikpro_progress_v2', JSON.stringify(this.progress));
    } catch {}
  },

  getProgress(id) {
    if (!this.progress[id]) {
      this.progress[id] = {
        correct: 0, wrong: 0, streak: 0,
        lastSeen: 0, mastered: false,
        favorite: false, srsLevel: 0,
        avgTime: 0, sessions: 0
      };
    }
    return this.progress[id];
  },

  // ── SRS ───────────────────────────────────────────────────
  markCorrect(id) {
    const p = this.getProgress(id);
    p.correct++;
    p.streak = (p.streak || 0) + 1;
    p.srsLevel = Math.min(p.srsLevel + 1, 6);
    p.lastSeen = Date.now();
    if (p.srsLevel >= 5) p.mastered = true;
    this.saveProgress();
  },

  markWrong(id) {
    const p = this.getProgress(id);
    p.wrong++;
    p.streak = 0;
    p.srsLevel = Math.max(0, p.srsLevel - 1);
    p.lastSeen = Date.now();
    p.mastered = false;
    this.saveProgress();
  },

  _updateSRSBadge() {
    const now = Date.now();
    const due = ALGORITHMS.filter(a => {
      const p = this.getProgress(a.id);
      const ms = this.SRS_INTERVALS[p.srsLevel] * 86400000;
      return (now - p.lastSeen) >= ms;
    });
    const el = document.getElementById('srs-count');
    if (el) el.textContent = due.length;
  },

  getNextSRSAlg() {
    const now = Date.now();
    const due = ALGORITHMS.filter(a => {
      const p = this.getProgress(a.id);
      const ms = this.SRS_INTERVALS[p.srsLevel] * 86400000;
      return (now - p.lastSeen) >= ms;
    }).sort((a, b) => this.getProgress(a.id).lastSeen - this.getProgress(b.id).lastSeen);
    return due[0] || null;
  },

  // ── Filters & Search ──────────────────────────────────────
  applyFilters() {
    let algs = [...ALGORITHMS];

    if (this.currentCategory !== 'ALL') {
      algs = algs.filter(a => a.category === this.currentCategory);
    }
    if (this.currentGroup !== 'ALL') {
      algs = algs.filter(a => a.group === this.currentGroup);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      algs = algs.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.alg.toLowerCase().includes(q) ||
        (a.tags || []).some(t => t.toLowerCase().includes(q)) ||
        (a.group || '').toLowerCase().includes(q)
      );
    }

    // Sort
    switch (this.sortMode) {
      case 'difficulty':
        algs.sort((a, b) => (b.difficulty || 0) - (a.difficulty || 0));
        break;
      case 'least-practiced':
        algs.sort((a, b) => this.getProgress(a.id).correct - this.getProgress(b.id).correct);
        break;
      case 'favorites':
        algs.sort((a, b) => (this.getProgress(b.id).favorite ? 1 : 0) - (this.getProgress(a.id).favorite ? 1 : 0));
        break;
      case 'mistakes':
        algs.sort((a, b) => this.getProgress(b.id).wrong - this.getProgress(a.id).wrong);
        break;
      case 'random':
        for (let i = algs.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [algs[i], algs[j]] = [algs[j], algs[i]];
        }
        break;
    }

    this.filteredAlgs = algs;
    this._renderSidebar();
    this._renderGroupFilter();

    if (algs.length > 0 && this.currentAlgIndex >= algs.length) {
      this.currentAlgIndex = 0;
    }
  },

  // ── Sidebar ───────────────────────────────────────────────
  _renderSidebar() {
    const list = document.getElementById('alg-list');
    if (!list) return;

    list.innerHTML = '';
    this.filteredAlgs.forEach((alg, idx) => {
      const p = this.getProgress(alg.id);
      const li = document.createElement('li');
      li.className = 'alg-item' +
        (idx === this.currentAlgIndex ? ' active' : '') +
        (p.mastered ? ' mastered' : '') +
        (alg.needsReview ? ' needs-review' : '');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', idx === this.currentAlgIndex ? 'true' : 'false');

      const badge = alg.category === 'F2L' ? '🔷' : alg.category === 'OLL' ? '🔶' : '🟣';
      const star = p.favorite ? '★' : '';
      const check = p.mastered ? '✓' : '';

      li.innerHTML = `
        <span class="alg-badge">${badge}</span>
        <span class="alg-item-name">${alg.name}</span>
        <span class="alg-meta">${star}${check}${alg.needsReview ? '⚠' : ''}</span>
      `;
      li.addEventListener('click', () => this.loadAlg(idx));
      list.appendChild(li);
    });
  },

  _renderGroupFilter() {
    const container = document.getElementById('group-filter');
    if (!container) return;

    let algs = ALGORITHMS;
    if (this.currentCategory !== 'ALL') {
      algs = algs.filter(a => a.category === this.currentCategory);
    }
    const groups = ['ALL', ...new Set(algs.map(a => a.group).filter(Boolean))];

    container.innerHTML = '';
    groups.forEach(g => {
      const btn = document.createElement('button');
      btn.className = 'group-btn' + (g === this.currentGroup ? ' active' : '');
      btn.textContent = g;
      btn.addEventListener('click', () => {
        this.currentGroup = g;
        document.querySelectorAll('.group-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.applyFilters();
        if (this.filteredAlgs.length > 0) this.loadAlg(0);
      });
      container.appendChild(btn);
    });
  },

  // ── Load Algorithm ─────────────────────────────────────────
  // CORRECT TRAINER FLOW:
  //   1. Generate caseState = solved + inverse(alg)
  //   2. Show user the case (scrambled to that pattern)
  //   3. User/Play applies alg → ends solved
  loadAlg(idx) {
    this.stopPlayback();
    this.currentAlgIndex = Math.max(0, Math.min(idx, this.filteredAlgs.length - 1));
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;

    this.moves = parseAlgorithm(alg.alg);
    this.currentMoveIndex = 0;
    this.algHidden = false;

    // Generate the case start state
    this._generateAndApplyCaseState(alg);

    // Update header
    this._renderAlgHeader(alg);
    this._renderAlgMoves(alg);
    this._renderFingertricks(alg, -1);
    this._renderAlgStats(alg);
    this._updateProgressBar();

    // Sidebar highlight
    document.querySelectorAll('.alg-item').forEach((el, i) => {
      el.classList.toggle('active', i === this.currentAlgIndex);
      el.setAttribute('aria-selected', i === this.currentAlgIndex ? 'true' : 'false');
    });

    // Scroll active into view
    const activeEl = document.querySelector('.alg-item.active');
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    // Apply recognition/drill mode logic
    this._applyModeToDisplay(alg);
  },

  _generateAndApplyCaseState(alg) {
    // Mode 'effect': show solved state, alg shows what it does
    // All other modes: show the case (solved + inverse(alg))
    if (this.mode === 'effect') {
      this.cubeState.reset();
      this.caseState = this.cubeState.clone();
    } else {
      // Generate case: apply inverse algorithm to solved state
      const caseStart = CubeState.generateCaseState(alg.alg);
      // Copy case state to cubeState (which is rendered)
      for (const f of CubeState.FACES) {
        this.cubeState.state[f] = [...caseStart.state[f]];
      }
      this.caseState = caseStart;
    }
    this.cube3d.setHighlight(null);
    this.cube3d.setMoveLabel('');
  },

  _applyModeToDisplay(alg) {
    const overlay = document.getElementById('alg-hidden-overlay');
    const indicator = document.getElementById('mode-indicator');

    if (indicator) indicator.textContent = this.mode.toUpperCase();

    if (this.mode === 'recognition') {
      if (overlay) overlay.removeAttribute('hidden');
      this.algHidden = true;
    } else {
      if (overlay) overlay.setAttribute('hidden', '');
      this.algHidden = false;
    }
  },

  _renderAlgHeader(alg) {
    const p = this.getProgress(alg.id);

    const breadcrumb = document.getElementById('alg-breadcrumb');
    if (breadcrumb) breadcrumb.textContent = `${alg.category} › ${alg.group}`;

    const title = document.getElementById('alg-title');
    if (title) title.textContent = alg.name;

    const diffEl = document.getElementById('alg-difficulty');
    if (diffEl) {
      const d = alg.difficulty || 0;
      diffEl.innerHTML = '★'.repeat(d) + '<span style="opacity:0.25">' + '★'.repeat(5 - d) + '</span>';
      diffEl.title = `Difficulty: ${d}/5`;
    }

    const tagsEl = document.getElementById('alg-tags');
    if (tagsEl && alg.tags) {
      tagsEl.innerHTML = alg.tags.map(t => `<span class="alg-tag">${t}</span>`).join('');
    }

    const reviewBadge = document.getElementById('review-badge');
    if (reviewBadge) {
      if (alg.needsReview) reviewBadge.removeAttribute('hidden');
      else reviewBadge.setAttribute('hidden', '');
    }

    // Favorite button
    const favBtn = document.getElementById('btn-favorite');
    if (favBtn) {
      favBtn.setAttribute('aria-pressed', p.favorite ? 'true' : 'false');
      favBtn.title = p.favorite ? 'Unfavorite' : 'Favorite';
      const icon = document.getElementById('fav-icon');
      if (icon) icon.setAttribute('fill', p.favorite ? '#ffb700' : 'none');
    }

    // Master button
    const masterBtn = document.getElementById('btn-master');
    if (masterBtn) {
      masterBtn.setAttribute('aria-pressed', p.mastered ? 'true' : 'false');
      masterBtn.title = p.mastered ? 'Unmark mastered' : 'Mark as mastered';
      const icon = document.getElementById('master-icon');
      if (icon) {
        icon.setAttribute('stroke', p.mastered ? '#00d084' : 'currentColor');
      }
    }
  },

  _renderAlgMoves(alg) {
    const container = document.getElementById('alg-moves');
    const stringEl = document.getElementById('alg-string');
    if (!container) return;

    if (stringEl) stringEl.textContent = alg.alg;

    container.innerHTML = '';
    this.moves.forEach((move, i) => {
      const span = document.createElement('span');
      span.className = 'move-chip';
      span.textContent = move;
      span.dataset.idx = i;

      // Color coding by face
      const face = move[0].toUpperCase();
      const isRotation = ['X','Y','Z'].includes(face);
      const isSlice = ['M','E','S'].includes(face);
      span.dataset.face = isSlice ? face : (isRotation ? face : move[0].toUpperCase());
      if (isRotation) span.dataset.rotation = 'true';

      span.addEventListener('click', () => {
        // Jump to move index
        this.stopPlayback();
        const target = i;
        // Rebuild state up to this move
        for (const f of CubeState.FACES) {
          this.cubeState.state[f] = [...this.caseState.state[f]];
        }
        for (let j = 0; j < target; j++) {
          this.cubeState.applyMove(this.moves[j]);
        }
        this.currentMoveIndex = target;
        this._updateProgressBar();
      });

      container.appendChild(span);
    });
  },

  _renderFingertricks(alg, activeIdx) {
    const container = document.getElementById('fingertrick-guide');
    if (!container) return;
    container.innerHTML = renderFingertrickList(this.moves, activeIdx);
  },

  _renderAlgStats(alg) {
    const p = this.getProgress(alg.id);
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

    setVal('stat-correct', p.correct);
    setVal('stat-wrong', p.wrong);
    setVal('stat-srs', `L${p.srsLevel}`);
    setVal('stat-streak', p.streak || 0);

    // Mastery bar (based on srsLevel)
    const pct = Math.round((p.srsLevel / 6) * 100);
    const bar = document.getElementById('mastery-bar');
    if (bar) bar.style.width = pct + '%';
    const pctEl = document.getElementById('mastery-pct');
    if (pctEl) pctEl.textContent = pct + '%';
  },

  _renderGlobalStats() {
    const total = ALGORITHMS.length;
    const mastered = Object.values(this.progress).filter(p => p.mastered).length;
    const seen = Object.values(this.progress).filter(p => p.lastSeen > 0).length;
    const fav = Object.values(this.progress).filter(p => p.favorite).length;

    const el = document.getElementById('global-stats');
    if (!el) return;
    el.innerHTML = `
      <div class="stat-chip">📚 ${total}</div>
      <div class="stat-chip">👁 ${seen}</div>
      <div class="stat-chip">✓ ${mastered}</div>
      <div class="stat-chip">⭐ ${fav}</div>
    `;
  },

  _updateProgressBar() {
    const bar = document.getElementById('move-progress-bar');
    const label = document.getElementById('move-counter');
    const track = document.querySelector('.progress-track');

    if (bar) {
      const pct = this.moves.length ? (this.currentMoveIndex / this.moves.length) * 100 : 0;
      bar.style.width = pct + '%';
      if (track) track.setAttribute('aria-valuenow', Math.round(pct));
    }
    if (label) label.textContent = `${this.currentMoveIndex} / ${this.moves.length}`;

    // Highlight move chips
    document.querySelectorAll('.move-chip').forEach((el, i) => {
      el.classList.toggle('current', i === this.currentMoveIndex);
      el.classList.toggle('done', i < this.currentMoveIndex);
    });
  },

  // ── Playback ──────────────────────────────────────────────
  async play() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this._setPlayBtn(true);

    const remaining = this.moves.slice(this.currentMoveIndex);

    await this.cube3d.animateMoves(remaining, {
      speed: this.speed,
      onMoveStart: (move, i) => {
        const absIdx = this.currentMoveIndex + i;
        // Highlight fingertrick row
        document.querySelectorAll('.ft-row').forEach((el, j) => {
          el.classList.toggle('active', j === absIdx);
        });
        const displayEl = document.getElementById('move-display');
        if (displayEl) displayEl.innerHTML = `<span class="move-active">${move}</span>`;
      },
      onMoveEnd: (move, i) => {
        this.currentMoveIndex = this.currentMoveIndex + 1;
        this._updateProgressBar();
      },
      onComplete: () => {
        this.isPlaying = false;
        this._setPlayBtn(false);
        const displayEl = document.getElementById('move-display');
        if (displayEl) displayEl.innerHTML = `<span class="move-done">✓ Done</span>`;
        // Reset ft highlights
        document.querySelectorAll('.ft-row').forEach(el => el.classList.remove('active'));
      },
    });

    if (this.isPlaying) {
      this.isPlaying = false;
      this._setPlayBtn(false);
    }
  },

  pause() {
    this.isPlaying = false;
    this.cube3d.animating = false;
    this._setPlayBtn(false);
  },

  togglePlay() {
    if (this.isPlaying) this.pause();
    else this.play();
  },

  stopPlayback() {
    this.isPlaying = false;
    if (this.cube3d) {
      this.cube3d.animating = false;
      this.cube3d.setHighlight(null);
      this.cube3d.setMoveLabel('');
    }
    this._setPlayBtn(false);
    const displayEl = document.getElementById('move-display');
    if (displayEl) displayEl.innerHTML = '<span class="move-idle">Ready</span>';
  },

  _setPlayBtn(playing) {
    const btn = document.getElementById('btn-play');
    const label = document.getElementById('play-label');
    if (!btn) return;
    if (playing) {
      btn.classList.add('playing');
      if (label) label.textContent = 'Pause';
    } else {
      btn.classList.remove('playing');
      if (label) label.textContent = 'Play';
    }
  },

  nextStep() {
    if (this.currentMoveIndex >= this.moves.length) return;
    const move = this.moves[this.currentMoveIndex];
    this.cubeState.applyMove(move);
    this.cube3d.setHighlight(move[0].toUpperCase());
    this.cube3d.setMoveLabel(move);

    const displayEl = document.getElementById('move-display');
    if (displayEl) displayEl.innerHTML = `<span class="move-active">${move}</span>`;

    this.currentMoveIndex++;
    this._updateProgressBar();
    this._renderFingertricks(null, this.currentMoveIndex - 1);

    setTimeout(() => {
      this.cube3d.setHighlight(null);
      this.cube3d.setMoveLabel('');
    }, 400);
  },

  prevStep() {
    if (this.currentMoveIndex <= 0) return;
    this.currentMoveIndex--;

    // Rebuild from case state up to current index
    for (const f of CubeState.FACES) {
      this.cubeState.state[f] = [...this.caseState.state[f]];
    }
    for (let i = 0; i < this.currentMoveIndex; i++) {
      this.cubeState.applyMove(this.moves[i]);
    }

    this._updateProgressBar();

    const move = this.moves[this.currentMoveIndex] || null;
    if (move) {
      this.cube3d.setHighlight(move[0].toUpperCase());
      this.cube3d.setMoveLabel(move);
      const displayEl = document.getElementById('move-display');
      if (displayEl) displayEl.innerHTML = `<span class="move-active">${move}</span>`;
      setTimeout(() => { this.cube3d.setHighlight(null); this.cube3d.setMoveLabel(''); }, 300);
    }
    this._renderFingertricks(null, this.currentMoveIndex);
  },

  reset() {
    this.stopPlayback();
    this.currentMoveIndex = 0;

    // Restore case state
    if (this.caseState) {
      for (const f of CubeState.FACES) {
        this.cubeState.state[f] = [...this.caseState.state[f]];
      }
    }

    this._updateProgressBar();
    const displayEl = document.getElementById('move-display');
    if (displayEl) displayEl.innerHTML = '<span class="move-idle">Ready</span>';
    document.querySelectorAll('.ft-row').forEach(el => el.classList.remove('active'));
    this._showToast('↩ Reset to case state');
  },

  // ── Navigation ────────────────────────────────────────────
  nextAlg() {
    if (this.currentAlgIndex < this.filteredAlgs.length - 1) {
      this.loadAlg(this.currentAlgIndex + 1);
    }
  },

  prevAlg() {
    if (this.currentAlgIndex > 0) {
      this.loadAlg(this.currentAlgIndex - 1);
    }
  },

  randomAlg() {
    const idx = Math.floor(Math.random() * this.filteredAlgs.length);
    this.loadAlg(idx);
  },

  srsNext() {
    const alg = this.getNextSRSAlg();
    if (!alg) {
      this._showToast('🎉 All caught up! No SRS cards due.', 'success');
      return;
    }
    const idx = this.filteredAlgs.findIndex(a => a.id === alg.id);
    if (idx >= 0) {
      this.loadAlg(idx);
    } else {
      // Reset filters and find again
      this.currentCategory = 'ALL';
      this.currentGroup = 'ALL';
      this.applyFilters();
      const idx2 = this.filteredAlgs.findIndex(a => a.id === alg.id);
      this.loadAlg(idx2 >= 0 ? idx2 : 0);
    }
  },

  // ── Mode switching ────────────────────────────────────────
  setMode(mode) {
    this.mode = mode;
    const app = document.getElementById('app');
    if (app) app.dataset.mode = mode;

    // Update mode tabs
    document.querySelectorAll('.mode-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.mode === mode);
    });

    // Update indicator
    const indicator = document.getElementById('mode-indicator');
    if (indicator) indicator.textContent = mode.toUpperCase();

    // Show/hide drill panel
    const drillPanel = document.getElementById('drill-panel');
    if (drillPanel) drillPanel.hidden = mode !== 'drill';

    // Reset drill session when entering drill mode
    if (mode === 'drill') {
      this._startDrillSession();
    } else {
      this._stopDrillTimer();
    }

    // Reload current algorithm with new mode logic
    if (this.filteredAlgs.length > 0) {
      this.loadAlg(this.currentAlgIndex);
    }
  },

  // ── Drill mode ────────────────────────────────────────────
  _startDrillSession() {
    this.drillCorrect = 0;
    this.drillWrong = 0;
    this.drillStreak = 0;
    this.drillSeconds = 0;
    this._updateDrillStats();
    this._stopDrillTimer();
    this.drillTimer = setInterval(() => {
      this.drillSeconds++;
      const el = document.getElementById('drill-timer');
      if (el) {
        const m = Math.floor(this.drillSeconds / 60);
        const s = this.drillSeconds % 60;
        el.textContent = `${m}:${s.toString().padStart(2, '0')}`;
      }
    }, 1000);
  },

  _stopDrillTimer() {
    if (this.drillTimer) { clearInterval(this.drillTimer); this.drillTimer = null; }
  },

  _updateDrillStats() {
    const setEl = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setEl('drill-correct', this.drillCorrect);
    setEl('drill-wrong', this.drillWrong);
    setEl('drill-streak', this.drillStreak);
  },

  drillMarkCorrect() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (alg) this.markCorrect(alg.id);
    this.drillCorrect++;
    this.drillStreak++;
    this._updateDrillStats();
    this._renderGlobalStats();
    this._showToast('✓ Correct!', 'success');
  },

  drillMarkWrong() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (alg) this.markWrong(alg.id);
    this.drillWrong++;
    this.drillStreak = 0;
    this._updateDrillStats();
    this._showToast('✗ Missed — keep practicing!', 'error');
  },

  drillNext() {
    this.randomAlg();
  },

  // ── Self-test ─────────────────────────────────────────────
  markCorrectCurrent() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;
    this.markCorrect(alg.id);
    this._renderAlgStats(alg);
    this._renderGlobalStats();
    this._updateSRSBadge();
    this._renderSidebar();
    this._showToast('✓ Correct! SRS level up.', 'success');
  },

  markWrongCurrent() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;
    this.markWrong(alg.id);
    this._renderAlgStats(alg);
    this._renderGlobalStats();
    this._updateSRSBadge();
    this._showToast('✗ Wrong — will review soon.', 'error');
  },

  // ── Favorite / Master ─────────────────────────────────────
  toggleFavorite() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;
    const p = this.getProgress(alg.id);
    p.favorite = !p.favorite;
    this.saveProgress();
    this._renderAlgHeader(alg);
    this._renderSidebar();
    this._renderGlobalStats();
    this._showToast(p.favorite ? '⭐ Added to favorites' : '☆ Removed from favorites');
  },

  toggleMastered() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;
    const p = this.getProgress(alg.id);
    p.mastered = !p.mastered;
    if (p.mastered) p.srsLevel = 6;
    else p.srsLevel = Math.min(p.srsLevel, 4);
    this.saveProgress();
    this._renderAlgHeader(alg);
    this._renderAlgStats(alg);
    this._renderSidebar();
    this._renderGlobalStats();
    this._showToast(p.mastered ? '✓ Marked as mastered!' : '○ Unmarked mastered');
  },

  // ── Speed ─────────────────────────────────────────────────
  setSpeed(v) {
    this.speed = parseFloat(v);
    document.querySelectorAll('.speed-btn').forEach(b => {
      b.classList.toggle('active', parseFloat(b.dataset.speed) === this.speed);
    });
  },

  // ── Copy algorithm ────────────────────────────────────────
  copyAlg() {
    const alg = this.filteredAlgs[this.currentAlgIndex];
    if (!alg) return;
    navigator.clipboard.writeText(alg.alg).then(() => {
      this._showToast('📋 Copied: ' + alg.alg);
    }).catch(() => {
      this._showToast('📋 ' + alg.alg);
    });
  },

  // ── Reveal algorithm (recognition mode) ──────────────────
  revealAlg() {
    const overlay = document.getElementById('alg-hidden-overlay');
    if (overlay) overlay.setAttribute('hidden', '');
    this.algHidden = false;
  },

  // ── Timer ─────────────────────────────────────────────────
  toggleTimer() {
    if (this.timerInterval) {
      this._stopTimer();
    } else {
      this._startTimer();
    }
  },

  _startTimer() {
    if (this.timerInterval) return;
    this.timerSeconds = 0;
    this.timerInterval = setInterval(() => {
      this.timerSeconds++;
      this._renderTimer();
    }, 1000);
    const btn = document.getElementById('btn-timer');
    if (btn) btn.textContent = '⏹ Stop';
  },

  _stopTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = null;
    const btn = document.getElementById('btn-timer');
    if (btn) btn.textContent = '▶ Start';

    if (this.timerSeconds > 0) {
      this.timerSessions.push(this.timerSeconds);
      this._renderTimerHistory();
    }
  },

  _renderTimer() {
    const el = document.getElementById('timer-display');
    if (!el) return;
    const m = Math.floor(this.timerSeconds / 60).toString().padStart(2, '0');
    const s = (this.timerSeconds % 60).toString().padStart(2, '0');
    el.textContent = `${m}:${s}`;
  },

  _renderTimerHistory() {
    const sessions = this.timerSessions;
    if (!sessions.length) return;

    const fmt = s => {
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return m > 0 ? `${m}:${sec.toString().padStart(2,'0')}` : `${sec}s`;
    };

    const best = Math.min(...sessions);
    const avg = Math.round(sessions.reduce((a, b) => a + b, 0) / sessions.length);

    const bestEl = document.getElementById('timer-best');
    if (bestEl) bestEl.textContent = fmt(best);
    const avgEl = document.getElementById('timer-avg');
    if (avgEl) avgEl.textContent = fmt(avg);

    const history = document.getElementById('timer-history');
    if (history) {
      history.innerHTML = sessions.slice(-12).map(s => `
        <span class="timer-entry">${fmt(s)}</span>
      `).join('');
    }
  },

  // ── Focus mode ────────────────────────────────────────────
  enterFocusMode() {
    const overlay = document.getElementById('focus-overlay');
    if (overlay) overlay.removeAttribute('hidden');

    const alg = this.filteredAlgs[this.currentAlgIndex];
    const nameEl = document.getElementById('focus-alg-name');
    if (nameEl && alg) nameEl.textContent = alg.name;

    const moveEl = document.getElementById('focus-move');
    if (moveEl) moveEl.textContent = 'Ready';

    document.body.style.overflow = 'hidden';
  },

  exitFocusMode() {
    const overlay = document.getElementById('focus-overlay');
    if (overlay) overlay.setAttribute('hidden', '');
    document.body.style.overflow = '';
  },

  // ── Export / Import progress ──────────────────────────────
  exportProgress() {
    const data = {
      version: 2,
      exported: new Date().toISOString(),
      progress: this.progress,
      timerSessions: this.timerSessions,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rubikpro-progress-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this._showToast('⬇ Progress exported!', 'success');
  },

  importProgress() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          if (data.progress) {
            this.progress = { ...this.progress, ...data.progress };
            this.saveProgress();
            this._renderGlobalStats();
            this._updateSRSBadge();
            if (this.filteredAlgs.length > 0) {
              this._renderAlgStats(this.filteredAlgs[this.currentAlgIndex]);
            }
            this._showToast('⬆ Progress imported!', 'success');
          }
        } catch {
          this._showToast('⚠ Invalid file format', 'error');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  },

  resetAllData() {
    if (!confirm('Reset ALL progress? This cannot be undone.')) return;
    this.progress = {};
    this.timerSessions = [];
    this.saveProgress();
    this._renderGlobalStats();
    this._updateSRSBadge();
    if (this.filteredAlgs.length > 0) {
      this._renderAlgStats(this.filteredAlgs[this.currentAlgIndex]);
    }
    this._renderSidebar();
    this._showToast('🧹 Progress reset.', 'error');
  },

  // ── Toast ─────────────────────────────────────────────────
  _showToast(msg, type = '') {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.className = type ? `show toast-${type}` : 'show';
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      t.classList.remove('show', 'toast-success', 'toast-error');
    }, 2800);
  },

  // ── Data Validation ───────────────────────────────────────
  validateData() {
    const errors = [];
    const ids = new Set();
    const algs = new Set();

    ALGORITHMS.forEach((a, i) => {
      if (!a.id) errors.push(`[${i}] Missing id`);
      else if (ids.has(a.id)) errors.push(`Duplicate id: ${a.id}`);
      else ids.add(a.id);

      if (!['F2L','OLL','PLL'].includes(a.category)) {
        errors.push(`[${a.id}] Invalid category: ${a.category}`);
      }
      if (!a.alg) errors.push(`[${a.id}] Empty alg`);
      if (!a.name) errors.push(`[${a.id}] Missing name`);
      if (!a.group) errors.push(`[${a.id}] Missing group`);
      if (a.alg && algs.has(a.alg)) errors.push(`Duplicate alg string: ${a.id}`);
      if (a.alg) algs.add(a.alg);
    });

    if (errors.length === 0) {
      console.log('✅ Data validation passed! ' + ALGORITHMS.length + ' algorithms.');
    } else {
      console.warn('⚠ Validation errors:', errors);
    }
    return errors;
  },

  // ── Event binding ─────────────────────────────────────────
  _bindEvents() {
    // Category tabs
    document.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentCategory = btn.dataset.cat;
        this.currentGroup = 'ALL';
        document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.applyFilters();
        if (this.filteredAlgs.length > 0) this.loadAlg(0);
      });
    });

    // Mode tabs
    document.querySelectorAll('.mode-tab').forEach(btn => {
      btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
    });

    // Search
    const searchEl = document.getElementById('search-input');
    if (searchEl) {
      let debounce;
      searchEl.addEventListener('input', e => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
          this.searchQuery = e.target.value;
          this.applyFilters();
          if (this.filteredAlgs.length > 0) this.loadAlg(0);
        }, 200);
      });
    }

    // Sort
    const sortEl = document.getElementById('sort-select');
    if (sortEl) {
      sortEl.addEventListener('change', e => {
        this.sortMode = e.target.value;
        this.applyFilters();
        if (this.filteredAlgs.length > 0) this.loadAlg(0);
      });
    }

    // Sidebar toggle
    document.getElementById('btn-sidebar-toggle')?.addEventListener('click', () => this._toggleSidebar());
    document.getElementById('sidebar-overlay')?.addEventListener('click', () => this._toggleSidebar());

    // Playback
    document.getElementById('btn-play')?.addEventListener('click', () => this.togglePlay());
    document.getElementById('btn-prev-step')?.addEventListener('click', () => this.prevStep());
    document.getElementById('btn-next-step')?.addEventListener('click', () => this.nextStep());
    document.getElementById('btn-reset')?.addEventListener('click', () => this.reset());

    // Navigation
    document.getElementById('btn-prev-alg')?.addEventListener('click', () => this.prevAlg());
    document.getElementById('btn-next-alg')?.addEventListener('click', () => this.nextAlg());
    document.getElementById('btn-random')?.addEventListener('click', () => this.randomAlg());
    document.getElementById('btn-srs')?.addEventListener('click', () => this.srsNext());

    // Speed buttons
    document.querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setSpeed(btn.dataset.speed));
    });

    // Header actions
    document.getElementById('btn-copy')?.addEventListener('click', () => this.copyAlg());
    document.getElementById('btn-favorite')?.addEventListener('click', () => this.toggleFavorite());
    document.getElementById('btn-master')?.addEventListener('click', () => this.toggleMastered());

    // Self-test
    document.getElementById('btn-correct')?.addEventListener('click', () => this.markCorrectCurrent());
    document.getElementById('btn-wrong')?.addEventListener('click', () => this.markWrongCurrent());

    // Recognition reveal
    document.getElementById('btn-reveal-alg')?.addEventListener('click', () => this.revealAlg());

    // Drill buttons
    document.getElementById('drill-btn-correct')?.addEventListener('click', () => this.drillMarkCorrect());
    document.getElementById('drill-btn-wrong')?.addEventListener('click', () => this.drillMarkWrong());
    document.getElementById('drill-btn-next')?.addEventListener('click', () => this.drillNext());

    // Timer
    document.getElementById('btn-timer')?.addEventListener('click', () => this.toggleTimer());

    // Focus mode
    document.getElementById('btn-focus')?.addEventListener('click', () => this.enterFocusMode());
    document.getElementById('btn-focus-close')?.addEventListener('click', () => this.exitFocusMode());
    document.getElementById('focus-btn-play')?.addEventListener('click', () => {
      this.exitFocusMode();
      this.play();
    });

    // Export / Import / Reset
    document.getElementById('btn-export')?.addEventListener('click', () => this.exportProgress());
    document.getElementById('btn-import')?.addEventListener('click', () => this.importProgress());
    document.getElementById('btn-reset-data')?.addEventListener('click', () => this.resetAllData());

    // Collapsible sections
    document.querySelectorAll('.collapsible-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        const target = document.getElementById(targetId);
        if (!target) return;
        const expanded = btn.getAttribute('aria-expanded') !== 'false';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        target.style.display = expanded ? 'none' : '';
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      const key = e.key;
      switch (key) {
        case ' ':
          e.preventDefault();
          this.togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          this.nextStep();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          this.prevStep();
          break;
        case 'ArrowUp':
          e.preventDefault();
          this.prevAlg();
          break;
        case 'ArrowDown':
          e.preventDefault();
          this.nextAlg();
          break;
        case 'r': case 'R':
          if (!e.ctrlKey) this.reset();
          break;
        case 'n': case 'N':
          this.randomAlg();
          break;
        case 'f': case 'F':
          this.enterFocusMode();
          break;
        case 'Escape':
          this.exitFocusMode();
          break;
      }
    });

    // Expose validate to console
    window.validateRubikData = () => this.validateData();
  },

  _toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar) return;
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  },
};

// Boot
document.addEventListener('DOMContentLoaded', () => {
  Trainer.init();
});
