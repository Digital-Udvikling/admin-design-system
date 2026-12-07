import { IconChartBar, IconLayoutGrid, IconList } from "@tabler/icons-react";
import { expect, fn, waitFor } from "storybook/test";
import preview from "../.storybook/preview";
import { Tabs } from "./Tabs";

const meta = preview.meta({
  title: "Components/Tabs",
  component: Tabs,
  subcomponents: { "Tabs.List": Tabs.List, "Tabs.Tab": Tabs.Tab, "Tabs.Panel": Tabs.Panel },
  args: { defaultValue: "overview", onValueChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["bordered", "boxed"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List aria-label="Section">
        <Tabs.Tab value="overview" icon={IconLayoutGrid}>
          Overview
        </Tabs.Tab>
        <Tabs.Tab value="activity" icon={IconList}>
          Activity
        </Tabs.Tab>
        <Tabs.Tab value="settings" icon={IconChartBar}>
          Settings
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Overview content.</Tabs.Panel>
      <Tabs.Panel value="activity">Activity content.</Tabs.Panel>
      <Tabs.Panel value="settings">Settings content.</Tabs.Panel>
    </Tabs>
  ),
});

export const Default = meta.story();

export const ArrowKeysMoveFocusAcrossTabs = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const overview = canvas.getByRole("tab", { name: "Overview" });
    const activity = canvas.getByRole("tab", { name: "Activity" });
    const settings = canvas.getByRole("tab", { name: "Settings" });

    // One tab stop for the whole list: the selected tab.
    await userEvent.tab();
    await expect(overview).toHaveFocus();
    await expect(overview).toHaveAttribute("aria-selected", "true");

    await userEvent.keyboard("{ArrowRight}");
    await expect(activity).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    // Wraps from the last tab to the first.
    await expect(overview).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(settings).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect(overview).toHaveFocus();

    // Moving focus does not select; Enter does.
    await expect(overview).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowRight}{Enter}");
    await expect(activity).toHaveAttribute("aria-selected", "true");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("activity", expect.anything());
  },
});

export const OnlyTheSelectedPanelIsShown = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tabpanel", { name: "Overview" })).toBeVisible();
    await expect(canvas.queryByText("Activity content.")).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("tab", { name: "Activity" }));
    await waitFor(() => expect(canvas.getByText("Activity content.")).toBeVisible());
    await waitFor(() => expect(canvas.queryByText("Overview content.")).not.toBeInTheDocument());
    await expect(canvas.getByRole("tabpanel", { name: "Activity" })).toBeVisible();
  },
});

export const WrapKeepsEachTabOnOneLine = meta.story({
  args: { wrap: true },
  render: (args) => (
    <div style={{ width: "14rem" }}>
      <Tabs {...args}>
        <Tabs.List aria-label="Section">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="activity">Recent activity</Tabs.Tab>
          <Tabs.Tab value="settings">Settings</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">Overview content.</Tabs.Panel>
      </Tabs>
    </div>
  ),
  play: async ({ canvas }) => {
    const tabs = canvas.getAllByRole("tab");
    const tops = new Set(tabs.map((tab) => Math.round(tab.getBoundingClientRect().top)));
    // The list wraps onto more than one row, and no label breaks inside its tab.
    await expect(tops.size).toBeGreaterThan(1);
    const heights = new Set(tabs.map((tab) => Math.round(tab.getBoundingClientRect().height)));
    await expect(heights.size).toBe(1);
  },
});
