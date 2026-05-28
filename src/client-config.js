// Tennessee Titans — Fan Identity Resolution Demo
// Built for Andrew McIntyre, SVP Technology & Innovation
// Meeting: Jun 1–2, 2026 (via Chad Smith / Liberty Advisor Group)
// Story: Titans already generate the data; P3RL makes it usable without replacing any vendor.

// ── TEAM IDENTITY ──────────────────────────────
const TEAM = {
  sport:           'nfl',
  orgName:         'Tennessee Titans',
  shortName:       'Titans',
  logoFile:        'Wordmark_1CR_White_750px.png',  // Resultant wordmark — intentional, no Titans IP needed
  stmLabel:        'Titans Season Ticket Member',
  ticketingVendor: 'Ticketmaster',
  scanVendor:      'Ticketmaster',
  fnbVendor:       'Levy Restaurants',
  // Scale from 3,000-fan sample to full-season unique-attendee universe (~69,143)
  // Derivation: 3,000 × 23 = 69,000 ≈ Nissan Stadium capacity
  fanIdentityScale: 23,
};

// ── BRAND ──────────────────────────────────────
const BRAND = {
  navy:        '#0C2340',
  navyMid:     '#1a3a5c',
  navySoft:    '#2e5f8a',
  navyPale:    '#6a9fc4',
  navyGhost:   '#d4e4f0',
  accent:      '#4B92DB',
  accentLight: '#e8f2fb',
  accentSoft:  'rgba(75,146,219,0.55)',
  accentRed:   '#C60E29',
  navyRgb:     '12,35,64',
};

// ── VENUE ──────────────────────────────────────
const VENUE = {
  name:     'Nissan Stadium',
  capacity: 69143,
  sections: ['Lower Bowl', 'Club Level', 'Upper Bowl', 'Suites'],
  // Approximate seat distribution: Lower 58%, Club 28%, Upper 10%, Suites 4%
  sectionWeights: [580, 280, 100, 40],
  gates:    ['Gate 1', 'Gate 4', 'Gate 6', 'Gate 9'],
  gateBySectionWeights: {
    'Lower Bowl': [3, 2, 2, 3],
    'Club Level': [2, 3, 3, 2],
    'Upper Bowl': [3, 3, 2, 2],
    'Suites':     [1, 2, 2, 1],
  },
};

// ── UPCOMING PACING ────────────────────────────
// daysUntil is computed at render time from today's date — always current, never stale.
function daysFrom(dateStr) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const game = new Date(dateStr + 'T00:00:00');
  return Math.max(0, Math.round((game - now) / 86400000));
}

const UPCOMING_PACING = [
  {"opponent": "New York Jets",         "date": "2026-09-13", "daysUntil": daysFrom("2026-09-13"), "pctSold": 82},
  {"opponent": "Philadelphia Eagles",   "date": "2026-09-20", "daysUntil": daysFrom("2026-09-20"), "pctSold": 79},
  {"opponent": "Houston Texans",        "date": "2026-10-11", "daysUntil": daysFrom("2026-10-11"), "pctSold": 75},
  {"opponent": "Cleveland Browns",      "date": "2026-10-25", "daysUntil": daysFrom("2026-10-25"), "pctSold": 68},
  // VERIFY: Pittsburgh date 2026-11-08 is a placeholder — check fbschedules.com by May 30
  {"opponent": "Pittsburgh Steelers",   "date": "2026-11-08", "daysUntil": daysFrom("2026-11-08"), "pctSold": 71},
  {"opponent": "Jacksonville Jaguars",  "date": "2026-11-15", "daysUntil": daysFrom("2026-11-15"), "pctSold": 65},
  {"opponent": "Washington Commanders", "date": "2026-12-06", "daysUntil": daysFrom("2026-12-06"), "pctSold": 63},
  {"opponent": "Indianapolis Colts",    "date": "2026-12-20", "daysUntil": daysFrom("2026-12-20"), "pctSold": 70},
];

// ── SCHEDULE ───────────────────────────────────
// 8 confirmed home regular season opponents (2026 NFL schedule announced May 2026)
// VERIFY: Pittsburgh date 2026-11-08 is a placeholder — update date string if confirmed different
const SERIES_SCHEDULE = [
  {"start": "2026-09-13", "opp": "New York Jets",         "lg": "AFC East",  "rival": false, "n": 1, "tier": "featured", "promo": "theme_night", "promoLabel": "Home Opener"},
  {"start": "2026-09-20", "opp": "Philadelphia Eagles",   "lg": "NFC East",  "rival": false, "n": 1, "tier": "featured", "promo": null,           "promoLabel": null},
  {"start": "2026-10-11", "opp": "Houston Texans",        "lg": "AFC South", "rival": true,  "n": 1, "tier": "featured", "promo": null,           "promoLabel": null},
  {"start": "2026-10-25", "opp": "Cleveland Browns",      "lg": "AFC North", "rival": false, "n": 1, "tier": "select",   "promo": "giveaway",     "promoLabel": "Bobblehead Night"},
  // VERIFY: Pittsburgh date is placeholder — update "start" if confirmed different
  {"start": "2026-11-08", "opp": "Pittsburgh Steelers",   "lg": "AFC North", "rival": false, "n": 1, "tier": "select",   "promo": null,           "promoLabel": null},
  {"start": "2026-11-15", "opp": "Jacksonville Jaguars",  "lg": "AFC South", "rival": true,  "n": 1, "tier": "select",   "promo": null,           "promoLabel": null},
  {"start": "2026-12-06", "opp": "Washington Commanders", "lg": "NFC East",  "rival": false, "n": 1, "tier": "featured", "promo": "theme_night",  "promoLabel": "Salute to Service"},
  {"start": "2026-12-20", "opp": "Indianapolis Colts",    "lg": "AFC South", "rival": true,  "n": 1, "tier": "featured", "promo": null,           "promoLabel": null},
];

// ── FAN GEOGRAPHY ──────────────────────────────
const HOME_STATES   = ["TN","KY","AL","GA","MS","TX","IN","OH","FL","NC"];
const STATE_WEIGHTS = [600, 80, 50, 40, 30, 25, 20, 15, 15, 10];

if (typeof module !== 'undefined') {
  module.exports = { TEAM, BRAND, VENUE, UPCOMING_PACING, SERIES_SCHEDULE, HOME_STATES, STATE_WEIGHTS };
}
