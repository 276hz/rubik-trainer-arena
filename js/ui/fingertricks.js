/**
 * ============================================================
 *  FINGERTRICKS.JS – Upgraded Fingertrick System
 *  Color-coded: Push=blue, Pinch=red, Middle=orange, Thumb=purple
 * ============================================================
 */

'use strict';

const FINGERTRICK_GUIDE = {
  // Push = blue (#3b82f6)
  // Pinch = red (#ef4444)
  // Middle = orange (#f97316)
  // Thumb = purple (#a855f7)

  "R": {
    finger: "Index (right)",
    direction: "Push right layer UP",
    icon: "↑",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Right index finger pushes the right layer upward. Flick motion from below."
  },
  "R'": {
    finger: "Ring (right)",
    direction: "Pull right layer DOWN",
    icon: "↓",
    type: "pinch",
    color: "#ef4444",
    hand: "right",
    description: "Right ring finger pulls the right layer downward."
  },
  "R2": {
    finger: "Index (right) ×2",
    direction: "Double push right UP",
    icon: "↑↑",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Double index push. Can also be done as two R moves."
  },
  "R2'": {
    finger: "Ring (right) ×2",
    direction: "Double pull right DOWN",
    icon: "↓↓",
    type: "pinch",
    color: "#ef4444",
    hand: "right",
    description: "Double ring pull. Equivalent to R2."
  },
  "L": {
    finger: "Ring (left)",
    direction: "Push left layer UP",
    icon: "↑",
    type: "push",
    color: "#3b82f6",
    hand: "left",
    description: "Left ring finger pushes left layer upward."
  },
  "L'": {
    finger: "Index (left)",
    direction: "Pull left layer DOWN",
    icon: "↓",
    type: "pinch",
    color: "#ef4444",
    hand: "left",
    description: "Left index finger pulls left layer downward."
  },
  "U": {
    finger: "Index (right)",
    direction: "Flick top layer LEFT ↺",
    icon: "↺",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Right index finger flicks the top layer. Fast flick from the right side."
  },
  "U'": {
    finger: "Thumb (right)",
    direction: "Push top layer RIGHT ↻",
    icon: "↻",
    type: "thumb",
    color: "#a855f7",
    hand: "right",
    description: "Right thumb pushes top layer clockwise."
  },
  "U2": {
    finger: "Index (right) ×2",
    direction: "Double flick top",
    icon: "↺↺",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Two consecutive index flicks."
  },
  "U2'": {
    finger: "Thumb (right) ×2",
    direction: "Double push top",
    icon: "↻↻",
    type: "thumb",
    color: "#a855f7",
    hand: "right",
    description: "Two consecutive thumb pushes."
  },
  "F": {
    finger: "Middle (right)",
    direction: "Push front CW",
    icon: "⟳",
    type: "middle",
    color: "#f97316",
    hand: "right",
    description: "Right middle finger pushes the front layer clockwise."
  },
  "F'": {
    finger: "Thumb (right)",
    direction: "Pull front CCW",
    icon: "⟲",
    type: "thumb",
    color: "#a855f7",
    hand: "right",
    description: "Right thumb pulls front layer counterclockwise."
  },
  "F2": {
    finger: "Middle (right) ×2",
    direction: "Double push front",
    icon: "⟳⟳",
    type: "middle",
    color: "#f97316",
    hand: "right",
    description: "Double F move with middle finger."
  },
  "B": {
    finger: "Index/Middle (left)",
    direction: "Push back CW",
    icon: "⟳",
    type: "push",
    color: "#3b82f6",
    hand: "left",
    description: "Left hand fingertips push the back layer clockwise."
  },
  "B'": {
    finger: "Index/Middle (left)",
    direction: "Pull back CCW",
    icon: "⟲",
    type: "pinch",
    color: "#ef4444",
    hand: "left",
    description: "Left hand pulls back layer counterclockwise."
  },
  "D": {
    finger: "Ring (right)",
    direction: "Push bottom layer",
    icon: "⟳",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Bottom layer move. Ring finger of right hand."
  },
  "D'": {
    finger: "Middle/Index (right)",
    direction: "Pull bottom layer",
    icon: "⟲",
    type: "middle",
    color: "#f97316",
    hand: "right",
    description: "Bottom layer counterclockwise."
  },
  "D2": {
    finger: "Ring (right) ×2",
    direction: "Double bottom push",
    icon: "⟳⟳",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Double D move."
  },
  // Wide moves
  "r": {
    finger: "Ring+Middle (right)",
    direction: "Push R+slice UP",
    icon: "↑⟩",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Wide R: ring and middle fingers together push right two layers up."
  },
  "r'": {
    finger: "Index+Middle (right)",
    direction: "Pull R+slice DOWN",
    icon: "↓⟩",
    type: "pinch",
    color: "#ef4444",
    hand: "right",
    description: "Wide R': index and middle pull right two layers down."
  },
  "r2": {
    finger: "Ring+Middle (right) ×2",
    direction: "Double wide right push",
    icon: "↑↑",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Double wide R move."
  },
  "l": {
    finger: "Ring+Middle (left)",
    direction: "Push L+slice",
    icon: "↑⟨",
    type: "push",
    color: "#3b82f6",
    hand: "left",
    description: "Wide L: left hand ring and middle push left two layers."
  },
  "l'": {
    finger: "Index+Middle (left)",
    direction: "Pull L+slice",
    icon: "↓⟨",
    type: "pinch",
    color: "#ef4444",
    hand: "left",
    description: "Wide L' move."
  },
  "f": {
    finger: "Middle (right) wide",
    direction: "Push F+M CW",
    icon: "⟳⟩",
    type: "middle",
    color: "#f97316",
    hand: "right",
    description: "Wide F: middle finger pushes both front and S-slice."
  },
  "f'": {
    finger: "Thumb (right) wide",
    direction: "Pull F+M CCW",
    icon: "⟲⟩",
    type: "thumb",
    color: "#a855f7",
    hand: "right",
    description: "Wide F': thumb pulls front+slice back."
  },
  "u": {
    finger: "Index (right) wide",
    direction: "Flick top+E layer",
    icon: "↺⊤",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Wide U move. Top two layers rotate."
  },
  "u'": {
    finger: "Thumb (right) wide",
    direction: "Push top+E back",
    icon: "↻⊤",
    type: "thumb",
    color: "#a855f7",
    hand: "right",
    description: "Wide U' move."
  },
  // Slice moves
  "M": {
    finger: "Middle (left)",
    direction: "Slice middle DOWN (like L)",
    icon: "↓",
    type: "middle",
    color: "#f97316",
    hand: "left",
    description: "Middle slice. Left middle finger pushes down. Follows L direction."
  },
  "M'": {
    finger: "Middle (right)",
    direction: "Slice middle UP (like R)",
    icon: "↑",
    type: "middle",
    color: "#f97316",
    hand: "right",
    description: "Middle slice prime. Right middle finger pushes up."
  },
  "M2": {
    finger: "Both middles",
    direction: "Double middle slice",
    icon: "↕",
    type: "middle",
    color: "#f97316",
    hand: "both",
    description: "Double M move. Pinch with both middle fingers."
  },
  "M2'": {
    finger: "Both middles",
    direction: "Double middle slice (prime)",
    icon: "↕",
    type: "middle",
    color: "#f97316",
    hand: "both",
    description: "Same as M2 (180° is self-inverse)."
  },
  "S": {
    finger: "Both middles",
    direction: "S slice (like F)",
    icon: "⟳",
    type: "middle",
    color: "#f97316",
    hand: "both",
    description: "Standing slice, follows F direction."
  },
  "S'": {
    finger: "Both middles",
    direction: "S slice CCW",
    icon: "⟲",
    type: "middle",
    color: "#f97316",
    hand: "both",
    description: "Standing slice counterclockwise."
  },
  "E": {
    finger: "Ring (right)",
    direction: "Equatorial slice (like D)",
    icon: "⟳",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Equatorial slice, follows D direction."
  },
  "E'": {
    finger: "Index (right)",
    direction: "Equatorial slice CCW",
    icon: "⟲",
    type: "push",
    color: "#3b82f6",
    hand: "right",
    description: "Equatorial slice counterclockwise."
  },
  // Rotations
  "x": {
    finger: "Whole cube",
    direction: "Rotate cube like R",
    icon: "🔄",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on R axis. Regrip."
  },
  "x'": {
    finger: "Whole cube",
    direction: "Rotate cube like R'",
    icon: "🔄",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on R' axis."
  },
  "x2": {
    finger: "Whole cube ×2",
    direction: "180° on R axis",
    icon: "🔄🔄",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Half rotation on x axis."
  },
  "y": {
    finger: "Whole cube",
    direction: "Rotate cube like U",
    icon: "↺",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on U axis. Very common in F2L."
  },
  "y'": {
    finger: "Whole cube",
    direction: "Rotate cube like U'",
    icon: "↻",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on U' axis."
  },
  "y2": {
    finger: "Whole cube ×2",
    direction: "180° on U axis",
    icon: "↺↺",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Half rotation on y axis."
  },
  "z": {
    finger: "Whole cube",
    direction: "Rotate cube like F",
    icon: "🔄",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on F axis."
  },
  "z'": {
    finger: "Whole cube",
    direction: "Rotate cube like F'",
    icon: "🔄",
    type: "rotation",
    color: "#64748b",
    hand: "both",
    description: "Rotate entire cube on F' axis."
  },
};

