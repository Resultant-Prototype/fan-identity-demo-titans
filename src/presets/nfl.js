// ═══════════════════════════════════════════════
// NFL SPORT PRESET — Tennessee Titans
// ═══════════════════════════════════════════════

const SCHEDULE_PRESET = {
  sport:        'nfl',
  homeGames:    8,
  activeMonths: [8, 9, 10, 11, 12, 0],  // Sep–Jan (0-indexed)

  // Attendance ceiling by game tier — Nissan Stadium cap 69,143
  TIER_ATTENDANCE: { featured: 68800, select: 66000, standard: 62000 },

  // FnB per-cap base by tier (Levy at Nissan; NFL avg ~$65)
  FNB_TIER_BASE_PERCAP: { featured: 72.00, select: 63.00, standard: 55.00 },

  // Seasonality index per month (0=Jan…11=Dec); zeros = off-season
  SEASONALITY: [
    0.90,  // Jan  (0)  — season finale
    0,     // Feb  (1)  — off
    0,     // Mar  (2)  — off
    0,     // Apr  (3)  — off
    0,     // May  (4)  — off
    0,     // Jun  (5)  — off
    0,     // Jul  (6)  — off
    0,     // Aug  (7)  — preseason (not counted in homeGames)
    1.00,  // Sep  (8)  — home opener excitement
    0.96,  // Oct  (9)  — strong
    0.93,  // Nov (10)  — playoff race building
    0.88,  // Dec (11)  — Tennessee winter, mild dip
  ],

  // Arrival shift deltas by month [90+min, 60–90, 30–60, 0–30]
  ARR_SEASONAL: [
    [ 0.04, 0.03,-0.03,-0.04],  // Jan
    [ 0.00, 0.00, 0.00, 0.00],  // Feb  — off
    [ 0.00, 0.00, 0.00, 0.00],  // Mar  — off
    [ 0.00, 0.00, 0.00, 0.00],  // Apr  — off
    [ 0.00, 0.00, 0.00, 0.00],  // May  — off
    [ 0.00, 0.00, 0.00, 0.00],  // Jun  — off
    [ 0.00, 0.00, 0.00, 0.00],  // Jul  — off
    [ 0.00, 0.00, 0.00, 0.00],  // Aug  — preseason
    [ 0.09, 0.05,-0.06,-0.07],  // Sep  — home opener, peak early arrivals
    [ 0.05, 0.03,-0.03,-0.04],  // Oct  — tailgate season peak
    [ 0.03, 0.02,-0.02,-0.02],  // Nov  — baseline
    [-0.01, 0.01, 0.00, 0.01],  // Dec  — mild weather, minimal dip
  ],

  // Monthly STM no-show rate base
  STM_NS_MONTHLY: [
    0.030,  // Jan
    0, 0, 0, 0, 0, 0, 0,  // off-season
    0.022,  // Sep (8) — home opener
    0.028,  // Oct (9)
    0.032,  // Nov (10)
    0.045,  // Dec (11)
  ],

  seriesShape: '{ start, opp, lg, rival, n, tier, promo, promoLabel }',

  dayTypeClassifier(dateStr, seriesTier, gameIndex, openingDate) {
    const d = new Date(dateStr + 'T12:00:00');
    const dow = d.getDay();
    if (dow === 1 || dow === 4) return 'weeknight';
    return 'weekend_friday';
  },
};

if (typeof module !== 'undefined') module.exports = SCHEDULE_PRESET;
