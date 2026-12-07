// Docgen middleware, registered in main.ts. It runs in Storybook's docgen worker, so it is plain
// JavaScript and takes no closures from the config.
//
// Docgen gives every type that isn't a primitive, an enum or an array the name "other", and the
// Controls panel then offers a JSON editor ("Set object"). This picks the control from the type as
// TypeScript prints it. A story's own `argTypes` still override the result.

/** Props that take an element, a ref or class overrides: listed, with no control. */
const INERT_NAMES = new Set(["className", "classNames", "style", "render"]);
const INERT_TYPE =
  /^(IconProp$|RenderElement$|ReactElement\b|Ref(Object)?<|ComponentRenderFn<|\w*EventHandler<|\w+Handle<)/;

/** Split a printed union on its top-level `|`. */
function unionMembers(summary) {
  const members = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < summary.length; i++) {
    const char = summary[i];
    if ("<({[".includes(char)) depth++;
    // The `>` of an arrow closes nothing.
    else if (")}]".includes(char) || (char === ">" && summary[i - 1] !== "=")) depth--;
    else if (char === "|" && depth === 0) {
      members.push(summary.slice(start, i).trim());
      start = i + 1;
    }
  }
  members.push(summary.slice(start).trim());
  return members.filter((member) => member && member !== "undefined" && member !== "null");
}

/** The control for an "other" type, or `undefined` to keep the JSON editor. */
function controlFor(name, summary) {
  if (INERT_NAMES.has(name)) return { disable: true };
  const members = unionMembers(summary);
  // A node is edited as its text; a story that passes an element turns the control off
  // (preview.tsx).
  if (members.includes("ReactNode")) return { type: "text" };
  if (members.some((member) => member === "string" || member.startsWith("`"))) {
    return { type: "text" };
  }
  if (members.includes("number")) return { type: "number" };
  if (members.includes("boolean")) return { type: "boolean" };
  if (members.some((member) => INERT_TYPE.test(member) || member.includes("=>"))) {
    return { disable: true };
  }
  return undefined;
}

/** Sets the controls, then lists the props that have none after the ones that do. */
function refine(argTypes) {
  const active = [];
  const inert = [];
  for (const [name, argType] of Object.entries(argTypes)) {
    const summary = argType.table?.type?.summary ?? "";
    const control = argType.type?.name === "other" ? controlFor(name, summary) : undefined;
    const refined = control ? { ...argType, control } : argType;
    // An icon keeps its place: its story gives it a picker (controls.ts).
    const hasControl =
      summary === "IconProp" || (!control?.disable && argType.type?.name !== "function");
    (hasControl ? active : inert).push([name, refined]);
  }
  return Object.fromEntries([...active, ...inert]);
}

export function createDocgenProvider() {
  return (nextDocgen) => async (input) => {
    const payload = await nextDocgen(input);
    if (!payload) return payload;
    return {
      ...payload,
      ...(payload.argTypes && { argTypes: refine(payload.argTypes) }),
      ...(payload.subcomponents && {
        subcomponents: Object.fromEntries(
          Object.entries(payload.subcomponents).map(([name, subcomponent]) => [
            name,
            subcomponent.argTypes
              ? { ...subcomponent, argTypes: refine(subcomponent.argTypes) }
              : subcomponent,
          ]),
        ),
      }),
    };
  };
}
