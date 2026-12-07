import { describe, expect, it } from "vitest";

// Every component module and hook has a story file beside it; the story tests are the only
// place its behavior runs in a real browser with the CSS loaded.

const files = Object.keys(import.meta.glob("./*.{ts,tsx}")).map((path) => path.slice(2));

const storied = new Set(
  files.filter((file) => file.endsWith(".stories.tsx")).map((file) => file.split(".")[0]),
);

// `Button.tsx` and `useHotkey.ts`, not `Button.client.tsx`, `Button.test.tsx` or `cn.ts`.
const subjects = files
  .filter((file) => /^([A-Z]\w*\.tsx|use[A-Z]\w*\.tsx?)$/.test(file))
  .map((file) => file.split(".")[0]);

describe("stories", () => {
  it.each(subjects)("%s has a stories file", (name) => {
    expect(storied.has(name), `add src/${name}.stories.tsx`).toBe(true);
  });

  it("every stories file belongs to a component or hook", () => {
    expect([...storied].filter((name) => !subjects.includes(name))).toEqual([]);
  });
});
