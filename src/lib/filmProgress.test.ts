import { describe, expect, it } from "vitest";
import { isLessonId, lessonIdsFromTasks, parseProgressBody, toTaskId } from "./filmProgress";

describe("film progress helpers", () => {
  it("accepts course lesson ids only", () => {
    expect(isLessonId("0.1")).toBe(true);
    expect(isLessonId("10.4")).toBe(true);
    expect(isLessonId("html-headings:3")).toBe(false);
    expect(isLessonId("1.1; drop")).toBe(false);
    expect(isLessonId(3)).toBe(false);
  });

  it("maps ids to prefixed task ids and back, skipping playground rows", () => {
    expect(toTaskId("2.3")).toBe("film:2.3");
    expect(lessonIdsFromTasks(["film:2.3", "html-headings:1", "film:2.3", "film:bad", "film:11.9"])).toEqual(["2.3", "11.9"]);
  });

  it("validates POST bodies", () => {
    expect(parseProgressBody(null)).toBeNull();
    expect(parseProgressBody({ ids: "1.1" })).toBeNull();
    expect(parseProgressBody({ ids: ["x"] })).toBeNull();
    expect(parseProgressBody({ ids: ["1.1", "1.1", "2.2", "nope"] })).toEqual({ ids: ["1.1", "2.2"], done: true });
    expect(parseProgressBody({ ids: ["1.1"], done: false })).toEqual({ ids: ["1.1"], done: false });
    expect(parseProgressBody({ ids: Array.from({ length: 300 }, (_, i) => `${i % 12}.${i % 90}`) })!.ids.length).toBeLessThanOrEqual(200);
  });
});
