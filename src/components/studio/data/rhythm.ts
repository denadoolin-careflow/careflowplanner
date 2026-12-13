export type PhaseKey = "plan" | "grow" | "care" | "letgo";
export function normalizeMoonPhase(value: unknown): PhaseKey | null {
  return value === "plan" || value === "grow" || value === "care" || value === "letgo" ? value : null;
}
export interface Phase {
  key: PhaseKey; name: string; when: string; line: string; question: string;
  overviewBody: string; overviewTry: string[];
  eyebrow: string; title: string; body: string; tryThis: string[]; timeOfDay: string; suit: string; element: string;
}
export const phases: Phase[] = [
  { key: "plan", name: "Plan", when: "New moon to first quarter", line: "Choose what matters this moon. Set one intention and plant it.", question: "What matters this moon?",
    overviewBody: "A fresh start. Look at the month ahead, notice what matters, and plant one intention. Planning here is choosing, not cramming.", overviewTry: ["Write one intention", "Pick three priorities", "Book the appointments"],
    eyebrow: "NEW MOON TO FIRST QUARTER", title: "Choose, then plant", body: "The sky is dark and quiet, a natural pause to look ahead. Notice what matters, set one intention, and let everything else wait. Planning here is choosing, not cramming.", tryThis: ["Write one intention", "Pick three priorities", "Book what needs booking"], timeOfDay: "Morning", suit: "Keys", element: "Earth" },
  { key: "grow", name: "Grow", when: "First quarter to full moon", line: "Build, make and water. Take small steps while your energy rises.", question: "What can I build on?",
    overviewBody: "Energy builds. Take small, steady steps on what you planted: make, batch, start the project, ask for help while you have momentum.", overviewTry: ["Batch cook twice", "Start one project", "Ask for one favor"],
    eyebrow: "FIRST QUARTER TO FULL MOON", title: "Build while energy rises", body: "The light is growing, and so is momentum. Take small, steady steps on what you planted: make, batch, start the project, and ask for help early.", tryThis: ["Batch cook twice", "Start one project", "Ask for one favor"], timeOfDay: "Afternoon", suit: "Feathers", element: "Air" },
  { key: "care", name: "Care", when: "Full moon to last quarter", line: "Tend your people, your home and yourself. Rest counts.", question: "Who needs tending, me included?",
    overviewBody: "The fullest point. Turn toward your people and yourself. Tend, connect and rest. Care is productive, even when nothing gets checked off.", overviewTry: ["Plan one rest block", "Call someone you miss", "Notice what you did"],
    eyebrow: "FULL MOON TO LAST QUARTER", title: "Tend people, home and self", body: "The fullest point of the cycle. Turn toward your people and yourself. Connect, nurture and rest. Care is productive, even when nothing gets checked off.", tryThis: ["Plan one rest block", "Call someone you miss", "Notice what you did"], timeOfDay: "Evening", suit: "Teacups", element: "Water" },
  { key: "letgo", name: "Let go", when: "Last quarter to new moon", line: "Prune, release and reset. Make room before the next moon.", question: "What can I set down?",
    overviewBody: "Release and reset. Prune the list, clear a space, forgive the plan that didn't happen. You're making room for the next moon.", overviewTry: ["Cross off three things", "Clear one surface", "Write a let go list"],
    eyebrow: "LAST QUARTER TO NEW MOON", title: "Release, prune, reset", body: "The light is fading, and it's time to make room. Cross things off, clear a space, and forgive the plan that didn't happen. You're clearing the ground for the next moon.", tryThis: ["Cross off three things", "Clear one surface", "Write a let go list"], timeOfDay: "Night", suit: "Flames", element: "Fire" },
];
export const phaseColor: Record<PhaseKey, string> = { plan: "--plan", grow: "--grow", care: "--care", letgo: "--letgo" };

