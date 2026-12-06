export interface AdminScopedOptions {
  /** Cascade layer to put the bundle in; unlayered when omitted. */
  layer?: string;
  /** False drops the `@font-face` rules, for a host that registers the faces itself. */
  fontFaces?: boolean;
}

// A Vite plugin, spelled structurally: admin-css doesn't depend on Vite.
export default function adminScopedPlugin(options?: AdminScopedOptions): {
  name: string;
  enforce: "pre";
  transform: {
    filter: { id: RegExp };
    handler(code: string, id: string): { code: string; map: null } | null;
  };
};
