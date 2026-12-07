import { href, stories } from "virtual:storybook";
import { isUnder, storyPrefix } from "../scripts/lib/storybook.mjs";

/** Storybook's root URL, or undefined when it hasn't been built. */
export const storybookHref: string | undefined = stories ? href : undefined;

/**
 * Link to the first story of a docs page, or undefined when it has none.
 *
 * @param id Collection id of the page: `components/forms/selects`.
 */
export function storyHref(id: string, title: string): string | undefined {
  const prefix = storyPrefix(id, title);
  const story = stories?.find((s) => isUnder(s, prefix));
  return story && `${href}?path=/story/${story.id}`;
}