export interface DeepPhase { key: PhaseKey; heading: string; eyebrow: string; energy: string; mindset: string; permission: string; plan: string[]; goEasy: string; prompts: string[]; ritualName: string; ritual: string; }
export const deepPhases: DeepPhase[] = [
  { key: "plan", heading: "Plan: choose, then plant", eyebrow: "NEW MOON TO FIRST QUARTER · MORNING · SPRING",
    energy: "The sky is dark and the slate is clean. Energy is quiet and inward, which makes it a good time to think rather than do.",
    mindset: "Planning is choosing, not cramming. You decide what this moon is for, and you give yourself permission to leave the rest for later.",
    permission: "You don't have to know the whole plan. Just the next small step.",
    plan: ["One intention for the moon, written in a single sentence", "Three priorities that support it", "Appointments, bills and dates that need a spot on the calendar", "One thing you'll ask for help with"],
    goEasy: "starting big projects all at once, and filling every open hour.",
    prompts: ["What do I want this moon to feel like?", "What matters most right now, and what can wait?", "Where do I need support?"],
    ritualName: "Planting", ritual: "On the new moon, write your planting list: one intention and the few seeds that will help it grow. Keep it somewhere you'll see it every morning." },
  { key: "grow", heading: "Grow: build while energy rises", eyebrow: "FIRST QUARTER TO FULL MOON · AFTERNOON · SUMMER",
    energy: "The light is growing, and so is momentum. This is the most active part of the cycle, when doing feels easier.",
    mindset: "Small, steady steps beat big pushes. Water what you planted, one task at a time, and let progress be quiet.",
    permission: "Progress counts, even when it's small.",
    plan: ["The doing: batch cooking, projects, errands, sign-ups", "Steps toward your intention, broken into small pieces", "Help you asked for, now put on the calendar", "One thing that's just for you to make or learn"],
    goEasy: "saying yes to everything because you have the energy today.",
    prompts: ["What's one step I can take today?", "What's working that I can do more of?", "Who could share this load with me?"],
    ritualName: "Watering", ritual: "Halfway through the moon, look at your planting list. Mark one thing that's growing, and pick the next small step for each seed." },
  { key: "care", heading: "Care: tend people, home and self", eyebrow: "FULL MOON TO LAST QUARTER · EVENING · AUTUMN",
    energy: "The moon is full and so are we. Feelings run high and the days can feel crowded. It's a time for people more than plans.",
    mindset: "Care is productive, even when nothing gets checked off. Being with your people, and tending to yourself, is the work of this phase.",
    permission: "Rest is part of the plan. You're allowed to be cared for too.",
    plan: ["Time with the people you care for, without a to-do list attached", "At least one block of rest, written down like any other appointment", "Health and care tasks: refills, check-ins, appointments", "A small kindness for someone, including you"],
    goEasy: "big decisions while emotions are high, and judging your progress.",
    prompts: ["Who needs tending this week, me included?", "What did I do this moon that I haven't given myself credit for?", "What would feel nourishing right now?"],
    ritualName: "Noticing", ritual: "At the full moon, write down three things you did this cycle, however small. Let it count." },
  { key: "letgo", heading: "Let go: release, prune, reset", eyebrow: "LAST QUARTER TO NEW MOON · NIGHT · WINTER",
    energy: "The light is fading and energy turns inward again. It's natural to feel tired or ready to clear things away.",
    mindset: "Unfinished isn't failure. Letting go is how you make room for the next moon, so the cycle can begin again lighter.",
    permission: "You can set it down. It will still be there if you need it.",
    plan: ["Cross off, delegate or delete three tasks", "Clear one surface, drawer or inbox", "Finish or close one open loop", "A quiet evening before the new moon"],
    goEasy: "starting anything new, and carrying unfinished tasks into the next moon out of guilt.",
    prompts: ["What am I ready to let go of?", "What didn't happen, and can I forgive it?", "What do I want to leave behind before the new moon?"],
    ritualName: "Pruning", ritual: "Before the new moon, review your planting list. Keep what's still alive, release what isn't, and write it in your let go log." },
];

export const scaleRows = [
  { phase: "plan" as PhaseKey, day: "Morning", moon: "New moon to first quarter", year: "Spring, from the astrological new year in March", suit: "Earth · Keys" },
  { phase: "grow" as PhaseKey, day: "Afternoon", moon: "First quarter to full moon", year: "Summer", suit: "Air · Feathers" },
  { phase: "care" as PhaseKey, day: "Evening", moon: "Full moon to last quarter", year: "Autumn", suit: "Water · Teacups" },
  { phase: "letgo" as PhaseKey, day: "Night", moon: "Last quarter to new moon", year: "Winter", suit: "Fire · Flames" },
];
