import {
  IconAlertTriangle,
  IconArrowRight,
  IconCheck,
  IconInfoCircle,
  IconPlus,
  IconSearch,
  IconX,
} from "@tabler/icons-react";

const ICONS = {
  none: undefined,
  plus: IconPlus,
  search: IconSearch,
  check: IconCheck,
  x: IconX,
  "arrow-right": IconArrowRight,
  "info-circle": IconInfoCircle,
  "alert-triangle": IconAlertTriangle,
};

/**
 * `argTypes` entry for an `IconProp`: a picker over a few Tabler icons. A component reference
 * can't cross from the Controls panel to the canvas, so the control holds a name and `mapping`
 * resolves it. Docgen can't supply the mapping, so each story with an icon prop declares it.
 */
export const iconControl = {
  control: "select",
  options: Object.keys(ICONS),
  mapping: ICONS,
} as const;

/**
 * `argTypes` for props a story's `render` sets itself: they stay listed, with no control, because
 * editing them would change nothing on the canvas.
 */
export function setByRender<const K extends string>(...props: K[]) {
  return Object.fromEntries(props.map((prop) => [prop, { control: false }])) as Record<
    K,
    { control: false }
  >;
}
