import { priorityRank } from "@/lib/priority";

/**
 * One order for "what should I do next", shared by the Tasks page and the Command Center:
 * Today's three first, then overdue, due today, next 7 days, later, no due date, and finished work last.
 * Dates are compared on the user's own calendar (Nairobi).
 */

export const TODAYS_THREE = 3;
export const PER_PROJECT = 2;

export const FOCUS_SECTIONS = [
  { key: "picked", label: "Today's three" },
  { key: "overdue", label: "Overdue" },
  { key: "today", label: "Due today" },
  { key: "week", label: "Next 7 days" },
  { key: "later", label: "Later" },
  { key: "none", label: "No due date" },
  { key: "done", label: "Completed" },
] as const;

export type FocusSection = (typeof FOCUS_SECTIONS)[number]["key"];

export interface FocusTask {
  status: string;
  priority?: string | null;
  dueDate?: string | null;
  scheduledDate?: string | null; // set to today when the task is one of Today's three
  projectId?: string | null;
  project?: { id?: string } | null;
}

// Built once: toLocaleDateString with a timeZone builds a new formatter per call, and sorting calls this thousands of times
const nairobiDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" });
export const dayKeyOf = (iso: string) => nairobiDay.format(new Date(iso));

const addDays = (dayKey: string, days: number) => new Date(Date.parse(`${dayKey}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

export const isOpen = (t: FocusTask) => t.status !== "DONE" && t.status !== "ARCHIVED";

/** Picked as one of Today's three (a pick from an earlier day no longer counts). */
export const isPickedToday = (t: FocusTask, today: string) => !!t.scheduledDate && dayKeyOf(t.scheduledDate) === today;

export function sectionOf(t: FocusTask, today: string): FocusSection {
  if (!isOpen(t)) return "done";
  if (isPickedToday(t, today)) return "picked";
  if (!t.dueDate) return "none";
  const day = dayKeyOf(t.dueDate);
  return day < today ? "overdue" : day === today ? "today" : day <= addDays(today, 7) ? "week" : "later";
}

const sectionRank = (t: FocusTask, today: string) => FOCUS_SECTIONS.findIndex((s) => s.key === sectionOf(t, today));

/** Sorted copy: by section, then earliest due, then priority. */
export function focusSort<T extends FocusTask>(tasks: T[], today: string): T[] {
  // Keys worked out once per task, not on every comparison (this runs on each render of the Tasks page)
  return tasks
    .map((t) => ({ t, s: sectionRank(t, today), d: t.dueDate ? Date.parse(t.dueDate) : Infinity, p: priorityRank(t.priority) }))
    .sort((a, b) => a.s - b.s || a.d - b.d || a.p - b.p)
    .map((k) => k.t);
}

/**
 * Keeps each project's next `per` open tasks. Today's three, overdue and due-today work always stay, and so does
 * anything outside a project. Expects a focusSort-ed list.
 */
export function limitPerProject<T extends FocusTask>(sorted: T[], today: string, per = PER_PROJECT): T[] {
  const shown: Record<string, number> = {};
  return sorted.filter((t) => {
    const pid = t.projectId || t.project?.id;
    const sec = sectionOf(t, today);
    if (!pid || sec === "done" || sec === "picked" || sec === "overdue" || sec === "today") return true;
    shown[pid] = (shown[pid] || 0) + 1;
    return shown[pid] <= per;
  });
}
