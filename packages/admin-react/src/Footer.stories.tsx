import { expect } from "storybook/test";
import preview from "../.storybook/preview";
import { trustedInput } from "../.storybook/trusted";
import { Footer } from "./Footer";

const meta = preview.meta({
  title: "Modules/App shell/Footer",
  component: Footer,
  subcomponents: {
    "Footer.Links": Footer.Links,
    "Footer.Link": Footer.Link,
    "Footer.Meta": Footer.Meta,
  },
  parameters: { padded: false },
  render: (args) => (
    <Footer {...args}>
      <Footer.Meta>© 2026 Acme A/S</Footer.Meta>
      <Footer.Links>
        <Footer.Link href="#docs">Docs</Footer.Link>
        <Footer.Link href="#status">Status</Footer.Link>
        <Footer.Link href="#support">Support</Footer.Link>
      </Footer.Links>
    </Footer>
  ),
});

export const Default = meta.story();

export const MetaAndLinksSitOnOppositeEdges = meta.story({
  play: async ({ canvas }) => {
    const footer = canvas.getByRole("contentinfo");
    const box = footer.getBoundingClientRect();
    const metaBox = canvas.getByText(/Acme/).getBoundingClientRect();
    const linksBox = canvas.getByRole("link", { name: "Support" }).getBoundingClientRect();
    await expect(box.width).toBe(window.innerWidth);
    await expect(metaBox.left).toBeLessThan(box.left + 32);
    await expect(linksBox.right).toBeGreaterThan(box.right - 32);
    const centre = (r: DOMRect) => r.top + r.height / 2;
    await expect(Math.abs(centre(metaBox) - centre(linksBox))).toBeLessThan(4);
    await expect(getComputedStyle(footer).borderTopWidth).toBe("2px");
  },
});

export const LinkUnderlinesOnHover = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Docs" });
    await expect(getComputedStyle(link).textDecorationLine).toBe("none");
    const keys = await trustedInput();
    if (!keys) return;
    await keys.hover(link);
    await expect(getComputedStyle(link).textDecorationLine).toBe("underline");
    await keys.unhover(link);
  },
});

export const WrapsOnANarrowRow = meta.story({
  args: { style: { width: "12rem" } },
  render: (args) => (
    <Footer {...args}>
      <Footer.Meta>© 2026 Acme A/S, all rights reserved</Footer.Meta>
      <Footer.Links>
        <Footer.Link href="#docs">Docs</Footer.Link>
        <Footer.Link href="#status">Status</Footer.Link>
        <Footer.Link href="#support">Support</Footer.Link>
      </Footer.Links>
    </Footer>
  ),
  play: async ({ canvas }) => {
    const metaBox = canvas.getByText(/Acme/).getBoundingClientRect();
    const linksBox = canvas.getByRole("link", { name: "Docs" }).getBoundingClientRect();
    await expect(linksBox.top).toBeGreaterThanOrEqual(metaBox.bottom - 1);
  },
});
