/**
 * ============================================================
 *  APP.JS – Application Bootstrap & Utilities
 *  RubikPRO v2
 * ============================================================
 */

'use strict';

// app.js initializes after all modules load.
// Trainer.init() is called from trainer.js DOMContentLoaded.
// This file adds supplementary app-level utilities.

// ── Console welcome ──────────────────────────────────────────
(function() {
  const style = [
    'background: linear-gradient(135deg, #070d18, #0f1c30)',
    'color: #00f5c3',
    'font-size: 14px',
    'font-weight: bold',
    'padding: 8px 16px',
    'border-radius: 6px',
  ].join(';');

  console.log('%c RubikPRO v2 — Speedcuber Trainer ', style);
  console.log('%c Commands: validateRubikData() | __trainer ', 'color:#b06cff;font-size:12px');
})();

// ── PWA install prompt ───────────────────────────────────────
let _deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  _deferredPrompt = e;
  // Could show a custom install button here
});

// ── Prevent double-tap zoom on mobile (iOS) ──────────────────
let _lastTouchEnd = 0;
document.addEventListener('touchend', e => {
  const now = Date.now();
  if (now - _lastTouchEnd <= 300) {
    e.preventDefault();
  }
  _lastTouchEnd = now;
}, { passive: false });

// ── Handle visibility change (pause on hide) ─────────────────
document.addEventListener('visibilitychange', () => {
  if (document.hidden && window.__trainer && window.__trainer.isPlaying) {
    window.__trainer.pause();
  }
});

// ── Global error handler (no console spam) ───────────────────
window.addEventListener('unhandledrejection', e => {
  console.warn('[RubikPRO] Unhandled promise rejection:', e.reason);
  e.preventDefault();
});
