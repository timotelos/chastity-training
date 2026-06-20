/* =========================================================================
   Goddess Evelyn's 30-Day Chastity Training — Program Data
   All activities are consensual roleplay between adults (18+).
   ========================================================================= */

const MISTRESS = "Goddess Evelyn";

/* Hours a sub must wait between days (the cage stays on until the timer ends). */
const DAY_INTERVAL_HOURS = 12;

/* Hidden developer code — unlocks the skip/reset tools (bottom-right lock). */
const DEV_CODE = "dev5616";

const PHASES = [
  { id: 1, name: "Warm-Up",            days: [1, 5],   blurb: "Easing in. Short lockups, first chores, learning to ask permission." },
  { id: 2, name: "Building Intensity", days: [6, 14],  blurb: "Longer lockups, anal training begins, your first overnight in the cage." },
  { id: 3, name: "Escalation",         days: [15, 21], blurb: "Extended denial, feminization begins, discipline for slip-ups." },
  { id: 4, name: "Advanced Submission",days: [22, 30], blurb: "Deep submission, ruined orgasms, grooming, and the final protocol." },
];

/* The ONLY thing a sub truly needs is a cage. Everything else is bonus. */
const REQUIRED_ITEM = {
  item: "A cock cage",
  note: "This is the one and only thing you need to begin. Properly fitted — comfort first, never anything that pinches or cuts circulation.",
};

const TOY_NOTE =
  "The cage is the ONLY thing you need. Every other toy is a bonus — and the more toys you have, " +
  "the more games I can play with you and the more fun your training becomes. " +
  "Never feel you must buy a single thing: improvise, use what you own, or simply skip any step that needs gear you don't have. " +
  "Owning more just means more ways to serve — it is never a requirement.";

/* Shown on every day card, by the tasks. */
const DAY_TOY_REMINDER =
  "Only have the cage? You can still do today — skip any step that needs a toy you don't own and focus on the cage, " +
  "chores, edging and devotion. More toys = more of my games, never a requirement.";

/* Optional extras. Have them? Great — more fun. Don't? Skip those steps freely. */
const OPTIONAL_TOYS = [
  { item: "Water-based lubricant", note: "Worth having if you'll do any anal play." },
  { item: "Timer / phone", note: "Handy for logging lockups and edging — most subs already have one." },
  { item: "Butt plug(s)", note: "Any size you're comfortable with. One is plenty; a small/medium/large set is bonus." },
  { item: "Dildos (e.g. 6\" / 8\" / 10\")", note: "For the anal-training days. Use whatever sizes you have, or skip." },
  { item: "Wand vibrator / vibrating plug", note: "Makes the teasing & ruined-orgasm days more intense." },
  { item: "Self-timing key box", note: "Lets you keyhold yourself if you have no partner." },
  { item: "Feminization kit", note: "Thong, bra, stockings, nail polish, a dress — for the later phases, if it's your thing." },
];

const SAFETY = [
  "Everything here is consensual adult roleplay. You are always in control of your own body.",
  "Never leave a cage on if there is pain, numbness, discoloration, or swelling — remove it immediately.",
  "Hydrate, keep everything clean, and use plenty of lube for all anal work.",
  "Go only as far as feels good. Sizing up is optional, never mandatory. There is no shame in staying small.",
  "A safeword/safe-exit always overrides any task. Your health beats any rule on this page.",
  "If you have circulation, skin, or mental-health concerns, pause and check in with a doctor or a real partner.",
];

