// Provided by plugins/storybook.mjs.
declare module "virtual:storybook" {
  /** Every story in sidebar order; null when Storybook hasn't been built. */
  export const stories: { id: string; title: string; name: string }[] | null;
  /** Storybook's root URL: under the site base in a build, `pnpm storybook` in dev. */
  export const href: string;
}
