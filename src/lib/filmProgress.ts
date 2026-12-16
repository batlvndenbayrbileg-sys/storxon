/**
 * Video-course (/learn) progress, stored in the existing `lesson_progress` table.
 *
 * Course lessons have ids like "1.1" or "10.4". They are saved with a "film:" prefix
 * ("film:1.1") so they never collide with the interactive /playground task ids
 * ("<lessonId>:<blockIndex>"), which share the same table.
 */
export const FILM_PREFIX = "film:";
const LESSON_ID = /^\d{1,2}\.\d{1,2}$/;
export const MAX_IDS = 200;

export const isLessonId = (v: unknown): v is string => typeof v === "string" && LESSON_ID.test(v);
export const toTaskId = (lessonId: string) => FILM_PREFIX + lessonId;

/** Lesson ids out of `lesson_progress.task_id` values; ignores non-course rows. */
export function lessonIdsFromTasks(taskIds: string[]): string[] {
  const out: string[] = [];
  for (const t of taskIds) {
    if (!t.startsWith(FILM_PREFIX)) continue;
    const id = t.slice(FILM_PREFIX.length);
    if (isLessonId(id) && !out.includes(id)) out.push(id);
  }
  return out;
}

/**
 * Validate a POST body: `{ ids: string[], done?: boolean }`.
 * Returns the unique, valid ids (at most MAX_IDS) and the done flag (default true),
 * or null when nothing usable was sent.
 */
export function parseProgressBody(body: unknown): { ids: string[]; done: boolean } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as { ids?: unknown; done?: unknown };
  if (!Array.isArray(b.ids)) return null;
  const ids = [...new Set(b.ids.filter(isLessonId))].slice(0, MAX_IDS);
  if (!ids.length) return null;
  return { ids, done: b.done === false ? false : true };
}