/* Each day: phase, title, focus, and an ordered checklist of tasks. */
const DAYS = [
  /* ---------- PHASE 1 — WARM-UP ---------- */
  {
    n: 1, phase: 1, title: "First Lockup",
    focus: "Welcome to service. Today is about getting comfortable in the cage.",
    tasks: [
      "Greet the day: \"Good morning, Goddess Evelyn. Thank you for owning me.\"",
      "Fit and lock the cage for a 2-hour session.",
      "While caged, complete a round of household chores (dishes or floors).",
      "Note how the cage feels in your journal below.",
      "Unlock, clean the cage, and thank me before bed.",
    ],
  },
  {
    n: 2, phase: 1, title: "Settling In",
    focus: "Repeat and reinforce. The cage should start to feel routine.",
    tasks: [
      "Morning devotion to me.",
      "2-hour cage session.",
      "Chores while caged — pick a different room than yesterday.",
      "Say \"Thank you, Goddess Evelyn\" before and after the session.",
    ],
  },
  {
    n: 3, phase: 1, title: "Gratitude & Focus",
    focus: "Begin the mental side of training.",
    tasks: [
      "Write 5 things you are grateful to me for (use the journal).",
      "2-hour cage session.",
      "Watch approved content while caged (10–15 min) without touching.",
      "New rule from today on: you sit down to urinate, every time.",
      "Close the day with thanks.",
    ],
  },
  {
    n: 4, phase: 1, title: "Edging Begins",
    focus: "Learning control. Bringing yourself close, then stopping.",
    tasks: [
      "Cage time expands to 3 hours today.",
      "Uncaged edging practice: 30 minutes, edge but DO NOT finish.",
      "Complete chores between or after edging.",
      "Re-cage after edging and thank me.",
      "Journal: how hard was it to stop?",
    ],
  },
  {
    n: 5, phase: 1, title: "First Release",
    focus: "Your reward for finishing Phase 1 — earned, not given.",
    tasks: [
      "Ask permission in your journal: \"May I cum, Goddess Evelyn?\"",
      "Edge for a full 1 hour before you are allowed to finish.",
      "You may have one orgasm today.",
      "Clean up, re-cage, and write a thank-you to me.",
      "Reflect on Phase 1 — you've completed the warm-up.",
    ],
  },

  /* ---------- PHASE 2 — BUILDING INTENSITY ---------- */
  {
    n: 6, phase: 2, title: "The Long Lock",
    focus: "Real denial starts now.",
    tasks: [
      "8-hour lockup — wear the cage through your workday or errands.",
      "Random challenge: every time you think of me, kneel for 10 seconds.",
      "No orgasm today, or any day until told otherwise.",
      "Thank me at lock and unlock.",
    ],
  },
  {
    n: 7, phase: 2, title: "Plug Introduction",
    focus: "Anal training begins — gently.",
    tasks: [
      "8-hour lockup.",
      "Introduce the SMALL butt plug. Plenty of lube, go slow, 10–15 min.",
      "Stop instantly if there's pain — this is about comfort, not endurance.",
      "Random kneel-and-thank challenge continues.",
      "Journal how the plug felt.",
    ],
  },
  {
    n: 8, phase: 2, title: "Dildo Training — 6\"",
    focus: "Building on the plug work.",
    tasks: [
      "Caged dildo session: 6\" dildo, 20 minutes, lots of lube.",
      "Stay caged the rest of the evening (aim 4+ hours).",
      "Approved viewing while caged, hands off.",
      "Thank me.",
    ],
  },
  {
    n: 9, phase: 2, title: "Caged in Public",
    focus: "Carrying your service into the world.",
    tasks: [
      "Wear the cage discreetly for a full outing (shopping, walk, errands).",
      "Nobody needs to know — this is between you and me.",
      "Stay composed and obedient in public.",
      "Journal the secret thrill of it.",
    ],
  },
  {
    n: 10, phase: 2, title: "Medium Plug",
    focus: "Progressive sizing — only if ready.",
    tasks: [
      "Step up to the MEDIUM plug if the small was comfortable (otherwise repeat small).",
      "6–8 hour lockup.",
      "Chores while plugged and caged.",
      "Thank me.",
    ],
  },
  {
    n: 11, phase: 2, title: "Endurance",
    focus: "Holding longer.",
    tasks: [
      "10-hour lockup.",
      "30 min edging mid-day, then re-cage. No finishing.",
      "Medium plug session, 15–20 min.",
      "Journal entry.",
    ],
  },
  {
    n: 12, phase: 2, title: "Discipline",
    focus: "Devotion through routine.",
    tasks: [
      "Full-day lockup.",
      "Write \"I belong to Goddess Evelyn\" 20 times in the journal.",
      "Approved viewing, caged, hands off.",
      "Thank me at day's end.",
    ],
  },
  {
    n: 13, phase: 2, title: "Large Plug",
    focus: "The top of your plug progression — if your body says yes.",
    tasks: [
      "Try the LARGE plug only if medium was easy. Never force it.",
      "Full-day lockup.",
      "Chores while serving.",
      "Journal how far you've come since Day 7.",
    ],
  },
  {
    n: 14, phase: 2, title: "First Overnight",
    focus: "The cage stays on while you sleep.",
    tasks: [
      "Wear the cage to bed for the first time — sleep fully locked.",
      "If it disturbs sleep or hurts, remove it; spend tomorrow locked instead.",
      "Devotion before sleep: \"Thank you for keeping me locked, Goddess Evelyn.\"",
      "Journal in the morning: how was the night?",
    ],
  },

  /* ---------- PHASE 3 — ESCALATION ---------- */
  {
    n: 15, phase: 3, title: "Extended Lockup",
    focus: "Long denial becomes the norm.",
    tasks: [
      "Lockup 4–10 hours, your longest daytime stretch yet.",
      "Sleep in the cage tonight.",
      "30 min edging, re-cage, no release.",
      "Thank me.",
    ],
  },
  {
    n: 16, phase: 3, title: "Deeper Denial",
    focus: "No end in sight — and that's the point.",
    tasks: [
      "All-day lockup + overnight.",
      "Large plug or 6\" dildo session, 20 min.",
      "Journal: describe your craving for release to me.",
    ],
  },
  {
    n: 17, phase: 3, title: "Feminization Begins",
    focus: "A new layer of submission.",
    tasks: [
      "From today, wear a thong under your clothes (mandatory through Day 30).",
      "Overnight caging.",
      "Try the 8\" dildo, 15–20 min, only if 6\" was comfortable.",
      "Thank me for remaking you.",
    ],
  },
  {
    n: 18, phase: 3, title: "Soft & Locked",
    focus: "Settling into the new identity.",
    tasks: [
      "Thong all day; add a second feminine item if you have one (stockings, painted nails).",
      "Overnight cage.",
      "8\" dildo practice, 20 min.",
      "Journal how the feminization feels.",
    ],
  },
  {
    n: 19, phase: 3, title: "Continuous Lockup",
    focus: "Near-constant containment.",
    tasks: [
      "Stay caged essentially all day and night (unlock only to clean).",
      "Edge for 30 min through the cage as best you can, no release.",
      "Thong required.",
      "Thank me.",
    ],
  },
  {
    n: 20, phase: 3, title: "Discipline & Clamps",
    focus: "Learning consequence.",
    tasks: [
      "Continuous lockup.",
      "Nipple clamps or clothespegs: 5–10 min of accepted discipline (gentle — comfort first).",
      "Feminine dress for the evening.",
      "Journal the experience for me.",
    ],
  },
  {
    n: 21, phase: 3, title: "End of Escalation",
    focus: "You've earned a tease — not a release.",
    tasks: [
      "Continuous lockup.",
      "30 min wand teasing on the cage, kept right on the edge, NO orgasm.",
      "Thong + one feminine touch.",
      "Reflect on Phase 3 in the journal.",
    ],
  },

  /* ---------- PHASE 4 — ADVANCED SUBMISSION ---------- */
  {
    n: 22, phase: 4, title: "Grooming & Devotion",
    focus: "Presenting yourself for me.",
    tasks: [
      "Grooming routine: shave/wax smooth as you prefer; tidy yourself.",
      "Full-day lockup.",
      "Choose your slave name and write it in the journal.",
      "Thank me for your new identity.",
    ],
  },
  {
    n: 23, phase: 4, title: "Ruined Orgasm",
    focus: "Pleasure given, then taken away at the peak.",
    tasks: [
      "24-hour lockup (unlock only for the session below).",
      "Wand teasing to the very edge, then STOP at climax — a ruined orgasm, no satisfaction.",
      "Re-cage immediately.",
      "Journal how the ruin felt.",
    ],
  },
  {
    n: 24, phase: 4, title: "Service Day",
    focus: "Submission through usefulness.",
    tasks: [
      "24-hour lockup.",
      "Complete a full chore list (dishes, floors, bathroom, laundry) in feminine attire.",
      "Approved viewing while caged.",
      "Thank me for the privilege of serving.",
    ],
  },
  {
    n: 25, phase: 4, title: "Ruined Again",
    focus: "Reinforcing denial.",
    tasks: [
      "24-hour lockup.",
      "Second ruined orgasm — edge, then ruin it. No real release.",
      "Use your slave name in today's journal entry.",
      "Thank me.",
    ],
  },
  {
    n: 26, phase: 4, title: "Dildo — 10\"",
    focus: "The peak of your anal progression — entirely optional.",
    tasks: [
      "Attempt the 10\" dildo ONLY if 8\" was easy. Never force; staying at 8\" is perfectly fine.",
      "Full-day lockup.",
      "Feminine attire while serving.",
      "Journal your limits honestly for me.",
    ],
  },
  {
    n: 27, phase: 4, title: "Full Submission",
    focus: "Everything together now.",
    tasks: [
      "24-hour lockup.",
      "Plug + cage while doing chores.",
      "30 min edging through the cage, no release.",
      "Devotion entry in the journal.",
    ],
  },
  {
    n: 28, phase: 4, title: "Sissy Service",
    focus: "Living the role fully.",
    tasks: [
      "Dress fully feminine for the day (thong, stockings, dress, nails).",
      "24-hour lockup.",
      "Approved viewing, caged, hands off.",
      "Thank me for transforming you.",
    ],
  },
  {
    n: 29, phase: 4, title: "Reflection",
    focus: "Looking back before the finale.",
    tasks: [
      "Full-day lockup.",
      "Diary reflection: read your early entries and write how you've changed for me.",
      "Light grooming and presentation.",
      "Rest well — tomorrow is the finale.",
    ],
  },
  {
    n: 30, phase: 4, title: "The Final Protocol",
    focus: "Your graduation. Earned through 30 days of devotion.",
    tasks: [
      "Ask permission: \"Goddess Evelyn, may I be rewarded today?\"",
      "Final cumming protocol: you may pursue multiple orgasms today (the program calls for 5+, but listen to your body).",
      "Between each, thank me.",
      "Write a closing letter to me about your journey.",
      "Decide together with your keyholder/self what comes next (see Cool-Down).",
    ],
  },
];

const COOLDOWN = [
  "Days 1–7 after the program: at least 5 hours of daily lockup, no orgasms.",
  "Days 8–10: ruined orgasms only.",
  "Then return to your normal routine, keeping whatever rituals you and I want to keep.",
];

const RULES = [
  "Complete the days in order. You may skip ONE day across the whole program — use it wisely.",
  "Say \"Thank you, Goddess Evelyn\" before and after most activities.",
  "An accidental orgasm means a self-imposed penalty (the program suggests 3 days of cold showers) — but never anything unsafe.",
  "Sit down to urinate from Day 3 onward.",
  "No underwear, or feminine underwear only, on designated days.",
  "Sleep caged on specified nights — or spend the next day fully locked instead.",
  "Comfort and consent override every rule above. Always.",
];
