import { useState } from "react";
import { expect, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Input } from "./Input";
import { Kbd } from "./Kbd";
import { useHotkey } from "./useHotkey";

interface HotkeyDemoProps {
  keys: string;
  enabled?: boolean;
}

function HotkeyDemo({ keys, enabled = true }: HotkeyDemoProps) {
  const [count, setCount] = useState(0);
  useHotkey(keys, () => setCount((n) => n + 1), { enabled });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", maxWidth: "20rem" }}>
      <p>
        Press <Kbd keys={keys} /> to fire the handler.
      </p>
      <Input aria-label="Notes" />
      <output aria-label="Fired">{count}</output>
    </div>
  );
}

const meta = preview.meta({
  title: "Basics/Conventions/useHotkey",
  component: HotkeyDemo,
  args: { keys: "mod+s" },
  argTypes: { enabled: { control: "boolean" } },
});

export const Default = meta.story();

export const ModFiresTheChord = meta.story({
  play: async ({ canvas, userEvent }) => {
    // `mod` is Ctrl off Apple platforms, so the chip reads Ctrl.
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    await expect(canvas.getByText(apple ? "⌘" : "Ctrl")).toBeInTheDocument();

    await userEvent.keyboard(apple ? "{Meta>}s{/Meta}" : "{Control>}s{/Control}");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("1");
    // The bare key is a different chord.
    await userEvent.keyboard("s");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("1");
  },
});

export const RealKeyPressPreventsTheBrowserDefault = meta.story({
  play: async ({ canvas }) => {
    const keys = await trustedInput();
    if (!keys) return;
    let defaultPrevented = false;
    const probe = (event: KeyboardEvent) => {
      // Runs after the registry's window listener, which is registered first.
      defaultPrevented = event.defaultPrevented;
    };
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    document.addEventListener("keydown", probe);
    window.addEventListener("keydown", probe);
    try {
      await keys.keyboard(apple ? "{Meta>}s{/Meta}" : "{Control>}s{/Control}");
    } finally {
      document.removeEventListener("keydown", probe);
      window.removeEventListener("keydown", probe);
    }
    await waitFor(() => expect(canvas.getByLabelText("Fired")).toHaveTextContent("1"));
    // The browser's own "save page" never opens over the app's handler.
    await expect(defaultPrevented).toBe(true);
  },
});

export const BareKeyIgnoredWhileTyping = meta.story({
  args: { keys: "?" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard("?");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("1");

    const input = canvas.getByRole("textbox", { name: "Notes" });
    await userEvent.click(input);
    await userEvent.keyboard("?");
    // The character was typed, and the shortcut stayed quiet.
    await expect(input).toHaveValue("?");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("1");
  },
});

export const ModifiedChordFiresWhileTyping = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Notes" });
    await userEvent.click(input);
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    await userEvent.keyboard(apple ? "{Meta>}s{/Meta}" : "{Control>}s{/Control}");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("1");
  },
});

export const DisabledDoesNotFire = meta.story({
  args: { enabled: false },
  play: async ({ canvas, userEvent }) => {
    const apple = /Mac|iPhone|iPad/.test(navigator.platform);
    await userEvent.keyboard(apple ? "{Meta>}s{/Meta}" : "{Control>}s{/Control}");
    await expect(canvas.getByLabelText("Fired")).toHaveTextContent("0");
  },
});
