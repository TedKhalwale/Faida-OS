"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Loader2, Star } from "lucide-react";
import { offlineFetch } from "@/lib/offlineSync";
import { nairobiToday } from "@/lib/dueDay";
import { FOCUS_SECTIONS, TODAYS_THREE, focusSort, isOpen, isPickedToday, limitPerProject, sectionOf, type FocusTask } from "@/lib/taskFocus";

export interface DashboardTask extends FocusTask {
  id: string;
  title: string;
  priority: string;
  estimatedMinutes: number;
  project?: { id?: string; name: string } | null;
}

const label = (key: string) => FOCUS_SECTIONS.find((s) => s.key === key)?.label ?? "";

/**
 * The Command Center's task card: Today's three when you have picked them (with a suggestion when you have not),
 * then the next few tasks in the same order as the Tasks page, each project limited to its next two.
 */
export function TodaysThree({ tasks, loading, onChanged }: { tasks: DashboardTask[]; loading: boolean; onChanged: () => void }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const today = nairobiToday();

  // Where a task would sit if it were not picked (so a pick still says "Overdue")
  const dueSection = (t: DashboardTask) => sectionOf({ ...t, scheduledDate: null }, today);
  const picks = focusSort(
    tasks.filter((t) => isPickedToday(t, today) && t.status !== "ARCHIVED").map((t) => ({ ...t, scheduledDate: null, original: t })),
    today
  ).map((x) => x.original);
  const open = tasks.filter(isOpen);
  const ordered = limitPerProject(focusSort(open, today), today);
  const suggested = picks.length === 0 ? ordered.slice(0, TODAYS_THREE) : [];
  const shown = new Set([...picks, ...suggested].map((t) => t.id));
  const queue = ordered.filter((t) => !shown.has(t.id)).slice(0, 3);
  const donePicks = picks.filter((t) => !isOpen(t)).length;

  const call = async (key: string, url: string, init: RequestInit) => {
    setBusy(key);
    setError("");
    try {
      const res = await offlineFetch(url, { ...init, headers: { "Content-Type": "application/json" } });
      const data = await res.json().catch(() => null);
      if (data && data.success === false) setError(data.error || "Could not save");
    } catch {
      setError("Could not save");
    } finally {
      setBusy(null);
      onChanged();
    }
  };

  // Same completion path as Lazy Mode (handles repeating tasks and project activity)
  const toggleDone = (t: DashboardTask) =>
    isOpen(t)
      ? call(t.id, "/api/effort", { method: "POST", body: JSON.stringify({ action: "COMPLETE", taskId: t.id }) })
      : call(t.id, `/api/tasks/${t.id}`, { method: "PATCH", body: JSON.stringify({ status: "TODO" }) });

  const pickSuggested = async () => {
    setBusy("pick");
    setError("");
    try {
      for (const t of suggested) {
        const res = await offlineFetch(`/api/tasks/${t.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pickedToday: true }) });
        const data = await res.json().catch(() => null);
        if (data && data.success === false) {
          setError(data.error || "Could not save");
          break;
        }
      }
    } finally {
      setBusy(null);
      onChanged();
    }
  };

  const row = (t: DashboardTask, picked: boolean) => {
    const done = !isOpen(t);
    const sec = dueSection(t);
    return (
      <li key={t.id} className={`flex items-start gap-2.5 p-2.5 rounded-xl border ${picked ? "bg-emerald-500/5 border-emerald-500/20" : "bg-slate-800/40 border-slate-800"}`}>
        {picked ? (
          <button
            onClick={() => toggleDone(t)}
            disabled={busy === t.id}
            aria-label={done ? "Mark not done" : "Mark done"}
            className="p-1 -m-1 mt-0 shrink-0 text-slate-400 hover:text-emerald-400 cursor-pointer"
          >
            {busy === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : done ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Circle className="h-4 w-4" />}
          </button>
        ) : (
          <Star className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-600" />
        )}
        <Link href="/tasks" className="min-w-0 flex-1 group">
          <div className={`text-xs font-semibold leading-snug ${done ? "line-through text-slate-500" : "text-slate-200 group-hover:text-white"}`}>{t.title}</div>
          <div className="text-[10px] text-slate-500 mt-0.5 truncate">
            {t.project?.name || "Not in a project"}
            {!done && sec !== "none" ? ` • ${label(sec)}` : ""} • {t.estimatedMinutes}m
          </div>
        </Link>
      </li>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star className="h-3.5 w-3.5 text-emerald-400" fill="currentColor" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">Today&apos;s three</h2>
        </div>
        {picks.length > 0 && (
          <span className="text-[11px] text-slate-400 font-mono">
            {donePicks} of {picks.length} done
          </span>
        )}
      </div>

      {loading ? (
        <div className="py-8 text-center text-xs text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin mx-auto mb-1 text-blue-400" />
          Loading your tasks...
        </div>
      ) : picks.length > 0 ? (
        <ul className="space-y-2">{picks.map((t) => row(t, true))}</ul>
      ) : suggested.length > 0 ? (
        <div className="space-y-2">
          <p className="text-[11px] text-slate-400">Nothing picked yet. Faida suggests these, by due date and priority:</p>
          <ul className="space-y-2">{suggested.map((t) => row(t, false))}</ul>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={pickSuggested}
              disabled={busy === "pick"}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 cursor-pointer disabled:opacity-60"
            >
              {busy === "pick" ? "Saving..." : "Make these my three"}
            </button>
            <Link href="/tasks" className="text-[11px] text-blue-400 hover:underline">
              or star your own on Tasks
            </Link>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-950 text-xs text-slate-500 text-center">All tasks completed! Capture more via `Ctrl + K`.</div>
      )}
      {error && <p className="text-xs text-rose-400">{error}</p>}

      <div className="space-y-2 pt-2 border-t border-slate-800/80">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Up next</span>
          <Link href="/tasks" className="text-[11px] text-blue-400 hover:underline">
            View all ({open.length})
          </Link>
        </div>
        {queue.length > 0 ? (
          <ul className="space-y-2 text-xs">
            {queue.map((q) => {
              const sec = sectionOf(q, today);
              return (
                <li key={q.id}>
                  <Link href="/tasks" className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800/70 text-slate-300 transition-colors">
                    <span className="truncate">{q.title}</span>
                    <span className={`text-[10px] font-mono shrink-0 ${sec === "overdue" ? "text-rose-400" : sec === "today" ? "text-amber-400" : "text-slate-400"}`}>
                      {sec === "none" ? `${q.estimatedMinutes}m` : label(sec)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="text-[11px] text-slate-600 italic">Queue is clear</div>
        )}
      </div>
    </div>
  );
}
