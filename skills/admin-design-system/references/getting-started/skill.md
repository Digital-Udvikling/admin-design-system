# Agent skill

> Install the design system as an Agent Skill.

The repo ships an [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) bundle at [`skills/admin-design-system/`](https://github.com/Digital-Udvikling/admin-design-system/tree/main/skills/admin-design-system) — one reference file per component, with paired vanilla HTML and React examples. Once installed, a compatible agent working in a project that uses `@aortl/admin-css` or `@aortl/admin-react` pulls it in automatically.

## Install with `npx skills`

[`vercel-labs/skills`](https://github.com/vercel-labs/skills) is a small CLI that fetches a skills repo and wires it into whichever agents you have installed. Works with Claude Code, OpenCode, Codex, Cursor, and others.

```bash
npx skills add Digital-Udvikling/admin-design-system
```

You'll be prompted for which agents to target. To install once for your user account (rather than the current project) and skip the prompts:

```bash
npx skills add Digital-Udvikling/admin-design-system -g -a claude-code -y
```

To list available skills in the repo without installing:

```bash
npx skills add Digital-Udvikling/admin-design-system --list
```

See [the `skills` CLI README](https://github.com/vercel-labs/skills#install-a-skill) for the full set of flags.

## Install as a Claude Code plugin

If you only use Claude Code and prefer its built-in plugin manager, the repo also acts as a single-plugin marketplace. From inside Claude Code:

```text
/plugin marketplace add Digital-Udvikling/admin-design-system
/plugin install admin-design-system@digital-udvikling
```

Updates land when you push commits to `main`; refresh with `/plugin marketplace update digital-udvikling`.

See [the Claude Code plugins docs](https://docs.claude.com/en/docs/claude-code/plugins) for managing installed plugins.

## Scripts

The bundle's `scripts/` directory holds two tools an agent, or you, can run in a repo that uses the system. They need Node and nothing else; `shoot.mjs` also needs Chromium or Chrome.

- `shoot.mjs` screenshots rendered pages of your own app at several widths and in both themes, so a page is looked at before it is handed back. Save the HTML a test client or dev server returns and pass the files; `--mount /static=<dir>` serves the stylesheets they link to.
- `check-classes.mjs` reports class names in your templates that no stylesheet defines. See [Vanilla › Class list](vanilla.md#class-list).

Both print their options with `--help`.

## Keeping the skill current

The bundle is regenerated from this site on every release.

`SKILL.md` names the version it was generated for, and an agent that finds a different `@aortl/*` version in the repo asks you to update: `npx skills update` for `npx skills` installs, `/plugin marketplace update digital-udvikling` for the plugin. If you work across several admin repos, install once with `-g`.
