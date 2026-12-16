import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { FILM_PREFIX, lessonIdsFromTasks, parseProgressBody, toTaskId } from "@/lib/filmProgress";

const noStore = { "cache-control": "private, no-store" };

/**
 * The signed-in learner's finished video-course lessons, so progress follows them
 * from phone to computer. Rows live in `lesson_progress`; RLS limits every read and
 * write to the user's own rows (user_id = auth.uid()).
 */
export async function GET() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: noStore });

  const { data, error } = await sb
    .from("lesson_progress")
    .select("task_id")
    .eq("completed", true)
    .like("task_id", `${FILM_PREFIX}%`);
  if (error) return NextResponse.json({ error: "db" }, { status: 503, headers: noStore });
  return NextResponse.json({ done: lessonIdsFromTasks((data ?? []).map((r: { task_id: string }) => r.task_id)) }, { headers: noStore });
}

/** Mark lessons done (or not done): `{ ids: ["1.1", ...], done?: boolean }`. */
export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: noStore });

  const parsed = parseProgressBody(await req.json().catch(() => null));
  if (!parsed) return NextResponse.json({ error: "bad request" }, { status: 400, headers: noStore });

  const now = new Date().toISOString();
  const { error } = await sb.from("lesson_progress").upsert(
    parsed.ids.map((id) => ({ user_id: user.id, task_id: toTaskId(id), completed: parsed.done, updated_at: now })),
    { onConflict: "user_id,task_id" },
  );
  if (error) return NextResponse.json({ error: "db" }, { status: 503, headers: noStore });
  return NextResponse.json({ ok: true }, { headers: noStore });
}
