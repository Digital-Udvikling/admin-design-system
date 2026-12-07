export interface Story {
  id: string;
  title: string;
  name: string;
}

export interface DocsPage {
  /** Collection id: `components/forms/selects`. */
  id: string;
  title: string;
  /** Story title, or title prefix, of the page. */
  prefix: string;
  /** Site path relative to the base: `components/forms/selects/`. */
  path: string;
}

export function storybookStatic(): string;
export function storyPrefix(id: string, title: string): string;
export function isUnder(story: { title: string }, prefix: string): boolean;
export function readStories(): Story[] | null;
export function docsPages(): DocsPage[];
