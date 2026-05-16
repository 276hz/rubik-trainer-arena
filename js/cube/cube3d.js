/**
 * ============================================================
 *  CUBE3D.JS – Premium 3D Rubik's Cube Renderer
 *  Uses Canvas 2D for cross-platform reliable rendering
 *  Isometric-style 3D projection, smooth layer animations
 * ============================================================
 */

'use strict';

class Cube3D {
  constructor(canvasId, stateRef) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.stateRef = stateRef; // Reference to CubeState

    // Animation state
    this.animating = false;
    this.animQueue = [];
    this.currentAnim = null;
    this.rafId = null;
    this._stopped = false;

    // Camera/view
    this.rotX = 25;   // degrees pitch
    this.rotY = -35;  // degrees yaw
    this.zoom = 1.0;

    // Touch/mouse drag
    this.isDragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.velX = 0;
    this.velY = 0;

    // Geometry
    this.cubeSize = 0; // computed in resize
    this.CUBIE_SIZE = 1;
    this.GAP = 0.04;
    this.TOTAL = 3 * this.CUBIE_SIZE + 2 * this.GAP;

    // Current move being animated
    this.currentMoveLabel = '';
    this.moveCallbacks = { onMoveStart: null, onMoveEnd: null, onComplete: null };

    if (this.canvas) {
      this._setup();
    }
  }

  _setup() {
    this._resize();
    this._bindPointer();
    this._render();

    const ro = new ResizeObserver(() => this._resize());
    ro.observe(this.canvas.parentElement);
  }

  _resize() {
    const parent = this.canvas.parentElement;
    const w = parent.clientWidth;
    const h = parent.clientHeight || w;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.scale(dpr, dpr);
    this.W = w;
    this.H = h;
    this.cubeSize = Math.min(w, h) * 0.72;
  }

  // ── Pointer / touch drag ─────────────────────────────────
  _bindPointer() {
    const el = this.canvas;

    const onDown = (x, y) => {
      this.isDragging = true;
      this.lastX = x; this.lastY = y;
      this.velX = 0; this.velY = 0;
    };
    const onMove = (x, y) => {
      if (!this.isDragging) return;
      const dx = x - this.lastX;
      const dy = y - this.lastY;
      this.velX = dx; this.velY = dy;
      this.rotY += dx * 0.5;
      this.rotX += dy * 0.4;
      this.rotX = Math.max(-60, Math.min(80, this.rotX));
      this.lastX = x; this.lastY = y;
    };
    const onUp = () => { this.isDragging = false; };

    el.addEventListener('mousedown', e => onDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onUp);

    el.addEventListener('touchstart', e => {
      const t = e.touches[0];
      onDown(t.clientX, t.clientY);
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      const t = e.touches[0];
      onMove(t.clientX, t.clientY);
    }, { passive: true });
    el.addEventListener('touchend', onUp);
  }

  // ── Main render loop ─────────────────────────────────────
  _render() {
    if (this._stopped) return;
    this.rafId = requestAnimationFrame(() => this._render());

    // Momentum
    if (!this.isDragging && (Math.abs(this.velX) > 0.1 || Math.abs(this.velY) > 0.1)) {
      this.rotY += this.velX * 0.35;
      this.rotX += this.velY * 0.35;
      this.rotX = Math.max(-60, Math.min(80, this.rotX));
      this.velX *= 0.88;
      this.velY *= 0.88;
    }

    this._drawFrame();
  }

  _drawFrame() {
    const ctx = this.ctx;
    const W = this.W, H = this.H;

    ctx.clearRect(0, 0, W, H);

    // Draw all 6 faces projected
    this._drawCube();

    // Move label overlay
    if (this.currentMoveLabel) {
      this._drawMoveLabel();
    }
  }

  // ── 3D projection ────────────────────────────────────────
  _project(x, y, z) {
    const rx = this.rotX * Math.PI / 180;
    const ry = this.rotY * Math.PI / 180;

    // Rotate around Y axis
    const x2 = x * Math.cos(ry) + z * Math.sin(ry);
    const y2 = y;
    const z2 = -x * Math.sin(ry) + z * Math.cos(ry);

    // Rotate around X axis
    const x3 = x2;
    const y3 = y2 * Math.cos(rx) - z2 * Math.sin(rx);
    const z3 = y2 * Math.sin(rx) + z2 * Math.cos(rx);

    // Weak perspective
    const fov = 6;
    const scale = this.cubeSize / (fov + z3 / this.TOTAL * 0.5);

    return {
      sx: this.W / 2 + x3 * scale,
      sy: this.H / 2 + y3 * scale * 0.98,
      z: z3
    };
  }

  _drawCube() {
    const T = this.TOTAL;
    const S = this.CUBIE_SIZE;
    const G = this.GAP;

    // Build all visible face quads
    const faces = this._buildFaceQuads();

    // Sort by depth (painter's algorithm)
    faces.sort((a, b) => a.depth - b.depth);

    for (const face of faces) {
      this._drawFaceQuad(face);
    }
  }

  _buildFaceQuads() {
    const S = this.CUBIE_SIZE;
    const G = this.GAP;
    const T = this.TOTAL;
    const o = T / 2; // offset to center
    const state = this.stateRef.state;
    const quads = [];

    // Face definitions: [face, normal_axis, normal_sign, {u: axis, v: axis}]
    // For each face, we have a 3x3 grid of stickers
    const faceDefs = [
      {
        name: 'U', // top
        corners: (col, row) => {
          const x = -o + col * (S + G);
          const y = o;
          const z = -o + row * (S + G);
          return [
            { x, y, z },
            { x: x + S, y, z },
            { x: x + S, y, z: z + S },
            { x, y, z: z + S },
          ];
        },
        sticker: (col, row) => state.U[row * 3 + col],
      },
      {
        name: 'D', // bottom
        corners: (col, row) => {
          const x = -o + col * (S + G);
          const y = -o;
          const z = -o + (2 - row) * (S + G);
          return [
            { x, y, z },
            { x: x + S, y, z },
            { x: x + S, y, z: z + S },
            { x, y, z: z + S },
          ];
        },
        sticker: (col, row) => state.D[row * 3 + col],
      },
      {
        name: 'F', // front (z = +o)
        corners: (col, row) => {
          const x = -o + col * (S + G);
          const y = o - row * (S + G);
          const z = o;
          return [
            { x, y, z },
            { x: x + S, y, z },
            { x: x + S, y: y - S, z },
            { x, y: y - S, z },
          ];
        },
        sticker: (col, row) => state.F[row * 3 + col],
      },
      {
        name: 'B', // back (z = -o)
        corners: (col, row) => {
          const x = o - col * (S + G);
          const y = o - row * (S + G);
          const z = -o;
          return [
            { x, y, z },
            { x: x - S, y, z },
            { x: x - S, y: y - S, z },
            { x, y: y - S, z },
          ];
        },
        sticker: (col, row) => state.B[row * 3 + col],
      },
      {
        name: 'R', // right (x = +o)
        corners: (col, row) => {
          const y = o - row * (S + G);
          const z = -o + col * (S + G);
          const x = o;
          return [
            { x, y, z },
            { x, y, z: z + S },
            { x, y: y - S, z: z + S },
            { x, y: y - S, z },
          ];
        },
        sticker: (col, row) => state.R[row * 3 + col],
      },
      {
        name: 'L', // left (x = -o)
        corners: (col, row) => {
          const y = o - row * (S + G);
          const z = o - col * (S + G);
          const x = -o;
          return [
            { x, y, z },
            { x, y, z: z - S },
            { x, y: y - S, z: z - S },
            { x, y: y - S, z },
          ];
        },
        sticker: (col, row) => state.L[row * 3 + col],
      },
    ];

    for (const fd of faceDefs) {
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const pts3d = fd.corners(col, row);
          const pts2d = pts3d.map(p => this._project(p.x, p.y, p.z));

          // Depth = average Z of projected points
          const depth = pts2d.reduce((s, p) => s + p.z, 0) / 4;

          // Backface culling: check winding
          const v1x = pts2d[1].sx - pts2d[0].sx;
          const v1y = pts2d[1].sy - pts2d[0].sy;
          const v2x = pts2d[2].sx - pts2d[0].sx;
          const v2y = pts2d[2].sy - pts2d[0].sy;
          const cross = v1x * v2y - v1y * v2x;
          if (cross > 0) continue; // backface

          const stickerFace = fd.sticker(col, row);
          const color = CubeState.COLORS[stickerFace] || '#1a2535';
          const isHighlighted = this.highlightedFace === fd.name;

          quads.push({ pts2d, color, depth, face: fd.name, isHighlighted });
        }
      }
    }

    // Also draw black cube body
    quads.push(...this._buildBodyQuads());

    return quads;
  }

  _buildBodyQuads() {
    const o = this.TOTAL / 2 + 0.02;
    const bodyFaces = [
      [ {x:-o,y:o,z:-o},{x:o,y:o,z:-o},{x:o,y:o,z:o},{x:-o,y:o,z:o} ], // U
      [ {x:-o,y:-o,z:o},{x:o,y:-o,z:o},{x:o,y:-o,z:-o},{x:-o,y:-o,z:-o} ], // D
      [ {x:-o,y:o,z:o},{x:o,y:o,z:o},{x:o,y:-o,z:o},{x:-o,y:-o,z:o} ], // F
      [ {x:o,y:o,z:-o},{x:-o,y:o,z:-o},{x:-o,y:-o,z:-o},{x:o,y:-o,z:-o} ], // B
      [ {x:o,y:o,z:-o},{x:o,y:o,z:o},{x:o,y:-o,z:o},{x:o,y:-o,z:-o} ], // R
      [ {x:-o,y:o,z:o},{x:-o,y:o,z:-o},{x:-o,y:-o,z:-o},{x:-o,y:-o,z:o} ], // L
    ];

    const quads = [];
    for (const pts3d of bodyFaces) {
      const pts2d = pts3d.map(p => this._project(p.x, p.y, p.z));
      const depth = pts2d.reduce((s, p) => s + p.z, 0) / 4 - 0.01;
      const v1x = pts2d[1].sx - pts2d[0].sx;
      const v1y = pts2d[1].sy - pts2d[0].sy;
      const v2x = pts2d[2].sx - pts2d[0].sx;
      const v2y = pts2d[2].sy - pts2d[0].sy;
      const cross = v1x * v2y - v1y * v2x;
      if (cross > 0) continue;
      quads.push({ pts2d, color: '#0a0f18', depth, face: null, isBody: true });
    }
    return quads;
  }

  _drawFaceQuad({ pts2d, color, isHighlighted, isBody }) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(pts2d[0].sx, pts2d[0].sy);
    for (let i = 1; i < pts2d.length; i++) {
      ctx.lineTo(pts2d[i].sx, pts2d[i].sy);
    }
    ctx.closePath();

    if (isBody) {
      ctx.fillStyle = '#060b14';
      ctx.strokeStyle = '#0d1525';
      ctx.lineWidth = 0.5;
      ctx.fill();
      ctx.stroke();
      return;
    }

    // Sticker
    ctx.fillStyle = color;
    ctx.fill();

    // Subtle highlight on top-left
    const grad = ctx.createLinearGradient(
      pts2d[0].sx, pts2d[0].sy,
      pts2d[2].sx, pts2d[2].sy
    );
    grad.addColorStop(0, 'rgba(255,255,255,0.15)');
    grad.addColorStop(1, 'rgba(0,0,0,0.1)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Border
    if (isHighlighted) {
      ctx.strokeStyle = '#00f5c3';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#00f5c3';
      ctx.shadowBlur = 8;
    } else {
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  _drawMoveLabel() {
    const ctx = this.ctx;
    const x = this.W / 2;
    const y = this.H - 18;

    ctx.font = `bold 18px 'Azeret Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';

    // Glow
    ctx.shadowColor = '#00f5c3';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#00f5c3';
    ctx.fillText(this.currentMoveLabel, x, y);
    ctx.shadowBlur = 0;
  }

  // ── Public API ───────────────────────────────────────────
  setHighlight(face) {
    this.highlightedFace = face || null;
  }

  setMoveLabel(label) {
    this.currentMoveLabel = label || '';
  }

  stop() {
    this._stopped = false; // Don't actually stop the render loop
    this.animating = false;
    this.animQueue = [];
    this.currentAnim = null;
    this.currentMoveLabel = '';
    this.highlightedFace = null;
  }

  destroy() {
    this._stopped = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  /**
   * Animate a sequence of moves.
   * Moves are applied to stateRef.
   * Callbacks fire on each move.
   */
  async animateMoves(moves, {
    speed = 1,
    onMoveStart = () => {},
    onMoveEnd = () => {},
    onComplete = () => {},
  } = {}) {
    this.animating = true;
    const delay = ms => new Promise(r => setTimeout(r, ms));
    const moveDelay = Math.max(80, Math.round(600 / speed));

    for (let i = 0; i < moves.length; i++) {
      if (!this.animating) break;

      const move = moves[i];
      onMoveStart(move, i);

      // Animate: highlight + apply move
      const meta = typeof getMoveMetadata === 'function' ? getMoveMetadata(move) : {};
      const baseFace = move[0].toUpperCase();
      this.setHighlight(baseFace);
      this.setMoveLabel(move);

      // Apply move to state
      this.stateRef.applyMove(move);

      await delay(moveDelay);

      this.setHighlight(null);
      onMoveEnd(move, i);
    }

    this.setMoveLabel('');
    this.setHighlight(null);
    this.animating = false;
    onComplete();
  }
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { Cube3D };
}
