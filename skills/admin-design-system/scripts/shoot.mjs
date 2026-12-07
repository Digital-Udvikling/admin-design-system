#!/usr/bin/env node
// Screenshots rendered pages of your own app with headless Chromium, at several widths and in
// both themes, so a page can be looked at before it is handed back. No dependencies. See `--help`.

import { execFile, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { basename, dirname, extname, join, normalize, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const HELP = `Usage: node shoot.mjs <page.html>... [options]

Screenshots each page at every width and theme and prints the PNG paths. A page is a file
of rendered HTML: save a response from your test client or dev server, then shoot it. The
pages are served from a local port, so links to stylesheets resolve: absolute ones through
--mount, relative ones against the page's own directory.

Options:
  --mount <url=dir>    serve URL paths under <url> from <dir>; repeatable
                       (--mount /static=app/static)
  --width <list>       viewport widths in px (default 390,1360)
  --theme <list>       light, dark or both: sets data-theme on <html> (default light,dark)
  --height <px>        viewport height; the page is not scrolled (default 1400)
  --popover <id>       open the popover or dialog with this id before the shot; repeatable
  --scroll <sel=x>     scroll the first match of a selector to x px sideways; repeatable
  --wait <ms>          time for transitions and scripts to finish (default 1500)
  --out <dir>          where the PNGs go (default ./shots)
  --no-sandbox         pass --no-sandbox to Chromium, for containers that need it
  -h, --help

Needs Chromium or Chrome: set CHROME_PATH, or have chromium / google-chrome on PATH.

Look at each PNG for: text cut off or wrapped a word per line, a table wider than its
container, two things that read as the same status, a form field far wider than its
value, and anything unreadable in the dark theme.`;

const { values: opts, positionals: pages } = parseArgs({
  allowPositionals: true,
  options: {
    mount: { type: "string", multiple: true, default: [] },
    width: { type: "string", default: "390,1360" },
    theme: { type: "string", default: "light,dark" },
    height: { type: "string", default: "1400" },
    popover: { type: "string", multiple: true, default: [] },
    scroll: { type: "string", multiple: true, default: [] },
    wait: { type: "string", default: "1500" },
    out: { type: "string", default: "shots" },
    "no-sandbox": { type: "boolean", default: false },
    help: { type: "boolean", short: "h" },
  },
});

function fail(message) {
  console.error(`shoot: ${message}`);
  process.exit(1);
}

if (opts.help) {
  console.log(HELP);
  process.exit(0);
}
if (pages.length === 0) fail(`no pages given\n\n${HELP}`);

const numbers = (value, name) => {
  const list = value.split(",").map((part) => Number(part.trim()));
  if (list.length === 0 || list.some((n) => !(n > 0))) fail(`--${name} takes positive numbers`);
  return list;
};
const widths = numbers(opts.width, "width");
const height = numbers(opts.height, "height")[0];
const wait = Number(opts.wait);
if (!(wait >= 0)) fail("--wait takes a number of milliseconds");
const themes = opts.theme.split(",").map((t) => t.trim());
if (themes.some((t) => t !== "light" && t !== "dark")) fail("--theme takes light, dark or both");

const pair = (value, name) => {
  const at = value.lastIndexOf("=");
  if (at < 1) fail(`--${name} takes <key>=<value>, got ${value}`);
  return [value.slice(0, at), value.slice(at + 1)];
};
const mounts = opts.mount
  .map((m) => pair(m, "mount"))
  .map(([url, dir]) => [url.endsWith("/") ? url : `${url}/`, resolve(dir)])
  // The longest prefix wins, so /static/vendor can be mounted beside /static.
  .sort((a, b) => b[0].length - a[0].length);
for (const [, dir] of mounts) if (!existsSync(dir)) fail(`--mount directory ${dir} does not exist`);
const scrolls = opts.scroll.map((s) => pair(s, "scroll")).map(([sel, x]) => [sel, Number(x)]);
if (scrolls.some(([, x]) => !Number.isFinite(x))) fail("--scroll takes <selector>=<px>");

const files = pages.map((page) => resolve(page));
for (const file of files) if (!existsSync(file)) fail(`${file} does not exist`);

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (existsSync(mac)) return mac;
  for (const name of ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]) {
    try {
      return execFileSync("which", [name], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
    } catch {}
  }
  return fail("no Chromium found; set CHROME_PATH or put chromium / google-chrome on PATH");
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

/** The page with its theme set, and a script for what has to happen before the shot. */
function prepared(file, theme) {
  let html = readFileSync(file, "utf8");
  html = /<html[^>]*\sdata-theme=/i.test(html)
    ? html.replace(/(<html[^>]*\sdata-theme=)(["'])[^"']*\2/i, `$1$2${theme}$2`)
    : html.replace(/<html\b/i, `<html data-theme="${theme}"`);
  if (opts.popover.length === 0 && scrolls.length === 0) return html;
  const script = `<script>addEventListener("load", () => {
    for (const id of ${JSON.stringify(opts.popover)}) {
      const el = document.getElementById(id);
      if (el?.matches("dialog")) el.showModal(); else el?.showPopover?.();
    }
    for (const [selector, x] of ${JSON.stringify(scrolls)}) document.querySelector(selector)?.scrollTo(x, 0);
  });</script>`;
  return /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `${script}</body>`) : html + script;
}

/** A file under `root` for a URL path, or null when the path leaves the root or names no file. */
function under(root, path) {
  const file = normalize(join(root, decodeURIComponent(path)));
  if (file !== root && !file.startsWith(root + sep)) return null;
  return existsSync(file) && statSync(file).isFile() ? file : null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const shot = /^\/__shoot\/(\d+)\/(light|dark)\/$/.exec(url.pathname);
  if (shot) {
    res.writeHead(200, { "content-type": MIME[".html"] });
    res.end(prepared(files[Number(shot[1])], shot[2]));
    return;
  }
  const mount = mounts.find(([prefix]) => url.pathname.startsWith(prefix));
  // A relative link in a page resolves below /__shoot/<n>/<theme>/, and is read beside the page.
  const beside = /^\/__shoot\/(\d+)\/(?:light|dark)\/(.+)$/.exec(url.pathname);
  const file = mount
    ? under(mount[1], url.pathname.slice(mount[0].length))
    : beside
      ? under(dirname(files[Number(beside[1])]), beside[2])
      : null;
  if (file === null) {
    res.writeHead(404).end();
    missing.add(url.pathname);
    return;
  }
  res.writeHead(200, {
    "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
  });
  res.end(readFileSync(file));
});

const missing = new Set();
const chrome = findChrome();
const outDir = resolve(opts.out);
mkdirSync(outDir, { recursive: true });

await new Promise((done) => server.listen(0, "127.0.0.1", done));
const { port } = /** @type {import("node:net").AddressInfo} */ (server.address());

let failed = false;
for (const [index, file] of files.entries()) {
  const name = basename(file, extname(file));
  for (const width of widths) {
    for (const theme of themes) {
      const png = join(outDir, `${name}.${width}.${theme}.png`);
      rmSync(png, { force: true });
      // Not the sync call: this process is also the server Chromium loads the page from.
      const stderr = await new Promise((done) =>
        execFile(
          chrome,
          [
            "--headless",
            ...(opts["no-sandbox"] ? ["--no-sandbox"] : []),
            "--disable-gpu",
            "--hide-scrollbars",
            `--window-size=${width},${height}`,
            `--virtual-time-budget=${wait}`,
            `--screenshot=${png}`,
            `http://127.0.0.1:${port}/__shoot/${index}/${theme}/`,
          ],
          { timeout: 60_000 },
          (_error, _stdout, err) => done(err),
        ),
      );
      if (existsSync(png)) {
        console.log(png);
      } else {
        failed = true;
        console.error(`shoot: no screenshot of ${file} at ${width}px ${theme}`);
        console.error(String(stderr).trim().split("\n").slice(-3).join("\n"));
      }
    }
  }
}
server.close();

if (missing.size > 0) {
  console.error(
    `shoot: ${missing.size} linked ${missing.size === 1 ? "file was" : "files were"} not found, so the pages may be unstyled. Mount what serves them:`,
  );
  for (const path of [...missing].slice(0, 8)) console.error(`  ${path}`);
}
process.exit(failed ? 1 : 0);