/**
 * Get fingertrick data for a move, with fallback.
 */
function getFingertrick(move) {
  if (!move) return _fallback(move);
  const normalized = move.replace(/[ʼ''`]/g, "'").trim();
  return FINGERTRICK_GUIDE[normalized] || _fallback(normalized);
}

function _fallback(move) {
  return {
    finger: "Standard grip",
    direction: move || "—",
    icon: "•",
    type: "push",
    color: "#64748b",
    hand: "both",
    description: `Move: ${move || '?'}`
  };
}

/**
 * Render the fingertrick list for an algorithm.
 * Returns HTML string.
 */
function renderFingertrickList(moves, activeMoveIndex = -1) {
  if (!moves || !moves.length) return '<div class="ft-empty">No moves</div>';

  return moves.map((move, idx) => {
    const ft = getFingertrick(move);
    const isActive = idx === activeMoveIndex;
    const isDone = idx < activeMoveIndex;

    return `
      <div class="ft-row${isActive ? ' active' : ''}${isDone ? ' done' : ''}" data-move-idx="${idx}">
        <span class="ft-move" style="color:${ft.color}">${move}</span>
        <span class="ft-icon">${ft.icon}</span>
        <div class="ft-text">
          <strong>${ft.finger}</strong>
          <small>${ft.direction}</small>
        </div>
      </div>
    `.trim();
  }).join('');
}

// Export
if (typeof module !== 'undefined') {
  module.exports = { FINGERTRICK_GUIDE, getFingertrick, renderFingertrickList };
}
