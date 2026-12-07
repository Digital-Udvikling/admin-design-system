/**
 * Vite plugin: turns `src/admin.css?scoped`, once `@tailwindcss/vite` compiles it, into the scoped
 * `_ao-` bundle, so the docs and Storybook hot-reload from source instead of dist.
 */
import { wrap } from "./wrap-scoped.mjs";

const SCOPED_QUERY = /[?&]scoped\b/;

/**
 * @param {object} [options]
 * @param {string} [options.layer] Cascade layer to put the bundle in; unlayered when omitted.
 * @param {boolean} [options.fontFaces] False drops the `@font-face` rules, for a host that
 *   registers the faces itself. Default true.
 * @returns {import("vite").Plugin}
 */
export default function adminScopedPlugin({ layer, fontFaces = true } = {}) {
  return {
    name: "admin-scoped",
    // `pre`, listed after `@tailwindcss/vite` (also `pre`), so it wraps Tailwind's
    // output before Astro's dev server caches the CSS it inlines into the page.
    // Normal order ran after that cache: dev pages painted the unwrapped bundle,
    // and React previews stayed unstyled until Vite's client swapped the sheet.
    enforce: "pre",
    transform: {
      filter: { id: SCOPED_QUERY },
      handler(code, id) {
        if (!id.split("?")[0].endsWith(".css")) return null;
        const css = wrap(fontFaces ? code : code.replace(/@font-face\s*\{[^}]*\}/g, ""));
        return { code: layer ? `@layer ${layer} {\n${css}\n}\n` : css, map: null };
      },
    },
  };
}
