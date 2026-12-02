import { describe, expect, it } from "vitest";
import { focusSort, limitPerProject, sectionOf } from "@/lib/taskFocus";

const today = "2026-12-02";
const at = (day: string, hm = "12:00") => new Date(`${day}T${hm}:00+03:00`).toISOString();

describe("task focus order", () => {
  it("puts each task in the right section on the Nairobi calendar", () => {
    expect(sectionOf({ status: "TODO", dueDate: at("2026-12-01") }, today)).toBe("overdue");
    expect(sectionOf({ status: "TODO", dueDate: at("2026-12-02", "23:30") }, today)).toBe("today");
    expect(sectionOf({ status: "TODO", dueDate: at("2026-12-09") }, today)).toBe("week");
    expect(sectionOf({ status: "TODO", dueDate: at("2026-12-10") }, today)).toBe("later");
    expect(sectionOf({ status: "TODO" }, today)).toBe("none");
    expect(sectionOf({ status: "DONE", dueDate: at("2026-12-01") }, today)).toBe("done");
  });

  it("only counts a pick made today", () => {
    expect(sectionOf({ status: "TODO", scheduledDate: at(today), dueDate: at("2026-12-20") }, today)).toBe("picked");
    expect(sectionOf({ status: "TODO", scheduledDate: at("2026-12-01") }, today)).toBe("none");
    expect(sectionOf({ status: "DONE", scheduledDate: at(today) }, today)).toBe("done");
  });

  it("sorts picks first, then by due date, then priority", () => {
    const tasks = [
      { id: "later", status: "TODO", dueDate: at("2026-12-20") },
      { id: "low", status: "TODO", priority: "LOW" },
      { id: "urgent", status: "TODO", priority: "URGENT" },
      { id: "picked", status: "TODO", scheduledDate: at(today) },
      { id: "overdue", status: "TODO", dueDate: at("2026-11-30") },
    ];
    expect(focusSort(tasks, today).map((t) => t.id)).toEqual(["picked", "overdue", "later", "urgent", "low"]);
  });

  it("keeps a project's next two, but never hides urgent or picked work", () => {
    const p = { projectId: "p1" };
    const sorted = focusSort(
      [
        { id: "a", status: "TODO", ...p, dueDate: at("2026-12-05") },
        { id: "b", status: "TODO", ...p, dueDate: at("2026-12-06") },
        { id: "c", status: "TODO", ...p, dueDate: at("2026-12-07") },
        { id: "late", status: "TODO", ...p, dueDate: at("2026-11-20") },
        { id: "pick", status: "TODO", ...p, scheduledDate: at(today) },
        { id: "solo", status: "TODO" },
      ],
      today
    );
    expect(limitPerProject(sorted, today).map((t) => t.id)).toEqual(["pick", "late", "a", "b", "solo"]);
  });
});
