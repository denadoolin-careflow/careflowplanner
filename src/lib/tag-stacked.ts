import type { Task } from "@/lib/types";
import { PHASE_ORDER, phaseOfTodayTask } from "@/lib/today-phase-items";
import type { RhythmPhase } from "@/lib/planner/rhythm-phase";

export type TagTaskGroups = Record<RhythmPhase, Task[]>;

/** Open tagged tasks in the same Plan/Grow/Care/Let go phases used by Today. */
export function groupOpenTagTasks(
  tasks: Task[],
  pins: Parameters<typeof phaseOfTodayTask>[1] = {},
): TagTaskGroups {
  const groups: TagTaskGroups = { plan: [], grow: [], care: [], letgo: [] };
  for (const task of tasks) {
    if (!task.done) groups[phaseOfTodayTask(task, pins)].push(task);
  }
  for (const phase of PHASE_ORDER) {
    groups[phase].sort((a, b) =>
      (a.dueDate ?? "9999-12-31").localeCompare(b.dueDate ?? "9999-12-31")
      || (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      || a.title.localeCompare(b.title),
    );
  }
  return groups;
}
