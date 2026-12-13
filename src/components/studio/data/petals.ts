export type PetalKey = "coordinate" | "currency" | "create" | "cook" | "care" | "cycle" | "connect" | "cosmic" | "clean";
export interface Petal {
  key: PetalKey; name: string; line: string; looksLike: string[]; homePhase: string;
  title: string; body: string; needsWater: string; thriving: string; step: string; prompt: string; inApp: string;
  prompts: { plan: string; grow: string; care: string; letgo: string };
}
export const petals: Petal[] = [
  { key: "coordinate", name: "Coordinate", line: "Calendars, schedules, logistics", looksLike: ["Sync the family calendar", "Confirm school pickups", "Book the dentist"], homePhase: "PLAN",
    title: "Coordinate: the calendar keeper", body: "Coordinate holds the logistics: schedules, appointments, school forms, pickups and who needs to be where. It's the petal most of us carry in our heads, and the one that gets heaviest fastest.",
    needsWater: "double bookings, forgotten forms, and the feeling that you're the only one who knows the plan.", thriving: "the week is written down where everyone can see it, and you're not the only one holding it.",
    step: "Spend ten minutes on Sunday putting the week's must-dos in one shared calendar.", prompt: "What am I keeping in my head that could live on paper?", inApp: "the calendar, Plan my week and the family command center.",
    prompts: { plan: "Put the moon's dates on one calendar", grow: "Confirm plans and share the schedule", care: "Leave white space around people time", letgo: "Cancel one thing you don't need to do" } },
  { key: "currency", name: "Currency", line: "Money, budgets, bills", looksLike: ["Pay this week's bills", "Check the grocery budget", "Plan a savings goal"], homePhase: "PLAN",
    title: "Currency: money with less worry", body: "Currency holds money: bills, budgets, groceries, savings goals and the quiet math of running a home. Tending it isn't about being perfect with money. It's about knowing where things stand.",
    needsWater: "surprise bills, avoiding your bank app, and money worries that show up at 2 AM.", thriving: "bills have a home on the calendar and you check in on money without dread.",
    step: "Put every recurring bill on the calendar once, with its due date.", prompt: "What would help me feel calmer about money this moon?", inApp: "bill reminders, budget notes and savings goals.",
    prompts: { plan: "List bills and set one savings goal", grow: "Make the payments, add to savings", care: "Notice what money made easier", letgo: "Cancel one subscription you don't use" } },
  { key: "create", name: "Create", line: "Making, crafts, writing", looksLike: ["Journal for ten minutes", "Start a craft with the kids", "Work on a passion project"], homePhase: "GROW",
    title: "Create: room to make something", body: "Create holds the things you make: writing, crafts, projects, side businesses and play with your kids. It's often the first petal we drop when life gets full, and the one that most often gives energy back.",
    needsWater: "you can't remember the last time you made something just because you wanted to.", thriving: "you have a small, protected window for making, even if it's only twenty minutes.",
    step: "Block one twenty-minute window this week and give it a name.", prompt: "What did I love making before life got this full?", inApp: "projects, the board and the notebook.",
    prompts: { plan: "Pick one project for this moon", grow: "Make something, twenty minutes at a time", care: "Share what you made with someone", letgo: "Let go of a project that's done its job" } },
  { key: "cook", name: "Cook", line: "Meals, groceries, kitchen", looksLike: ["Plan five dinners", "Order groceries", "Batch prep lunches"], homePhase: "GROW",
    title: "Cook: feeding the people you love", body: "Cook holds meals, groceries, snacks, lunches and the daily question of what's for dinner. It repeats every single day, which is why a little planning lightens it so much.",
    needsWater: "5 PM panic, last-minute takeout you didn't want, and groceries bought twice.", thriving: "a few dinners are planned, the list is ready, and there's a fallback meal on the shelf.",
    step: "Plan three dinners, not seven. Keep one easy fallback.", prompt: "Which meals make our week easier?", inApp: "meal plans and the grocery list.",
    prompts: { plan: "Plan three dinners and a fallback", grow: "Batch cook and stock the freezer", care: "Share a meal without a phone at the table", letgo: "Clear out the fridge and pantry" } },
  { key: "care", name: "Care", line: "Health, rest, tending people", looksLike: ["Refill prescriptions", "Schedule a rest block", "Check in on a parent"], homePhase: "CARE",
    title: "Care: tending people, including you", body: "Care holds health and tending: appointments, prescriptions, rest, therapies, aging parents and the people who depend on you. It's the heart of CareFlow, and it always includes you.",
    needsWater: "you're managing everyone's appointments but your own, and rest feels like something you have to earn.", thriving: "care tasks are organized, help is shared, and your own rest is on the calendar.",
    step: "Book one appointment or one rest block that's only for you.", prompt: "Who's caring for me right now, and what would I ask for?", inApp: "the care hub, prescriptions and refill reminders.",
    prompts: { plan: "Book the appointments", grow: "Order refills and keep routines going", care: "Rest, and ask for care yourself", letgo: "Release a worry you can't control" } },
  { key: "cycle", name: "Cycle", line: "Body and seasonal rhythms", looksLike: ["Note your energy today", "Swap seasonal clothes", "Plan around your cycle"], homePhase: "CARE",
    title: "Cycle: your body's own rhythm", body: "Cycle holds the rhythms of your body and the seasons: energy, sleep, movement, your menstrual cycle if you have one, and the turning of the year. It helps you plan with your energy instead of against it.",
    needsWater: "you push through tired days and feel surprised by your own low weeks.", thriving: "you notice your energy and plan lighter days when you know you'll need them.",
    step: "Note your energy each day this week with one word.", prompt: "When in my month or week do I feel strongest?", inApp: "the energy check-in, mood journal and cycle tracking.",
    prompts: { plan: "Note where your energy is starting", grow: "Move your body while energy rises", care: "Rest when your body asks", letgo: "Slow down and sleep more" } },
  { key: "connect", name: "Connect", line: "Family, friends, community", looksLike: ["Plan a family night", "Text a friend back", "Sign up to volunteer"], homePhase: "CARE",
    title: "Connect: the people who fill your cup", body: "Connect holds relationships: family time, friendships, your partner, community and the messages you've been meaning to answer. Planning connection can feel unromantic, but it's how it actually happens.",
    needsWater: "weeks go by without real time with your people, and unanswered texts weigh on you.", thriving: "you have one thing on the calendar that's about being together, not getting things done.",
    step: "Text one person you miss today, no reason needed.", prompt: "Who do I feel most like myself around?", inApp: "family nights, birthdays and shared plans.",
    prompts: { plan: "Choose one person to make time for", grow: "Plan the visit or the call", care: "Be fully there with your people", letgo: "Let a draining commitment go" } },
  { key: "cosmic", name: "Cosmic", line: "Moon, astrology, reflection", looksLike: ["Read this month's moonscape", "Set a new moon intention", "Pull a tarot card"], homePhase: "LET GO",
    title: "Cosmic: the bigger picture", body: "Cosmic holds the moon, astrology, tarot, reflection and the quiet questions about where your life is going. It's where you step back from the to-do list and look up.",
    needsWater: "days blur together and you can't remember the last time you thought about what you want.", thriving: "you pause at each moon to reflect, set an intention and notice how far you've come.",
    step: "Read this month's Moonscape and set one intention.", prompt: "What is this season of my life asking of me?", inApp: "the moon map, Moonscape Monthly, tarot pulls and the Cosmic page.",
    prompts: { plan: "Set your new moon intention", grow: "Pull a card for momentum", care: "Reflect at the full moon", letgo: "Write in your let go log" } },
  { key: "clean", name: "Clean", line: "Home resets, tidying, laundry", looksLike: ["Do the Sunday reset", "Fold one load", "Clear the entryway"], homePhase: "LET GO",
    title: "Clean: a home that breathes", body: "Clean holds tidying, laundry, home resets and decluttering. It isn't about a spotless house. It's about a home that supports you instead of draining you.",
    needsWater: "clutter you've stopped seeing, laundry mountains, and a house that never feels reset.", thriving: "small resets happen often, and you've let go of things you no longer need.",
    step: "Do a ten-minute reset of one room tonight.", prompt: "What in my home am I ready to let go of?", inApp: "the weekly reset and cleaning routines.",
    prompts: { plan: "Pick one space to reset this moon", grow: "Do a little each day", care: "Make the home cozy, not perfect", letgo: "Declutter one drawer or shelf" } },
];
export const petalByKey = (k: PetalKey) => petals.find((p) => p.key === k)!;
// Order used on the "Every petal, every phase" table and deeper sections
export const deepOrder: PetalKey[] = ["coordinate", "currency", "create", "cook", "care", "connect", "cycle", "clean", "cosmic"];
export const tableOrder: PetalKey[] = ["coordinate", "currency", "create", "cook", "care", "connect", "cycle", "clean", "cosmic"];

/** Check-in: the petal with the largest (want - now) gap; ties go to the first in list order. */
export function biggestGap(ratings: Record<string, { now: number; want: number }>): PetalKey | null {
  let best: PetalKey | null = null; let gap = 0;
  for (const p of petals) {
    const r = ratings[p.key]; if (!r) continue;
    const g = r.want - r.now;
    if (g > gap) { gap = g; best = p.key; }
  }
  return best;
}
