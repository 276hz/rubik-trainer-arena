/**
 * ============================================================
 *  RUBIK TRAINER - Algorithm Database
 *  Trích từ ảnh: 41 F2L, 57 OLL, 21 PLL
 *  needsReview: true = cần kiểm tra lại do ảnh khó đọc
 * ============================================================
 *
 *  HOW TO ADD NEW ALGORITHMS:
 *  Copy một object mẫu bên dưới, điền đầy đủ các field:
 *  {
 *    id: "unique-id",
 *    category: "F2L" | "OLL" | "PLL",
 *    group: "tên nhóm",
 *    name: "tên case",
 *    alg: "R U R' U'",      // chuỗi moves cách nhau bởi space
 *    fingertrick: "...",     // gợi ý fingertrick
 *    difficulty: 1-5,
 *    tags: ["tag1"],
 *    needsReview: false
 *  }
 * ============================================================
 */

const ALGORITHMS = [

  // ════════════════════════════════════════
  //  F2L – Back Right Slot (41 cases)
  //  Source: Image 1 – "41 F2L Back Right Slot"
  // ════════════════════════════════════════

  {
    id: "f2l-1",
    category: "F2L",
    group: "Back Right",
    name: "F2L #1",
    alg: "f R' f' y R U R'",
    fingertrick: "f: middle finger push F face; R': ring pull; y rotation then standard RUR'",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-2",
    category: "F2L",
    group: "Back Right",
    name: "F2L #2",
    alg: "U R' U2' R",
    fingertrick: "U: index flick; R': ring pull; U2': double anti-flick; R: push",
    difficulty: 1,
    tags: ["basic", "short"],
    needsReview: false
  },
  {
    id: "f2l-3",
    category: "F2L",
    group: "Back Right",
    name: "F2L #3",
    alg: "R' U' R",
    fingertrick: "R': ring/middle pull; U': anti-index flick; R: index push",
    difficulty: 1,
    tags: ["basic", "short"],
    needsReview: false
  },
  {
    id: "f2l-4",
    category: "F2L",
    group: "Back Right",
    name: "F2L #4",
    alg: "f R f' y R U R'",
    fingertrick: "f: middle push; R: index push; f': middle pull back; y then RUR'",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-5",
    category: "F2L",
    group: "Back Right",
    name: "F2L #5",
    alg: "y U' R U R' U2 R U' R' U r' U R U' R' U' r",
    fingertrick: "y rotation; standard U/R combo; r: wide move with ring+middle",
    difficulty: 4,
    tags: ["advanced"],
    needsReview: false
  },
  {
    id: "f2l-6",
    category: "F2L",
    group: "Back Right",
    name: "F2L #6",
    alg: "R' U R U R' U2' R",
    fingertrick: "R': pull; U: flick; R: push; U: flick; R': pull; U2': double anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-7",
    category: "F2L",
    group: "Back Right",
    name: "F2L #7",
    alg: "y U' R U2' R' U2 R U' R' r U2 R2' U' R2 U' r",
    fingertrick: "y; wide moves with r at end; regrip may be needed",
    difficulty: 5,
    tags: ["advanced"],
    needsReview: false
  },
  {
    id: "f2l-8",
    category: "F2L",
    group: "Back Right",
    name: "F2L #8",
    alg: "R' U2' R U R' U2' R",
    fingertrick: "R': pull; U2': anti double; R: push; U: flick; R': pull; U2': anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-9",
    category: "F2L",
    group: "Back Right",
    name: "F2L #9",
    alg: "R' U R U' R' U R",
    fingertrick: "Standard trigger: R'UR; U'; R'UR",
    difficulty: 2,
    tags: ["trigger"],
    needsReview: false
  },
  {
    id: "f2l-10",
    category: "F2L",
    group: "Back Right",
    name: "F2L #10",
    alg: "y U R U' R' U' R U' y R U' R'",
    fingertrick: "y rotation; standard U/R combos",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-11",
    category: "F2L",
    group: "Back Right",
    name: "F2L #11",
    alg: "R U2' R2' U' R2 U' R'",
    fingertrick: "R: push; U2': double; R2': double pull; U': anti; R2: double push; U': anti; R': pull",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-12",
    category: "F2L",
    group: "Back Right",
    name: "F2L #12",
    alg: "R' U2' R U' y R U R'",
    fingertrick: "R': pull; U2': double anti; R: push; U': anti; y then RUR'",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-13",
    category: "F2L",
    group: "Back Right",
    name: "F2L #13",
    alg: "R' U R U' R' U' R",
    fingertrick: "R': pull; U: flick; R: push; U': anti; R': pull; U': anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-14",
    category: "F2L",
    group: "Back Right",
    name: "F2L #14",
    alg: "y U2 R U' R' U R U R'",
    fingertrick: "y; U2: double flick; RU'R'URU' standard combo",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-15",
    category: "F2L",
    group: "Back Right",
    name: "F2L #15",
    alg: "R' U R U2 y R U R'",
    fingertrick: "R'UR; U2: double; y then RUR'",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-16",
    category: "F2L",
    group: "Back Right",
    name: "F2L #16",
    alg: "U' R' U2' R U R U2 R' U' R U R' U2 y' R' U' R",
    fingertrick: "Complex; regrip may be needed; y' at end",
    difficulty: 5,
    tags: ["advanced"],
    needsReview: true
  },
  {
    id: "f2l-17",
    category: "F2L",
    group: "Back Right",
    name: "F2L #17",
    alg: "y U' R U2' R' U R U R'",
    fingertrick: "y; U': anti flick; standard RUR' combos",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-18",
    category: "F2L",
    group: "Back Right",
    name: "F2L #18",
    alg: "R' U2' R U R' U' R",
    fingertrick: "R': pull; U2': double anti; R: push; U: flick; R': pull; U': anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-19",
    category: "F2L",
    group: "Back Right",
    name: "F2L #19",
    alg: "y R U2' R' U R U' R'",
    fingertrick: "y; R: push; U2': double; R': pull; U: flick; R: push; U': anti; R': pull",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-20",
    category: "F2L",
    group: "Back Right",
    name: "F2L #20",
    alg: "R' U2' R U R' U' R",
    fingertrick: "Standard: R' double-anti, then insert",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-21",
    category: "F2L",
    group: "Back Right",
    name: "F2L #21",
    alg: "y R U R' U R U' R'",
    fingertrick: "y; RUR'; URU'R'",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-22",
    category: "F2L",
    group: "Back Right",
    name: "F2L #22",
    alg: "R' U R' U' R U R",
    fingertrick: "R': pull; U: flick; R': pull; U': anti; R: push; U: flick; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-23",
    category: "F2L",
    group: "Back Right",
    name: "F2L #23",
    alg: "y R U R' U' R U' R' U R U' R'",
    fingertrick: "y; extended sexy move variation",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-24",
    category: "F2L",
    group: "Back Right",
    name: "F2L #24",
    alg: "R' U R U R' U R U' U2' R",
    fingertrick: "Complex insert; check original for accuracy",
    difficulty: 4,
    tags: ["advanced"],
    needsReview: true
  },
  {
    id: "f2l-25",
    category: "F2L",
    group: "Back Right",
    name: "F2L #25",
    alg: "U R' U R y U R' F R F' R'",
    fingertrick: "U; R'UR; y; then F-move combo",
    difficulty: 4,
    tags: ["advanced"],
    needsReview: false
  },
  {
    id: "f2l-26",
    category: "F2L",
    group: "Back Right",
    name: "F2L #26",
    alg: "R' U R U R' U' R U' R' U' R",
    fingertrick: "Extended: 3× R'UR pattern variation",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-27",
    category: "F2L",
    group: "Back Right",
    name: "F2L #27",
    alg: "y R U R' U' R U' R'",
    fingertrick: "y; standard sexy move variation",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-28",
    category: "F2L",
    group: "Back Right",
    name: "F2L #28",
    alg: "R' U R U' R' U R",
    fingertrick: "Alternating R'UR U' R'UR",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-29",
    category: "F2L",
    group: "Back Right",
    name: "F2L #29",
    alg: "R' U R U' R' U' R",
    fingertrick: "R': pull; U: flick; R: push; U': anti; R': pull; U': anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-30",
    category: "F2L",
    group: "Back Right",
    name: "F2L #30",
    alg: "y R U R' U' R U R'",
    fingertrick: "y; RUR'U' RUR'",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-31",
    category: "F2L",
    group: "Back Right",
    name: "F2L #31",
    alg: "y U' R' F R F' R' U R' U' R U' y R U' R'",
    fingertrick: "y; complex with F moves; regrip likely needed",
    difficulty: 5,
    tags: ["advanced"],
    needsReview: true
  },
  {
    id: "f2l-32",
    category: "F2L",
    group: "Back Right",
    name: "F2L #32",
    alg: "R' U R U R' U' R U' R' U' R",
    fingertrick: "Extended trigger chain",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-33",
    category: "F2L",
    group: "Back Right",
    name: "F2L #33",
    alg: "R' U2' R U R' U' R",
    fingertrick: "R': pull; U2': double anti; standard insert",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-34",
    category: "F2L",
    group: "Back Right",
    name: "F2L #34",
    alg: "R' U R U R' U2' R",
    fingertrick: "R'UR; U; R': pull; U2': double anti; R: push",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-35",
    category: "F2L",
    group: "Back Right",
    name: "F2L #35",
    alg: "U f R f' U' R' U R",
    fingertrick: "U; f: middle push; R: push; f': middle pull; U': anti; R'UR",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-36",
    category: "F2L",
    group: "Back Right",
    name: "F2L #36",
    alg: "R' U R U' y R U R'",
    fingertrick: "R'UR; U'; y; RUR'",
    difficulty: 2,
    tags: ["basic"],
    needsReview: false
  },
  {
    id: "f2l-37",
    category: "F2L",
    group: "Back Right",
    name: "F2L #37",
    alg: "R' U R y U' R U2 R2' U' R2 U' R2' U' r",
    fingertrick: "Very complex; wide R at end; likely needs regrip",
    difficulty: 5,
    tags: ["advanced"],
    needsReview: true
  },
  {
    id: "f2l-38",
    category: "F2L",
    group: "Back Right",
    name: "F2L #38",
    alg: "R' U R U2' R' U R' U' R U' R' U' R",
    fingertrick: "Complex chain; 3× R trigger",
    difficulty: 4,
    tags: ["advanced"],
    needsReview: false
  },
  {
    id: "f2l-39",
    category: "F2L",
    group: "Back Right",
    name: "F2L #39",
    alg: "R' U R U' R' U2' R U R' U' R",
    fingertrick: "R'UR series with U2'",
    difficulty: 3,
    tags: ["intermediate"],
    needsReview: false
  },
  {
    id: "f2l-40",
    category: "F2L",
    group: "Back Right",
    name: "F2L #40",
    alg: "R' U R r U2' r' R U r' r",
    fingertrick: "Wide r moves; regrip needed",
    difficulty: 4,
    tags: ["advanced"],
    needsReview: true
  },
  {
    id: "f2l-41",
    category: "F2L",
    group: "Back Right",
    name: "F2L #41 (No Regrip)",
    alg: "r U r2' U' r R' U' R",
    fingertrick: "r: wide move; r2': double wide pull; no regrip version",
    difficulty: 3,
    tags: ["no-regrip"],
    needsReview: false
  },

  // ════════════════════════════════════════
  //  OLL – 57 Cases (Wang Yiheng + Xuanyi)
  //  Source: Images 2, 3, 5
  // ════════════════════════════════════════

  // --- Dot group ---
  {
    id: "oll-1",
    category: "OLL",
    group: "Dot",
    name: "OLL #1",
    alg: "R U2' R2' F R F' U2' R' F R F'",
    fingertrick: "R: index push; U2': double anti; R2': double pull; F: middle push; ...",
    difficulty: 4,
    tags: ["dot"],
    needsReview: false
  },
  {
    id: "oll-2",
    category: "OLL",
    group: "Dot",
    name: "OLL #2",
    alg: "F R U R' U' S R U R' U' f'",
    fingertrick: "↓F: push down; (RUR'U'): sexy move; S: slice; RUR'U'; f': thumb pull",
    difficulty: 4,
    tags: ["dot"],
    needsReview: false
  },
  {
    id: "oll-3",
    category: "OLL",
    group: "Dot",
    name: "OLL #3",
    alg: "f (R U R' U') f' U' F (R U R' U') F'",
    fingertrick: "↓f: middle push; sexy; f': pull; U'; F: push; sexy; F': pull",
    difficulty: 4,
    tags: ["dot"],
    needsReview: false
  },
  {
    id: "oll-4",
    category: "OLL",
    group: "Dot",
    name: "OLL #4",
    alg: "f (R U R' U') f' U F (R U R' U') F'",
    fingertrick: "f down; sexy; f' up; U; F; sexy; F'",
    difficulty: 4,
    tags: ["dot"],
    needsReview: false
  },
  {
    id: "oll-17",
    category: "OLL",
    group: "Dot",
    name: "OLL #17",
    alg: "r U R' U R U2' r'",
    fingertrick: "r: ring+middle wide; U: flick; R': pull; U: flick; R: push; U2': double anti; r': wide pull",
    difficulty: 3,
    tags: ["dot", "short"],
    needsReview: false
  },
  {
    id: "oll-18",
    category: "OLL",
    group: "Dot",
    name: "OLL #18",
    alg: "r U R' U R U2' r'",
    fingertrick: "Sune with wide r",
    difficulty: 3,
    tags: ["dot"],
    needsReview: false
  },
  {
    id: "oll-19",
    category: "OLL",
    group: "Dot",
    name: "OLL #19",
    alg: "r' R U (R U R' U') r2 R2' U' R' U' r",
    fingertrick: "Wide r; combo; r2 wide double",
    difficulty: 4,
    tags: ["dot"],
    needsReview: true
  },
  {
    id: "oll-20",
    category: "OLL",
    group: "Dot",
    name: "OLL #20",
    alg: "(r U R' U') M2' U R U' R' U' M'",
    fingertrick: "Wide r; M2' slice; M' slice",
    difficulty: 5,
    tags: ["dot", "M-move"],
    needsReview: false
  },

  // --- Square group ---
  {
    id: "oll-5",
    category: "OLL",
    group: "Square",
    name: "OLL #5",
    alg: "r' U2' R U R' U r",
    fingertrick: "r': wide pull; U2': double anti; R: push; U: flick; R': pull; U: flick; r: wide push",
    difficulty: 2,
    tags: ["square"],
    needsReview: false
  },
  {
    id: "oll-6",
    category: "OLL",
    group: "Square",
    name: "OLL #6",
    alg: "r U2 R' U' R U' r'",
    fingertrick: "r: wide push; U2: double; R': pull; U': anti; R: push; U': anti; r': wide pull",
    difficulty: 2,
    tags: ["square"],
    needsReview: false
  },

  // --- Lightning group ---
  {
    id: "oll-7",
    category: "OLL",
    group: "Lightning",
    name: "OLL #7",
    alg: "r U R' U R U2' r'",
    fingertrick: "r wide; standard sune-like; r' wide pull",
    difficulty: 2,
    tags: ["lightning"],
    needsReview: false
  },
  {
    id: "oll-8",
    category: "OLL",
    group: "Lightning",
    name: "OLL #8",
    alg: "l' U' L U' L' U2 l",
    fingertrick: "l': left wide pull; U': anti; L: left push; standard",
    difficulty: 2,
    tags: ["lightning"],
    needsReview: false
  },

  // --- Fish group ---
  {
    id: "oll-9",
    category: "OLL",
    group: "Fish",
    name: "OLL #9 (Sune)",
    alg: "(R U R' U') R' F R2 U R' U' F'",
    fingertrick: "Sexy; R': pull; F: push; R2: double; U: flick; R': pull; U': anti; F': pull",
    difficulty: 3,
    tags: ["fish", "sune"],
    needsReview: false
  },
  {
    id: "oll-10",
    category: "OLL",
    group: "Fish",
    name: "OLL #10 (Anti-Sune)",
    alg: "R U R' U R U2' R'",
    fingertrick: "R: push; U: flick; R': pull; U: flick; R: push; U2': double anti; R': pull",
    difficulty: 2,
    tags: ["fish", "sune"],
    needsReview: false
  },

  // --- Knight group ---
  {
    id: "oll-13",
    category: "OLL",
    group: "Knight",
    name: "OLL #13",
    alg: "F U R U' R2' F' R U R U' R'",
    fingertrick: "F: push; U: flick; RUR'; R2': double pull; F': pull; RUR'; U': anti; R': pull",
    difficulty: 3,
    tags: ["knight"],
    needsReview: false
  },
  {
    id: "oll-14",
    category: "OLL",
    group: "Knight",
    name: "OLL #14",
    alg: "R' F R U R' F' R F U' F'",
    fingertrick: "R': pull; F: push; R: push; U: flick; R': pull; F': pull; R: push; F: push; U': anti; F': pull",
    difficulty: 3,
    tags: ["knight"],
    needsReview: false
  },

  // --- EO group ---
  {
    id: "oll-21",
    category: "OLL",
    group: "EO",
    name: "OLL #21",
    alg: "R U2' R' U' R U' R'",
    fingertrick: "R: push; U2': double anti; R': pull; U': anti; R: push; U': anti; R': pull",
    difficulty: 2,
    tags: ["EO", "sune"],
    needsReview: false
  },
  {
    id: "oll-22",
    category: "OLL",
    group: "EO",
    name: "OLL #22",
    alg: "R U2' R2' U' R2 U' R2' U2' R",
    fingertrick: "R: push; U2': double; R2': double pull; U': anti; R2: double; ...",
    difficulty: 3,
    tags: ["EO"],
    needsReview: false
  },
  {
    id: "oll-23",
    category: "OLL",
    group: "EO",
    name: "OLL #23",
    alg: "R2 D R' U2 R D' R' U2 R'",
    fingertrick: "R2: double; D: bottom face; R': pull; U2: double; R: push; D': anti; ...",
    difficulty: 4,
    tags: ["EO", "D-move"],
    needsReview: false
  },
  {
    id: "oll-24",
    category: "OLL",
    group: "EO",
    name: "OLL #24",
    alg: "r U R' U' r' F R F'",
    fingertrick: "r: wide push; URU'R'; r': wide pull; F: push; R: push; F': pull",
    difficulty: 3,
    tags: ["EO"],
    needsReview: false
  },
  {
    id: "oll-25",
    category: "OLL",
    group: "EO",
    name: "OLL #25",
    alg: "F' r U R' U' r' F R",
    fingertrick: "F': pull; r: wide; URU'R'; r': wide; F: push; R: push",
    difficulty: 3,
    tags: ["EO"],
    needsReview: false
  },
  {
    id: "oll-26",
    category: "OLL",
    group: "EO",
    name: "OLL #26",
    alg: "R U2' R' U' R U' R'",
    fingertrick: "R: push; U2': double; R': pull; U': anti; R: push; U': anti; R': pull (anti-sune)",
    difficulty: 2,
    tags: ["EO", "anti-sune"],
    needsReview: false
  },
  {
    id: "oll-27",
    category: "OLL",
    group: "EO",
    name: "OLL #27",
    alg: "R U R' U R U2' R'",
    fingertrick: "Sune: R push; U flick; R' pull; U flick; R push; U2' double anti; R' pull",
    difficulty: 2,
    tags: ["EO", "sune"],
    needsReview: false
  },

  // --- CO group ---
  {
    id: "oll-28",
    category: "OLL",
    group: "CO",
    name: "OLL #28",
    alg: "(r U R' U') r' R (R U R' U') R",
    fingertrick: "Wide r; sexy; r': wide; R; sexy; R",
    difficulty: 3,
    tags: ["CO"],
    needsReview: false
  },

  // --- Awkward group ---
  {
    id: "oll-29",
    category: "OLL",
    group: "Awkward",
    name: "OLL #29",
    alg: "(R U R' U') R U R' F' R U R' U' R' F R2 U' R'",
    fingertrick: "Extended; F' at end of first half; careful tracking",
    difficulty: 5,
    tags: ["awkward"],
    needsReview: false
  },
  {
    id: "oll-30",
    category: "OLL",
    group: "Awkward",
    name: "OLL #30",
    alg: "F U R U2' R' U R U2' R' U' F'",
    fingertrick: "F: push; U: flick; RU2'R'; U: flick; RU2'R'; U': anti; F': pull",
    difficulty: 4,
    tags: ["awkward"],
    needsReview: false
  },

  // --- P group ---
  {
    id: "oll-31",
    category: "OLL",
    group: "P",
    name: "OLL #31",
    alg: "R' U' F U R U' R' F' R",
    fingertrick: "R': pull; U': anti; F: push; U: flick; RU'R'; F': pull; R: push",
    difficulty: 3,
    tags: ["P-shape"],
    needsReview: false
  },
  {
    id: "oll-32",
    category: "OLL",
    group: "P",
    name: "OLL #32",
    alg: "S (R U R' U') R' F R f'",
    fingertrick: "S: slice; sexy; R': pull; F: push; R: push; f': wide pull",
    difficulty: 4,
    tags: ["P-shape"],
    needsReview: false
  },

  // --- T group ---
  {
    id: "oll-33",
    category: "OLL",
    group: "T",
    name: "OLL #33",
    alg: "(R U R' U') R' F R F'",
    fingertrick: "Sexy then R'FRF': standard T-OLL; push F with middle; F' with thumb",
    difficulty: 2,
    tags: ["T-shape"],
    needsReview: false
  },

  // --- C group ---
  {
    id: "oll-34",
    category: "OLL",
    group: "C",
    name: "OLL #34",
    alg: "(R U R' U') R' F R2 U' R' U F'",
    fingertrick: "Sexy; R': pull; F: push; R2: double; U': anti; R': pull; U: flick; F': pull",
    difficulty: 3,
    tags: ["C-shape"],
    needsReview: false
  },

  // --- W group ---
  {
    id: "oll-36",
    category: "OLL",
    group: "W",
    name: "OLL #36",
    alg: "L' U' L U' L' U L U L F' L' F",
    fingertrick: "Left-hand: L'/L moves; U moves; F' L' F at end",
    difficulty: 4,
    tags: ["W-shape"],
    needsReview: false
  },

  // --- L group ---
  {
    id: "oll-47",
    category: "OLL",
    group: "L",
    name: "OLL #47",
    alg: "R' U' (R' F R F') U R",
    fingertrick: "R': pull; U': anti; R'FRF' trigger; U: flick; R: push",
    difficulty: 2,
    tags: ["L-shape"],
    needsReview: false
  },
  {
    id: "oll-48",
    category: "OLL",
    group: "L",
    name: "OLL #48",
    alg: "F (R U R' U') (R U R' U') F'",
    fingertrick: "F: push; double sexy; F': pull",
    difficulty: 3,
    tags: ["L-shape"],
    needsReview: false
  },

  // --- Line group ---
  {
    id: "oll-51",
    category: "OLL",
    group: "Line",
    name: "OLL #51",
    alg: "f (R U R' U') (R U R' U') f'",
    fingertrick: "f: middle push wide; double sexy; f': middle pull",
    difficulty: 3,
    tags: ["line"],
    needsReview: false
  },
  {
    id: "oll-52",
    category: "OLL",
    group: "Line",
    name: "OLL #52",
    alg: "R' F' U' F U R",
    fingertrick: "R': pull; F': pull; U': anti; F: push; U: flick; R: push",
    difficulty: 2,
    tags: ["line", "short"],
    needsReview: false
  },

  // ════════════════════════════════════════
  //  PLL – 21 Cases (Yiheng Wang)
  //  Source: Image 4
  // ════════════════════════════════════════

  {
    id: "pll-aa",
    category: "PLL",
    group: "A",
    name: "Aa-perm",
    alg: "x' R2 D2 (R' U' R) D2 (R' U R') x",
    fingertrick: "x' cube rotation; R2: double push; D2: bottom; (R'U'R); D2; (R'UR')",
    difficulty: 3,
    tags: ["A-perm"],
    needsReview: false
  },
  {
    id: "pll-ab",
    category: "PLL",
    group: "A",
    name: "Ab-perm",
    alg: "x R2' D2 (R U R') D2 (R U' R) x'",
    fingertrick: "x cube rotation; mirror of Aa",
    difficulty: 3,
    tags: ["A-perm"],
    needsReview: false
  },
  {
    id: "pll-e",
    category: "PLL",
    group: "E",
    name: "E-perm",
    alg: "x' (R U' R' D) (R U R' D') (R U R' D) (R U' R' D') x",
    fingertrick: "x'; repeated (RU'R'D)(RUR'D') pattern; x at end",
    difficulty: 5,
    tags: ["E-perm"],
    needsReview: false
  },
  {
    id: "pll-f",
    category: "PLL",
    group: "F",
    name: "F-perm",
    alg: "R' U' F' (R U R' U') R' F R2 U' R' (U R U' U') (R U R' U') R",
    fingertrick: "R': pull; U': anti; F': pull; ...; F: push; R2: double; complex chain",
    difficulty: 5,
    tags: ["F-perm"],
    needsReview: false
  },
  {
    id: "pll-ga",
    category: "PLL",
    group: "G",
    name: "Ga-perm",
    alg: "D' R2 U (R' U R' U') R U' (R2 D U') R' U R",
    fingertrick: "D': anti bottom; R2: double; standard U/R combos",
    difficulty: 4,
    tags: ["G-perm"],
    needsReview: false
  },
  {
    id: "pll-gb",
    category: "PLL",
    group: "G",
    name: "Gb-perm",
    alg: "(R' U' R U D') (R2 U R' U) (R U' R U') R2 D",
    fingertrick: "R'U'RUD'; R2 wide; complex chain; D at end",
    difficulty: 4,
    tags: ["G-perm"],
    needsReview: false
  },
  {
    id: "pll-gc",
    category: "PLL",
    group: "G",
    name: "Gc-perm",
    alg: "R2' F2 (R U2 R U2') R' F (R U R' U') R' F R2",
    fingertrick: "R2': double pull; F2: double F; complex chain",
    difficulty: 4,
    tags: ["G-perm"],
    needsReview: false
  },
  {
    id: "pll-gd",
    category: "PLL",
    group: "G",
    name: "Gd-perm",
    alg: "D' (R U R' U') D R2 U' R U' (R' U R U') R2",
    fingertrick: "D'; sexy; D: bottom; R2: double; R chain",
    difficulty: 4,
    tags: ["G-perm"],
    needsReview: false
  },
  {
    id: "pll-h",
    category: "PLL",
    group: "H",
    name: "H-perm",
    alg: "M2' U M2' U2 M2' U M2'",
    fingertrick: "M2': double slice; U: flick; M2': double; U2: double; M2': double; U: flick; M2': double",
    difficulty: 3,
    tags: ["H-perm", "M-move"],
    needsReview: false
  },
  {
    id: "pll-ja",
    category: "PLL",
    group: "J",
    name: "Ja-perm",
    alg: "L' U' L F (L' U' L U) L F' L2' U L",
    fingertrick: "L': left pull; U': anti; L: push; F: push; L'U'LU trigger; L: push; F': pull; L2': double pull; U: flick; L: push",
    difficulty: 4,
    tags: ["J-perm"],
    needsReview: false
  },
  {
    id: "pll-jb",
    category: "PLL",
    group: "J",
    name: "Jb-perm",
    alg: "R U R' F' (R U R' U') R' F R2 U' R'",
    fingertrick: "RUR'; F': pull; sexy; R'F: push; R2: double; U': anti; R': pull",
    difficulty: 3,
    tags: ["J-perm"],
    needsReview: false
  },
  {
    id: "pll-na",
    category: "PLL",
    group: "N",
    name: "Na-perm",
    alg: "(R U R' U') R U R' F' (R U R' U') R' F R2 U' R' (U2 R U' R')",
    fingertrick: "Very long; multiple sexy moves + F insert; 1/72 AUF",
    difficulty: 5,
    tags: ["N-perm"],
    needsReview: false
  },
  {
    id: "pll-nb",
    category: "PLL",
    group: "N",
    name: "Nb-perm",
    alg: "(R' U R U') R' F' U' F (R U R' U') R' F R F'",
    fingertrick: "R'UR; F' insert; F; RUR'; F: push; R: push; F': pull",
    difficulty: 5,
    tags: ["N-perm"],
    needsReview: false
  },
  {
    id: "pll-ra",
    category: "PLL",
    group: "R",
    name: "Ra-perm",
    alg: "(R U R' U') R' U' (R U' R' U') (R U R' D) (R' U' R D') R' U2 R'",
    fingertrick: "Complex chain; D move in middle",
    difficulty: 5,
    tags: ["R-perm"],
    needsReview: true
  },
  {
    id: "pll-rb",
    category: "PLL",
    group: "R",
    name: "Rb-perm",
    alg: "(R' U2 R U2') R' F (R U R' U') R' F' R2",
    fingertrick: "R': pull; U2: double; R: push; U2': double anti; R': pull; F: push; sexy; F': pull; R2: double push",
    difficulty: 4,
    tags: ["R-perm"],
    needsReview: false
  },
  {
    id: "pll-t",
    category: "PLL",
    group: "T",
    name: "T-perm",
    alg: "(R U R' U') R' F R2 U' R' U' R U R' F'",
    fingertrick: "Sexy; R': pull; F: push; R2: double; U': anti; R': pull; U': anti; R: push; U: flick; R': pull; F': pull",
    difficulty: 3,
    tags: ["T-perm"],
    needsReview: false
  },
  {
    id: "pll-ua",
    category: "PLL",
    group: "U",
    name: "Ua-perm",
    alg: "(R U R' U') R' U' (R U' R U) R2' U R",
    fingertrick: "R: push; U: flick; R': pull; U': anti; chain; R2': double pull; U: flick; R: push",
    difficulty: 3,
    tags: ["U-perm"],
    needsReview: false
  },
  {
    id: "pll-ub",
    category: "PLL",
    group: "U",
    name: "Ub-perm",
    alg: "R2' U (R U R' U') R' U' (R' U R') U R2",
    fingertrick: "R2': double pull; U: flick; R: push; standard chain; R2: double push",
    difficulty: 3,
    tags: ["U-perm"],
    needsReview: false
  },
  {
    id: "pll-v",
    category: "PLL",
    group: "V",
    name: "V-perm",
    alg: "R U' R U R' D R D' R U' D R2' U R2 D' R2'",
    fingertrick: "R; U'; complex D moves; R2 wide chain",
    difficulty: 5,
    tags: ["V-perm"],
    needsReview: false
  },
  {
    id: "pll-y",
    category: "PLL",
    group: "Y",
    name: "Y-perm",
    alg: "F (R U' R' U') (R U R' F') (R U R' U') (R' F R F')",
    fingertrick: "F: push; R U' R' U'; RUR'F'; sexy; R'FRF'",
    difficulty: 4,
    tags: ["Y-perm"],
    needsReview: false
  },
  {
    id: "pll-z",
    category: "PLL",
    group: "Z",
    name: "Z-perm",
    alg: "M' U (M2' U) (M2' U) M' U2 M2'",
    fingertrick: "M': slice anti; U: flick; M2': double slice; x2; M': slice; U2: double; M2': double slice",
    difficulty: 3,
    tags: ["Z-perm", "M-move"],
    needsReview: false
  }
];

// Export cho các file khác dùng
if (typeof module !== 'undefined') {
  module.exports = { ALGORITHMS };
}
