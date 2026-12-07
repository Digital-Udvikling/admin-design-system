// Docgen middleware, registered in main.ts. It runs in Storybook's docgen worker, so it is plain
// JavaScript and takes no closures from the config.
//
// It adjusts the arg types docgen extracts before the Controls panel reads them:
// - Docgen names every type that isn't a primitive, an enum or an array "other", and the panel
//   then offers a JSON editor ("Set object"). The control comes from the type as TypeScript
//   prints it.
// - An enum of up to four values is a row of radios, a longer one a select.
// - A default the JSDoc states in prose (Default `"md"`.) moves to the Default column.
// - Props inherited from Base UI sit under their own heading, after admin's.
// A story's own `argTypes` still override the result.

/** Props that take an element, a ref or class overrides: listed, with no control. */
const INERT_NAMES = new Set(["className", "classNames", "style", "render"]);
const INERT_TYPE =
  /^(IconProp$|RenderElement$|ReactElement\b|Ref(Object)?<|ComponentRenderFn<|\w*EventHandler<|\w+Handle<)/;

/** A whole sentence that only states the default. */
const PROSE_DEFAULT = /(^|[.;]\s+)Default:?\s+(`[^`]+`|"[^"]+")\.(\s+|$)/;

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

/** The control for a prop, or `undefined` to keep the one Storybook infers. */
function controlFor(name, argType) {
  const type = argType.type?.name;
  if (type === "enum") {
    return { type: argType.type.value.length <= 4 ? "inline-radio" : "select" };
  }
  if (type !== "other") return undefined;
  if (INERT_NAMES.has(name)) return { disable: true };
  const members = unionMembers(argType.table?.type?.summary ?? "");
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

/** Moves a default stated in the description to the Default column, unless docgen found one. */
function withProseDefault(argType) {
  if (argType.table?.defaultValue) return argType;
  const match = argType.description?.match(PROSE_DEFAULT);
  if (!match) return argType;
  const [sentence, before, value] = match;
  return {
    ...argType,
    description: argType.description.replace(sentence, before).trim(),
    table: { ...argType.table, defaultValue: { summary: value.replace(/^`|`$/g, "") } },
  };
}

/** Whether the prop is declared in Base UI's types. `prop` is the component metadata's entry. */
function isBaseUiProp(prop) {
  return prop?.parent?.fileName?.includes("/@base-ui/react/") ?? false;
}

/** Refines each arg type, then lists the props that have no control after the ones that do. */
function refine(argTypes, props = {}) {
  const active = [];
  const inert = [];
  for (const [name, argType] of Object.entries(argTypes)) {
    const control = controlFor(name, argType);
    let refined = withProseDefault(argType);
    if (control) refined = { ...refined, control };
    if (isBaseUiProp(props[name])) {
      refined = { ...refined, table: { ...refined.table, category: "Base UI" } };
    }
    // An icon keeps its place: its story gives it a picker (controls.ts).
    const hasControl =
      argType.table?.type?.summary === "IconProp" ||
      (!control?.disable && argType.type?.name !== "function");
    (hasControl ? active : inert).push([name, refined]);
  }
  return Object.fromEntries([...active, ...inert]);
}

function refineComponent(component) {
  return component.argTypes
    ? { ...component, argTypes: refine(component.argTypes, component.reactComponentMeta?.props) }
    : component;
}

export function createDocgenProvider() {
  return (nextDocgen) => async (input) => {
    const payload = await nextDocgen(input);
    if (!payload) return payload;
    return {
      ...refineComponent(payload),
      ...(payload.subcomponents && {
        subcomponents: Object.fromEntries(
          Object.entries(payload.subcomponents).map(([name, subcomponent]) => [
            name,
            refineComponent(subcomponent),
          ]),
        ),
      }),
    };
  };
}
