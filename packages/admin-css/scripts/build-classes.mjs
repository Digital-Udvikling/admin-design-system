// Writes dist/classes.json: every class name the component and utilities bundles define, so a
// consumer can check its own markup against the version it uses (see the skill's
// check-classes script). Derived from the built CSS, which is what the consumer loads.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

/**
 * The class names in the selectors of `css`, sorted, with escapes resolved
 * (`sm\:grid-cols-2` is `sm:grid-cols-2`).
 *
 * @param {string} css
 * @returns {string[]}
 */
export function classNames(css) {
  const names = new Set();
  postcss.parse(css).walkRules((rule) => {
    // A quoted attribute value can hold a dot: [href$=".pdf"].
    const selector = rule.selector.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""');
    for (const [, name] of selector.matchAll(/\.(-?[_a-zA-Z](?:[\w-]|\\.)*)/g)) {
      names.add(name.replace(/\\(.)/g, "$1"));
    }
  });
  return [...names].sort();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = new URL("../", import.meta.url);
  const read = (file) => readFileSync(new URL(file, root), "utf8");
  const list = {
    version: JSON.parse(read("package.json")).version,
    components: classNames(read("dist/admin.css")),
    utilities: classNames(read("dist/admin.utilities.css")),
  };
  writeFileSync(new URL("dist/classes.json", root), `${JSON.stringify(list, null, 1)}\n`);
  console.log(
    `classes.json: ${list.components.length} component classes, ${list.utilities.length} utilities`,
  );
}
