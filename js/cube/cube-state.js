/**
 * ============================================================
 *  CUBE-STATE.JS – Pure Rubik's Cube State Engine
 *  Handles all move logic without rendering
 * ============================================================
 */

'use strict';

class CubeState {

  static FACES = ['U', 'D', 'F', 'B', 'R', 'L'];

  static COLORS = {
    U: '#facc15',  // yellow
    D: '#f1f5f9',  // white
    F: '#ef4444',  // red
    B: '#f97316',  // orange
    R: '#3b82f6',  // blue
    L: '#22c55e',  // green
    X: '#1a2535',  // hidden
  };

  constructor() {
    this.state = this._solved();
  }

  /** Deep-clone the state */
  clone() {
    const c = new CubeState();
    for (const f of CubeState.FACES) {
      c.state[f] = [...this.state[f]];
    }
    return c;
  }

  /** Return a solved state object */
  _solved() {
    const s = {};
    for (const f of CubeState.FACES) {
      s[f] = Array(9).fill(f);
    }
    return s;
  }

  /** Reset to solved */
  reset() {
    this.state = this._solved();
    return this;
  }

  /** Is current state solved? */
  isSolved() {
    return CubeState.FACES.every(f =>
      this.state[f].every(c => c === f)
    );
  }

  /** Apply a sequence of move strings */
  applyMoves(moves) {
    if (typeof moves === 'string') moves = parseAlgorithm(moves);
    for (const m of moves) this.applyMove(m);
    return this;
  }

