/**
 * ============================================================
 *  PARSER.JS – Move parsing, inversion, normalization
 *  Core logic for correct trainer flow:
 *    caseState = applyMoves(solved, invertAlgorithm(alg))
 * ============================================================
 */

'use strict';

// Valid move faces (canonical)
const VALID_FACES = new Set(['R','L','U','D','F','B','M','E','S','x','y','z','r','l','u','d','f','b']);

// Face categories for color coding
const FACE_META = {
  R: { type: 'layer', color: '#3b9eff' },
  L: { type: 'layer', color: '#22c55e' },
  U: { type: 'layer', color: '#ffb700' },
  D: { type: 'layer', color: '#94a3b8' },
  F: { type: 'layer', color: '#ff4757' },
  B: { type: 'layer', color: '#f97316' },
  M: { type: 'slice', color: '#b06cff' },
  E: { type: 'slice', color: '#b06cff' },
  S: { type: 'slice', color: '#b06cff' },
  r: { type: 'wide',  color: '#60a5fa' },
  l: { type: 'wide',  color: '#4ade80' },
  u: { type: 'wide',  color: '#fcd34d' },
  d: { type: 'wide',  color: '#94a3b8' },
  f: { type: 'wide',  color: '#f87171' },
  b: { type: 'wide',  color: '#fb923c' },
  x: { type: 'rotation', color: '#64748b' },
  y: { type: 'rotation', color: '#64748b' },
  z: { type: 'rotation', color: '#64748b' },
};

/**
 * Parse an algorithm string into an array of move tokens.
 * Handles: R, R', R2, R2', (R U R'), wide moves, slices, rotations
 * Also handles: Rw (= r), ʼ (unicode prime), etc.
 */
function parseAlgorithm(algStr) {
  if (!algStr || typeof algStr !== 'string') return [];

  // Normalize quote variants
  let s = algStr
    .replace(/[ʼ''`]/g, "'")
    .replace(/\[.*?\]/g, '')       // remove bracketed notes
    .replace(/\(|\)/g, ' ')        // remove parentheses
    .replace(/\s+/g, ' ')
    .trim();

  // Handle Rw notation → r
  s = s.replace(/([RLUDFBrludfb])w/g, (_, f) => f.toLowerCase());

  // Match tokens: face letter + optional 2 + optional prime
  const regex = /[RLUDFBMSExyzrludfb][2]?'?/g;
  const tokens = s.match(regex) || [];

  return tokens.filter(t => {
    const face = t[0];
    return VALID_FACES.has(face);
  });
}

/**
 * Normalize a single move string.
 * Returns canonical form or null if invalid.
 */
function normalizeMove(move) {
  if (!move) return null;
  const s = move.replace(/[ʼ''`]/g, "'").trim();
  const regex = /^([RLUDFBMSExyzrludfb])(2)?(')?$/;
  const m = s.match(regex);
  if (!m) return null;
  const [, face, dbl, prime] = m;
  // Canonical: face + 2? + '?
  let result = face;
  if (dbl) result += '2';
  if (prime) result += "'";
  return result;
}

/**
 * Invert a single move.
 *  R → R'
 *  R' → R
 *  R2 → R2  (R2 is self-inverse)
 *  R2' → R2 (same as R2)
 */
function invertMove(move) {
  if (!move) return null;
  const m = normalizeMove(move);
  if (!m) return null;

  const face = m[0];
  const hasDouble = m.includes('2');
  const hasPrime = m.includes("'");

  if (hasDouble) {
    // R2 and R2' are both R2 (180° is self-inverse)
    return face + '2';
  }

  return hasPrime ? face : face + "'";
}

/**
 * Invert an entire algorithm.
 * invertAlgorithm("R U R' U'") → "U R U' R'"
 */
function invertAlgorithm(algStr) {
  const moves = parseAlgorithm(algStr);
  return moves.map(invertMove).reverse().filter(Boolean).join(' ');
}

/**
 * Get metadata for a move (color, type).
 */
function getMoveMetadata(move) {
  if (!move) return { type: 'unknown', color: '#64748b', face: '' };
  const face = move[0];
  return {
    face,
    isRotation: ['x','y','z'].includes(face),
    isSlice: ['M','E','S'].includes(face),
    isWide: ['r','l','u','d','f','b'].includes(face),
    isPrime: move.includes("'"),
    isDouble: move.includes('2'),
    color: (FACE_META[face] || {}).color || '#64748b',
    type: (FACE_META[face] || {}).type || 'layer',
  };
}

/**
 * Validate an algorithm string.
 * Returns { valid: boolean, warnings: string[], moves: string[] }
 */
function validateAlgorithm(algStr) {
  if (!algStr) return { valid: false, warnings: ['Empty algorithm'], moves: [] };

  const moves = parseAlgorithm(algStr);
  const warnings = [];

  if (moves.length === 0) {
    return { valid: false, warnings: ['No valid moves found'], moves: [] };
  }

  // Check for consecutive moves on same face (minor warning)
  for (let i = 0; i < moves.length - 1; i++) {
    const a = moves[i][0].toUpperCase();
    const b = moves[i+1][0].toUpperCase();
    if (a === b && !['x','y','z'].includes(a)) {
      warnings.push(`Consecutive ${a} moves at position ${i} — consider combining`);
    }
  }

  return { valid: true, warnings, moves };
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { parseAlgorithm, normalizeMove, invertMove, invertAlgorithm, getMoveMetadata, validateAlgorithm, FACE_META };
}
