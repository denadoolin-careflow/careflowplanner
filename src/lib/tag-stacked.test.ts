import { describe, expect, it } from "vitest";
import type { Task } from "@/lib/types";
import { groupOpenTagTasks } from "./tag-stacked";

const task = (id: string, startTime?: string, done = false): Task => ({
  id,
  title: id,
  done,
  priority: "medium",
  area: "Personal",
  createdAt: "2026-11-21T12:00:00.000Z",
  startTime,
});

describe("Stacked tag hub tasks", () => {
  it("groups open tasks into Plan, Grow, Care and Let go by their phase", () => {
    const groups = groupOpenTagTasks([
      task("plan", "09:00"),
      task("grow", "13:00"),
      task("care", "16:00"),
      task("letgo", "20:00"),
    ]);

    expect(groups.plan.map(t => t.id)).toEqual(["plan"]);
    expect(groups.grow.map(t => t.id)).toEqual(["grow"]);
    expect(groups.care.map(t => t.id)).toEqual(["care"]);
    expect(groups.letgo.map(t => t.id)).toEqual(["letgo"]);
  });

  it("leaves completed tasks out of every phase", () => {
    const groups = groupOpenTagTasks([task("finished", "09:00", true), task("open", "09:00")]);
    expect(Object.values(groups).flat().map(t => t.id)).toEqual(["open"]);
  });
});
