import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { CodeBlock } from "./CodeBlock";

const json = `{
  "status": "ok",
  "uptime": 384721,
  "version": "0.10.0"
}`;

const log = `2026-05-28T08:14:02.331Z INFO  worker.dispatch  job=q-2104 attempt=1 status=accepted
2026-05-28T08:14:02.422Z WARN  worker.dispatch  job=q-2104 row 1842 missing field "owner_email" — defaulting to operations@example.com
2026-05-28T08:14:03.090Z ERROR worker.dispatch  job=q-2105 attempt=1 status=failed reason="connection refused on db-primary.internal:5432" backoff=2s
2026-05-28T08:14:05.094Z INFO  worker.dispatch  job=q-2105 attempt=2 status=accepted
2026-05-28T08:14:05.201Z INFO  worker.dispatch  job=q-2105 attempt=2 status=completed duration=107ms`;

const meta = preview.meta({
  title: "Components/Code blocks/CodeBlock",
  component: CodeBlock,
  args: { children: json },
});

export const Default = meta.story();

export const WrapsByDefault = meta.story({
  args: { children: log, style: { maxWidth: 480 } },
  play: async ({ canvasElement }) => {
    const pre = canvasElement.querySelector("pre")!;
    await expect(getComputedStyle(pre).whiteSpace).toBe("pre-wrap");
    await expect(pre.scrollWidth).toBeLessThanOrEqual(pre.clientWidth);
  },
});

export const NowrapScrolls = meta.story({
  args: { nowrap: true, children: log, style: { maxWidth: 480, maxHeight: 80 } },
  play: async ({ canvasElement, userEvent }) => {
    const pre = canvasElement.querySelector("pre")!;
    await expect(getComputedStyle(pre).whiteSpace).toBe("pre");
    await expect(pre.scrollWidth).toBeGreaterThan(pre.clientWidth);
    await expect(pre.scrollHeight).toBeGreaterThan(pre.clientHeight);
    // The overflow stays inside the block.
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      document.documentElement.clientWidth,
    );
    await expect(pre.getBoundingClientRect().width).toBeLessThanOrEqual(480);
    await userEvent.tab();
    await expect(pre).toHaveFocus();
    await expect(pre.matches(":focus-visible")).toBe(true);
    pre.scrollLeft = 100;
    await expect(pre.scrollLeft).toBeGreaterThan(0);
  },
});
