import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Folder, Plus } from "lucide-react";
import type { Project, Task } from "@/lib/types";
import type { Note } from "@/lib/notes";
import type { DayPart } from "@/components/inbox/WhenPopover";
import { TaskCard } from "@/components/tasks/TaskCard";
import { TagNotesPanel } from "@/components/tags/TagNotesPanel";
import { PhaseIcon } from "@/lib/phase-icons";
import { PhasePill, ProgressRing } from "@/components/projects/ProgressRing";
import { PHASE_ORDER, readPhasePins } from "@/lib/today-phase-items";
import { RHYTHM_LABEL, type RhythmPhase } from "@/lib/planner/rhythm-phase";
import { projectPhase, projectProgress } from "@/lib/projects/phase";
import { groupOpenTagTasks } from "@/lib/tag-stacked";

interface Props {
  projects: Project[];
  tasks: Task[];
  notes: Note[];
  tagName: string;
  accent: string;
  onAddProject: () => void;
  onAddTask: () => void;
  onAddNote: () => void;
}

const dayPartForPhase: Record<RhythmPhase, DayPart> = {
  plan: "Morning",
  grow: "Afternoon",
  care: "Evening",
  letgo: "Evening",
};

function TagProjectCard({ project, tasks }: { project: Project; tasks: Task[] }) {
  const phase = projectPhase(project);
  const progress = projectProgress(project.id, tasks);
  return (
    <Link
      to={`/projects/${project.id}`}
      className="planner-card group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-border/60 bg-card transition hover:-translate-y-0.5 hover:border-primary/40"
    >
      <div className="h-1.5 shrink-0" style={{ background: `hsl(var(--rhythm-${phase}-deep))` }} />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg leading-tight [overflow-wrap:anywhere]">{project.name}</h3>
            {project.areaName && <p className="mt-1 text-xs text-muted-foreground">{project.areaName}</p>}
          </div>
          <PhasePill phase={phase}>{RHYTHM_LABEL[phase]}</PhasePill>
        </div>
        <p className="mt-3 line-clamp-2 min-h-8 text-xs text-muted-foreground [overflow-wrap:anywhere]">
          {progress.next ? `Next: ${progress.next.title}` : progress.total ? "All tasks are complete" : "No tasks yet"}
        </p>
        <div className="mt-auto flex items-center gap-3 pt-3">
          <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full" style={{ background: `hsl(var(--rhythm-${phase}-tint))` }}>
            <div className="h-full rounded-full transition-[width]" style={{ width: `${progress.pct}%`, background: `hsl(var(--rhythm-${phase}-deep))` }} />
          </div>
          <span className="shrink-0 text-[11px] text-muted-foreground">{progress.done}/{progress.total} done</span>
          <ProgressRing pct={progress.pct} phase={phase} size={36} />
        </div>
      </div>
    </Link>
  );
}

export function TagStackedView({
  projects, tasks, notes, tagName, accent, onAddProject, onAddTask, onAddNote,
}: Props) {
  const pins = useMemo(() => readPhasePins(), []);
  const groups = useMemo(() => groupOpenTagTasks(tasks, pins), [tasks, pins]);
  const openCount = PHASE_ORDER.reduce((sum, phase) => sum + groups[phase].length, 0);

  return (
    <div className="space-y-6">
      <section className="space-y-3" aria-labelledby="tag-projects-heading">
        <h2 id="tag-projects-heading" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Folder className="h-4 w-4" /> Projects
          <span className="text-muted-foreground/60">· {projects.length}</span>
        </h2>
        {projects.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map(project => <TagProjectCard key={project.id} project={project} tasks={tasks} />)}
          </div>
        ) : (
          <button type="button" onClick={onAddProject} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-dashed bg-card/30 px-4 py-5 text-sm text-muted-foreground hover:text-foreground">
            <Plus className="h-4 w-4" /> Add a project to #{tagName}
          </button>
        )}
      </section>

      <section className="space-y-3" aria-labelledby="tag-tasks-heading">
        <h2 id="tag-tasks-heading" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <CheckCircle2 className="h-4 w-4" /> Open tasks by phase
          <span className="text-muted-foreground/60">· {openCount}</span>
        </h2>
        {openCount ? (
          <div className="space-y-4">
            {PHASE_ORDER.map(phase => groups[phase].length > 0 && (
              <section key={phase} className="space-y-2" aria-label={`${RHYTHM_LABEL[phase]} tasks`}>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full py-1 pl-1.5 pr-2.5 text-xs font-medium" style={{ background: `hsl(var(--rhythm-${phase}-tint))`, color: `hsl(var(--rhythm-${phase}-deep))` }}>
                    <PhaseIcon phase={phase} size="sm" className="bg-card/60" /> {RHYTHM_LABEL[phase]}
                  </span>
                  <span className="text-xs text-muted-foreground">{groups[phase].length}</span>
                </div>
                <div className="space-y-2">
                  {groups[phase].map(task => (
                    <TaskCard key={task.id} task={task} autoDayPart={dayPartForPhase[phase]} phase={phase} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <button type="button" onClick={onAddTask} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-dashed bg-card/30 px-4 py-5 text-sm text-muted-foreground hover:text-foreground">
            <Plus className="h-4 w-4" /> Add an open task to #{tagName}
          </button>
        )}
      </section>

      <TagNotesPanel notes={notes} tagName={tagName} accent={accent} onAdd={onAddNote} />
    </div>
  );
}
