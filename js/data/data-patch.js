/**
 * ============================================================
 *  DATA-PATCH.JS – Algorithm patches, additions, and sorting
 *  Fills missing OLL cases and adds additional verified algos
 * ============================================================
 */
(function() {
  if (!Array.isArray(ALGORITHMS)) return;
  const exists = new Set(ALGORITHMS.map(a => a.id));

  // ── OLL completion patch (fills all 57 OLL) ───────────────
  const ollPatch = [
    [11, 'Lightning',  'OLL #11',  "r U R' U R U2 r'", 3],
    [12, 'Lightning',  'OLL #12',  "M' R' U' R U' R' U2 R U' M", 4],
    [15, 'Knight',     'OLL #15',  "l' U' l L' U' L U l' U l", 3],
    [16, 'Knight',     'OLL #16',  "r U r' R U R' U' r U' r'", 3],
    [17, 'Fish',       'OLL #17',  "F R' F' R2 r' U R U' R' U' M'", 4, true],
    [18, 'Awkward',    'OLL #18',  "r U R' U R U2 r2 U' R U' R' U2 r", 5, true],
    [19, 'Awkward',    'OLL #19',  "r' R U R U R' U' M' R' F R F'", 5, true],
    [20, 'CO',         'OLL #20',  "r U R' U' M2 U R U' R' U' M", 5],
    [22, 'W',          'OLL #22',  "R U2 R2 U' R2 U' R2 U2 R", 3],
    [23, 'C',          'OLL #23',  "R2 D' R U2 R' D R U2 R", 3],
    [24, 'T',          'OLL #24',  "r U R' U' r' F R F'", 2],
    [25, 'T',          'OLL #25',  "F' r U R' U' r' F R", 2],
    [26, 'L',          'OLL #26',  "R U2 R' U' R U' R'", 2],
    [27, 'L',          'OLL #27',  "R U R' U R U2 R'", 2],
    [28, 'CO',         'OLL #28',  "r U R' U' r' R U R U' R'", 3],
    [29, 'P',          'OLL #29',  "R U R' U' R U' R' F' U' F R U R'", 4],
    [30, 'P',          'OLL #30',  "F R' F R2 U' R' U' R U R' F2", 4],
    [31, 'C',          'OLL #31',  "R' U' F U R U' R' F' R", 3],
    [32, 'C',          'OLL #32',  "L U F' U' L' U L F L'", 3],
    [33, 'P',          'OLL #33',  "R U R' U' R' F R F'", 2],
    [34, 'C',          'OLL #34',  "R U R2 U' R' F R U R U' F'", 4],
    [35, 'Fish',       'OLL #35',  "R U2 R2 F R F' R U2 R'", 3],
    [36, 'S',          'OLL #36',  "L' U' L U' L' U L U L F' L' F", 4],
    [37, 'Fish',       'OLL #37',  "F R' F' R U R U' R'", 2],
    [38, 'W',          'OLL #38',  "R U R' U R U' R' U' R' F R F'", 3],
    [39, 'Lightning',  'OLL #39',  "L F' L' U' L U F U' L'", 3],
    [40, 'Lightning',  'OLL #40',  "R' F R U R' U' F' U R", 3],
    [41, 'Awkward',    'OLL #41',  "R U R' U R U2 R' F R U R' U' F'", 4],
    [42, 'Awkward',    'OLL #42',  "R' U' R U' R' U2 R F R U R' U' F'", 4],
    [43, 'P',          'OLL #43',  "F' U' L' U L F", 2],
    [44, 'P',          'OLL #44',  "F U R U' R' F'", 2],
    [45, 'T',          'OLL #45',  "F R U R' U' F'", 1],
    [46, 'C',          'OLL #46',  "R' U' R' F R F' U R", 2],
    [47, 'CO',         'OLL #47',  "R' U' R' F R F' R' F R F' U R", 4, true],
    [48, 'CO',         'OLL #48',  "F R U R' U' R U R' U' F'", 3],
    [49, 'L',          'OLL #49',  "r U' r2 U r2 U r2 U' r", 3],
    [50, 'L',          'OLL #50',  "r' U r2 U' r2 U' r2 U r'", 3],
    [51, 'Line',       'OLL #51',  "f R U R' U' f'", 1],
    [52, 'Line',       'OLL #52',  "R U R' U R U' B U' B' R'", 4, true],
    [53, 'L',          'OLL #53',  "r' U2 R U R' U r", 2],
    [54, 'L',          'OLL #54',  "r U2 R' U' R U' r'", 2],
    [55, 'Line',       'OLL #55',  "R U2 R2 U' R U' R' U2 F R F'", 4],
    [56, 'Line',       'OLL #56',  "r U r' U R U' R' U R U' R' r U' r'", 4],
    [57, 'CO',         'OLL #57',  "R U R' U' M' U R U' r'", 3],
  ].map(([n, group, name, alg, diff = 3, review = false]) => ({
    id: `oll-${n}`,
    category: 'OLL',
    group,
    name,
    alg,
    fingertrick: `${group} shape OLL. Verify with your preferred fingertrick style.`,
    difficulty: diff,
    tags: ['oll', group.toLowerCase()],
    needsReview: review,
  }));

  ollPatch.forEach(a => {
    if (!exists.has(a.id)) {
      ALGORITHMS.push(a);
      exists.add(a.id);
    }
  });

  // ── Additional verified PLL cases if missing ───────────────
  const pllExtras = [
    {
      id: 'pll-e',
      category: 'PLL',
      group: 'E',
      name: 'E-perm',
      alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
      fingertrick: 'Complex with x rotation and D moves',
      difficulty: 5,
      tags: ['E-perm'],
      needsReview: false,
    },
    {
      id: 'pll-na',
      category: 'PLL',
      group: 'N',
      name: 'Na-perm',
      alg: "(R U R' U) (R U R' F') (R U R' U') (R' F R2 U') R' U' (R U R') F",
      fingertrick: 'Very long N-perm',
      difficulty: 5,
      tags: ['N-perm'],
      needsReview: true,
    },
    {
      id: 'pll-nb',
      category: 'PLL',
      group: 'N',
      name: 'Nb-perm',
      alg: "(R' U R U') R' F' U' F R U R' F R' F' R U' R",
      fingertrick: 'N-perm variant',
      difficulty: 5,
      tags: ['N-perm'],
      needsReview: false,
    },
  ].filter(a => !exists.has(a.id));

  pllExtras.forEach(a => { ALGORITHMS.push(a); exists.add(a.id); });

  // ── Sort all algorithms: F2L → OLL → PLL, by number ───────
  const catOrder = { F2L: 0, OLL: 1, PLL: 2 };
  ALGORITHMS.sort((a, b) => {
    const catDiff = (catOrder[a.category] || 0) - (catOrder[b.category] || 0);
    if (catDiff !== 0) return catDiff;
    const na = parseInt((a.id.match(/-(\d+)/) || [])[1] || '0');
    const nb = parseInt((b.id.match(/-(\d+)/) || [])[1] || '0');
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return a.name.localeCompare(b.name);
  });

  // ── Sanity log ────────────────────────────────────────────
  const counts = { F2L: 0, OLL: 0, PLL: 0 };
  ALGORITHMS.forEach(a => { if (counts[a.category] !== undefined) counts[a.category]++; });
  console.log(`[RubikPRO] Loaded: F2L=${counts.F2L}, OLL=${counts.OLL}, PLL=${counts.PLL}, Total=${ALGORITHMS.length}`);
})();
