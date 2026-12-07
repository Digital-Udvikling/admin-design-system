import addonA11y from "@storybook/addon-a11y";
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes";
import { definePreview } from "@storybook/react-vite";
import { AdminRoot } from "../src/AdminRoot";
import "../../admin-css/src/admin.css?scoped";

function isReactValue(value: unknown): boolean {
  if (typeof value === "function") return true;
  if (Array.isArray(value)) return value.some(isReactValue);
  return typeof value === "object" && value !== null && "$$typeof" in value;
}

export default definePreview({
  addons: [addonA11y(), addonThemes()],
  parameters: {
    // AdminRoot paints the canvas edge to edge; `padded` below adds the gutter.
    layout: "fullscreen",
    padded: true,
    a11y: { test: "error" },
    // The Controls panel shows each prop's description and default beside its control.
    controls: { expanded: true },
  },
  argTypesEnhancers: [
    // An arg holding an element or a component can't be edited as text or JSON, so it gets no
    // control unless the story declares one.
    ({ argTypes, initialArgs }) => {
      const enhanced = { ...argTypes };
      for (const [name, value] of Object.entries(initialArgs)) {
        if (argTypes[name]?.control === undefined && isReactValue(value)) {
          enhanced[name] = { ...argTypes[name], name, control: { disable: true } };
        }
      }
      return enhanced;
    },
  ],
  decorators: [
    (Story, { globals, parameters }) => (
      <AdminRoot
        theme={globals.theme === "dark" ? "dark" : "light"}
        style={{ minHeight: "100vh", padding: parameters.padded ? "1rem" : undefined }}
      >
        <Story />
      </AdminRoot>
    ),
    // Registers the toolbar's theme switch; the story tests pin it per Vitest project. The
    // tokens follow `data-theme` on AdminRoot.
    withThemeByDataAttribute({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
});
