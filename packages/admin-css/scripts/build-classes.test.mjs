import { describe, expect, test } from "vitest";
import { classNames } from "./build-classes.mjs";

describe("classNames", () => {
  test("lists each class in a selector once, sorted", () => {
    const css = ".btn, .btn-primary:hover { color: red } .card > .btn { margin: 0 }";
    expect(classNames(css)).toEqual(["btn", "btn-primary", "card"]);
  });

  test("resolves the escapes of utility names", () => {
    const css = ".sm\\:grid-cols-2 { } .w-1\\/2 { } .p-0\\.5 { } .hover\\:bg-primary:hover { }";
    expect(classNames(css)).toEqual(["hover:bg-primary", "p-0.5", "sm:grid-cols-2", "w-1/2"]);
  });

  test("reads rules nested in at-rules and inside :is() and :has()", () => {
    const css =
      "@layer components { @media (min-width: 40rem) { .table :where(td).table-empty { } } } .field:has(> .input) { }";
    expect(classNames(css)).toEqual(["field", "input", "table", "table-empty"]);
  });

  test("takes no class from a value, a string, a number or a keyframe", () => {
    const css = `
      .font { src: url(./fonts/plex.woff2); margin: 0.5rem .25rem }
      a[href$=".pdf"] { content: ".note" }
      @keyframes spin { from { opacity: 0 } 50.5% { opacity: .5 } to { opacity: 1 } }`;
    expect(classNames(css)).toEqual(["font"]);
  });
});
