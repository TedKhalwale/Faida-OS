import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noStore = { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate", Pragma: "no-cache", Expires: "0" };

/** Pushed this many times and still open: time to do it, split it or drop it. */
const STUCK_AFTER = 3;

/** Open tasks you keep moving to later (counted from the defers Lazy Mode, Calendar and Tasks log), most pushed first. */
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser(req);
    if (!user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401, headers: noStore });

    const counts = await prisma.effortEvent.groupBy({
      by: ["taskId"],
      where: { userId: user.id, type: "DEFER", taskId: { not: null } },
      _count: { _all: true },
      having: { taskId: { _count: { gte: STUCK_AFTER } } },
    });
    const byId = new Map(counts.map((c) => [c.taskId as string, c._count._all]));
    const tasks = byId.size
      ? await prisma.task.findMany({
          where: { userId: user.id, id: { in: [...byId.keys()] }, status: { notIn: ["DONE", "ARCHIVED"] } },
          select: { id: true, title: true, dueDate: true, estimatedMinutes: true, project: { select: { id: true, name: true } } },
        })
      : [];
    const stuck = tasks.map((t) => ({ ...t, defers: byId.get(t.id) || 0 })).sort((a, b) => b.defers - a.defers);

    return NextResponse.json({ success: true, stuck }, { headers: noStore });
  } catch (error) {
    console.error("Error loading stuck tasks:", error);
    return NextResponse.json({ success: false, error: "Could not load stuck tasks" }, { status: 500, headers: noStore });
  }
}
