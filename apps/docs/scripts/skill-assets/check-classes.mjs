#!/usr/bin/env node
// Finds class names in templates that no stylesheet defines: a utility off the bundle's scale,
// a component class that was renamed, a typo. No dependencies. See `--help`.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";

const HELP = `Usage: node check-classes.mjs --classes <classes.json> [options] <file or dir>...

Reads every class="…" and className="…" in the given templates and reports each class
name that is in neither @aortl/admin-css's class list nor a stylesheet of your own. Exits 1
when it finds one.

<classes.json> ships with @aortl/admin-css (dist/classes.json), so it matches the version
of the stylesheets beside it. It lists the component classes and the utilities bundle.

Options:
  --classes <file>     the class list of the @aortl/admin-css version in use (required)
  --also <file.css>    a stylesheet of your own whose classes count as known; repeatable
  --allow <pattern>    a class to accept, * for any run of characters; repeatable
                       (--allow ti --allow 'ti-*' for the Tabler webfont)
  --ext <list>         file extensions read in a directory
                       (default html,htm,jinja,j2,njk,twig,erb,astro,jsx,tsx,vue)
  -h, --help

A value the template language writes ({{ … }}, \${…}, <%= … %>) is skipped with any name
it is glued to: alert-{{ level }} is not checked. Names inside {% if %} … {% endif %} are,
unless the statement sits in the middle of one.`;

const { values: opts, positionals: targets } = parseArgs({
  allowPositionals: true,
  options: {
    classes: { type: "string" },
    also: { type: "string", multiple: true, default: [] },
    allow: { type: "string", multiple: true, default: [] },
    ext: { type: "string", default: "html,htm,jinja,j2,njk,twig,erb,astro,jsx,tsx,vue" },
    help: { type: "boolean", short: "h" },
  },
});

function fail(message) {
  console.error(`check-classes: ${message}`);
  process.exit(2);
}

if (opts.help) {
  console.log(HELP);
  process.exit(0);
}
if (opts.classes === undefined) fail(`--classes is required\n\n${HELP}`);
if (targets.length === 0) fail(`no files or directories given\n\n${HELP}`);

/** The class names a stylesheet's selectors use. */
function classesIn(css) {
  const bare = css
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/url\([^)]*\)/g, " ")
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, " ");
  const names = new Set();
  for (const [, name] of bare.matchAll(/\.(-?[_a-zA-Z](?:[\w-]|\\.)*)/g)) {
    names.add(name.replace(/\\(.)/g, "$1"));
  }
  return names;
}

const known = new Set();
try {
  const list = JSON.parse(readFileSync(resolve(opts.classes), "utf8"));
  for (const name of [...(list.components ?? []), ...(list.utilities ?? [])]) known.add(name);
} catch (e) {
  fail(`cannot read ${opts.classes}: ${e instanceof Error ? e.message : e}`);
}
if (known.size === 0) fail(`${opts.classes} lists no classes`);
for (const file of opts.also) {
  if (!existsSync(file)) fail(`--also ${file} does not exist`);
  for (const name of classesIn(readFileSync(file, "utf8"))) known.add(name);
}
const allowed = opts.allow.map(
  (pattern) =>
    new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`),
);
const accepted = (name) => known.has(name) || allowed.some((re) => re.test(name));

const extensions = new Set(opts.ext.split(",").map((e) => `.${e.trim().replace(/^\./, "")}`));
const SKIPPED_DIRS = new Set(["node_modules", ".git", "dist", "build", ".venv", "vendor"]);

function filesUnder(path) {
  if (!existsSync(path)) fail(`${path} does not exist`);
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return SKIPPED_DIRS.has(entry.name) ? [] : filesUnder(join(path, entry.name));
    }
    return extensions.has(extname(entry.name)) ? [join(path, entry.name)] : [];
  });
}

// What a template language puts in the attribute. A value it writes ({{ … }}) is replaced by
// VALUE, so a name glued to it (alert-{{ level }}) is known to be incomplete. A statement
// ({% if %}) is replaced by STATEMENT: the names around it are written out in full, unless
// the statement sits inside one (btn-{% if primary %}primary{% endif %}).
const VALUES = /\{\{[\s\S]*?\}\}|<%=[\s\S]*?%>|\$\{[^}]*\}/g;
const STATEMENTS = /\{%[\s\S]*?%\}|\{#[\s\S]*?#\}|<%[\s\S]*?%>/g;
const VALUE = "\u0000";
const STATEMENT = "\u0001";
const ATTRIBUTE = /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

/**
 * The class names written out in `source`, each with its 1-based line.
 *
 * @param {string} source
 * @returns {{ name: string; line: number }[]}
 */
function classNames(source) {
  // Marked before the attributes are matched: a template tag may hold the quote that would
  // end one. Line breaks inside a tag are kept, so the line numbers stay right.
  const mark = (marker) => (tag) => marker + "\n".repeat(tag.split("\n").length - 1);
  const marked = source.replace(VALUES, mark(VALUE)).replace(STATEMENTS, mark(STATEMENT));
  const found = [];
  for (const match of marked.matchAll(ATTRIBUTE)) {
    const line = marked.slice(0, match.index).split("\n").length;
    for (const token of (match[1] ?? match[2]).split(/\s+/)) {
      if (token.includes(VALUE)) continue;
      const pieces = token.split(STATEMENT).filter((piece) => piece !== "");
      if (pieces.length === 1) found.push({ name: pieces[0], line });
    }
  }
  return found;
}

const unknown = [];
let checked = 0;
for (const file of targets.flatMap((target) => filesUnder(resolve(target)))) {
  for (const { name, line } of classNames(readFileSync(file, "utf8"))) {
    checked++;
    if (!accepted(name)) unknown.push({ file: relative(process.cwd(), file), line, name });
  }
}

if (unknown.length === 0) {
  console.log(`check-classes: ${checked} class names, all known`);
  process.exit(0);
}
for (const { file, line, name } of unknown) console.log(`${file}:${line}  ${name}`);
const names = new Set(unknown.map((u) => u.name));
console.error(
  `check-classes: ${names.size} unknown class ${names.size === 1 ? "name" : "names"} in ${unknown.length} ${unknown.length === 1 ? "place" : "places"}. ` +
    "A utility may be off the bundle's scale, a component class misspelt, or the class your own: name its stylesheet with --also.",
);
process.exit(1);