  /** Apply a single move */
  applyMove(moveStr) {
    if (!moveStr) return this;
    const s = moveStr.replace(/[ʼ''`]/g, "'").trim();
    const face = s[0];
    const prime = s.includes("'");
    const double = s.includes('2');
    const cw = !prime;

    const times = double ? 2 : 1;
    for (let i = 0; i < times; i++) {
      this._exec(face, cw);
    }
    return this;
  }

  _exec(face, cw) {
    switch (face) {
      case 'U': return this._U(cw);
      case 'D': return this._D(cw);
      case 'R': return this._R(cw);
      case 'L': return this._L(cw);
      case 'F': return this._F(cw);
      case 'B': return this._B(cw);
      case 'M': return this._M(cw);
      case 'E': return this._E(cw);
      case 'S': return this._S(cw);
      case 'r': return this._R(cw), this._M(!cw);
      case 'l': return this._L(cw), this._M(cw);
      case 'u': return this._U(cw), this._E(!cw);
      case 'd': return this._D(cw), this._E(cw);
      case 'f': return this._F(cw), this._S(cw);
      case 'b': return this._B(cw), this._S(!cw);
      case 'x': return this._rotX(cw);
      case 'y': return this._rotY(cw);
      case 'z': return this._rotZ(cw);
      default: return; // Unsupported move - no crash
    }
  }

  // ── Utilities ────────────────────────────────────────────
  _rotateFaceCW(f) {
    const o = this.state[f];
    this.state[f] = [o[6],o[3],o[0],o[7],o[4],o[1],o[8],o[5],o[2]];
  }
  _rotateFaceCCW(f) {
    const o = this.state[f];
    this.state[f] = [o[2],o[5],o[8],o[1],o[4],o[7],o[0],o[3],o[6]];
  }

  _cycleGroups(groups) {
    // groups: [[face,idx]...] × 4, rotate last→first
    const s = this.state;
    const saved = groups[3].map(([f,i]) => s[f][i]);
    for (let g = 3; g > 0; g--) {
      groups[g].forEach(([f,i],k) => { s[f][i] = s[groups[g-1][k][0]][groups[g-1][k][1]]; });
    }
    groups[0].forEach(([f,i],k) => { s[f][i] = saved[k]; });
  }

  // ── Face moves ────────────────────────────────────────────
  _U(cw) {
    cw ? this._rotateFaceCW('U') : this._rotateFaceCCW('U');
    const top = [['F',0],['F',1],['F',2]];
    if (cw) {
      this._cycleGroups([
        [['F',0],['F',1],['F',2]],
        [['R',0],['R',1],['R',2]],
        [['B',0],['B',1],['B',2]],
        [['L',0],['L',1],['L',2]],
      ]);
    } else {
      this._cycleGroups([
        [['F',0],['F',1],['F',2]],
        [['L',0],['L',1],['L',2]],
        [['B',0],['B',1],['B',2]],
        [['R',0],['R',1],['R',2]],
      ]);
    }
  }

  _D(cw) {
    cw ? this._rotateFaceCW('D') : this._rotateFaceCCW('D');
    if (cw) {
      this._cycleGroups([
        [['F',6],['F',7],['F',8]],
        [['L',6],['L',7],['L',8]],
        [['B',6],['B',7],['B',8]],
        [['R',6],['R',7],['R',8]],
      ]);
    } else {
      this._cycleGroups([
        [['F',6],['F',7],['F',8]],
        [['R',6],['R',7],['R',8]],
        [['B',6],['B',7],['B',8]],
        [['L',6],['L',7],['L',8]],
      ]);
    }
  }

  _R(cw) {
    cw ? this._rotateFaceCW('R') : this._rotateFaceCCW('R');
    if (cw) {
      this._cycleGroups([
        [['U',2],['U',5],['U',8]],
        [['B',6],['B',3],['B',0]],
        [['D',2],['D',5],['D',8]],
        [['F',2],['F',5],['F',8]],
      ]);
    } else {
      this._cycleGroups([
        [['U',2],['U',5],['U',8]],
        [['F',2],['F',5],['F',8]],
        [['D',2],['D',5],['D',8]],
        [['B',6],['B',3],['B',0]],
      ]);
    }
  }

  _L(cw) {
    cw ? this._rotateFaceCW('L') : this._rotateFaceCCW('L');
    if (cw) {
      this._cycleGroups([
        [['U',0],['U',3],['U',6]],
        [['F',0],['F',3],['F',6]],
        [['D',0],['D',3],['D',6]],
        [['B',8],['B',5],['B',2]],
      ]);
    } else {
      this._cycleGroups([
        [['U',0],['U',3],['U',6]],
        [['B',8],['B',5],['B',2]],
        [['D',0],['D',3],['D',6]],
        [['F',0],['F',3],['F',6]],
      ]);
    }
  }

  _F(cw) {
    cw ? this._rotateFaceCW('F') : this._rotateFaceCCW('F');
    if (cw) {
      this._cycleGroups([
        [['U',6],['U',7],['U',8]],
        [['R',0],['R',3],['R',6]],
        [['D',2],['D',1],['D',0]],
        [['L',8],['L',5],['L',2]],
      ]);
    } else {
      this._cycleGroups([
        [['U',6],['U',7],['U',8]],
        [['L',8],['L',5],['L',2]],
        [['D',2],['D',1],['D',0]],
        [['R',0],['R',3],['R',6]],
      ]);
    }
  }

  _B(cw) {
    cw ? this._rotateFaceCW('B') : this._rotateFaceCCW('B');
    if (cw) {
      this._cycleGroups([
        [['U',2],['U',1],['U',0]],
        [['L',0],['L',3],['L',6]],
        [['D',6],['D',7],['D',8]],
        [['R',8],['R',5],['R',2]],
      ]);
    } else {
      this._cycleGroups([
        [['U',2],['U',1],['U',0]],
        [['R',8],['R',5],['R',2]],
        [['D',6],['D',7],['D',8]],
        [['L',0],['L',3],['L',6]],
      ]);
    }
  }

  _M(cw) {
    // M follows L direction
    if (cw) {
      this._cycleGroups([
        [['U',1],['U',4],['U',7]],
        [['F',1],['F',4],['F',7]],
        [['D',1],['D',4],['D',7]],
        [['B',7],['B',4],['B',1]],
      ]);
    } else {
      this._cycleGroups([
        [['U',1],['U',4],['U',7]],
        [['B',7],['B',4],['B',1]],
        [['D',1],['D',4],['D',7]],
        [['F',1],['F',4],['F',7]],
      ]);
    }
  }

  _E(cw) {
    // E follows D direction
    if (cw) {
      this._cycleGroups([
        [['F',3],['F',4],['F',5]],
        [['L',3],['L',4],['L',5]],
        [['B',3],['B',4],['B',5]],
        [['R',3],['R',4],['R',5]],
      ]);
    } else {
      this._cycleGroups([
        [['F',3],['F',4],['F',5]],
        [['R',3],['R',4],['R',5]],
        [['B',3],['B',4],['B',5]],
        [['L',3],['L',4],['L',5]],
      ]);
    }
  }

  _S(cw) {
    // S follows F direction
    if (cw) {
      this._cycleGroups([
        [['U',3],['U',4],['U',5]],
        [['R',1],['R',4],['R',7]],
        [['D',5],['D',4],['D',3]],
        [['L',7],['L',4],['L',1]],
      ]);
    } else {
      this._cycleGroups([
        [['U',3],['U',4],['U',5]],
        [['L',7],['L',4],['L',1]],
        [['D',5],['D',4],['D',3]],
        [['R',1],['R',4],['R',7]],
      ]);
    }
  }

  // ── Whole-cube rotations ──────────────────────────────────
  _rotX(cw) {
    // x: like R for whole cube
    const s = this.state;
    if (cw) {
      const tmp = { U: [...s.U], F: [...s.F], D: [...s.D], B: [...s.B] };
      s.U = tmp.F;
      s.F = tmp.D;
      s.D = [...tmp.B].reverse().map((_, i, a) => a[8-i]);
      // actually: D = B rotated 180 on the sticker array for face orientation
      // Simplified: D gets B with top-bottom flip
      s.D = [tmp.B[8],tmp.B[7],tmp.B[6],tmp.B[5],tmp.B[4],tmp.B[3],tmp.B[2],tmp.B[1],tmp.B[0]];
      s.B = [tmp.U[8],tmp.U[7],tmp.U[6],tmp.U[5],tmp.U[4],tmp.U[3],tmp.U[2],tmp.U[1],tmp.U[0]];
      this._rotateFaceCW('R');
      this._rotateFaceCCW('L');
    } else {
      const tmp = { U: [...s.U], F: [...s.F], D: [...s.D], B: [...s.B] };
      s.F = tmp.U;
      s.D = tmp.F;
      s.U = [tmp.B[8],tmp.B[7],tmp.B[6],tmp.B[5],tmp.B[4],tmp.B[3],tmp.B[2],tmp.B[1],tmp.B[0]];
      s.B = [tmp.D[8],tmp.D[7],tmp.D[6],tmp.D[5],tmp.D[4],tmp.D[3],tmp.D[2],tmp.D[1],tmp.D[0]];
      this._rotateFaceCCW('R');
      this._rotateFaceCW('L');
    }
  }

  _rotY(cw) {
    const s = this.state;
    if (cw) {
      const tmp = { F: [...s.F], R: [...s.R], B: [...s.B], L: [...s.L] };
      s.F = tmp.R; s.R = tmp.B; s.B = tmp.L; s.L = tmp.F;
      this._rotateFaceCW('U');
      this._rotateFaceCCW('D');
    } else {
      const tmp = { F: [...s.F], R: [...s.R], B: [...s.B], L: [...s.L] };
      s.F = tmp.L; s.L = tmp.B; s.B = tmp.R; s.R = tmp.F;
      this._rotateFaceCCW('U');
      this._rotateFaceCW('D');
    }
  }

  _rotZ(cw) {
    const s = this.state;
    const rotCW = arr => [arr[6],arr[3],arr[0],arr[7],arr[4],arr[1],arr[8],arr[5],arr[2]];
    const rotCCW = arr => [arr[2],arr[5],arr[8],arr[1],arr[4],arr[7],arr[0],arr[3],arr[6]];
    if (cw) {
      const tmp = { U: [...s.U], R: [...s.R], D: [...s.D], L: [...s.L] };
      s.U = rotCW(tmp.L);
      s.R = rotCW(tmp.U);
      s.D = rotCW(tmp.R);
      s.L = rotCW(tmp.D);
      this._rotateFaceCW('F');
      this._rotateFaceCCW('B');
    } else {
      const tmp = { U: [...s.U], R: [...s.R], D: [...s.D], L: [...s.L] };
      s.U = rotCCW(tmp.R);
      s.R = rotCCW(tmp.D);
      s.D = rotCCW(tmp.L);
      s.L = rotCCW(tmp.U);
      this._rotateFaceCCW('F');
      this._rotateFaceCW('B');
    }
  }

  /**
   * Generate the case starting state from an algorithm.
   * CORRECT TRAINER FLOW:
   *   caseState = solved + inverse(alg)
   * Then when algorithm is applied, result = solved.
   */
  static generateCaseState(algStr) {
    const cs = new CubeState();
    const inverse = invertAlgorithm(algStr);
    cs.applyMoves(parseAlgorithm(inverse));
    return cs;
  }

  /**
   * Rebuild state from move history starting at a case.
   */
  static rebuildFromHistory(startState, moves, upToIndex) {
    const cs = startState.clone();
    const limit = Math.min(upToIndex, moves.length);
    for (let i = 0; i < limit; i++) {
      cs.applyMove(moves[i]);
    }
    return cs;
  }
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { CubeState };
}
