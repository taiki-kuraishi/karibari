# Workspace packages and the catalog

Rules for adding, removing, or renaming a **Bun workspace package** (any `apps/*` or
`packages/*` with a `package.json`), and for the root `package.json`'s `workspaces.catalog`.

## Layout

- `apps/*` — thin deploy units: `api` / `auth` / `remote-mcp` / `viewer`, one
  Cloudflare Worker each: Worker configuration and the Worker's own client side (`apps/auth`'s
  SPA, `apps/viewer`), not the Hono app or reusable logic.
- `packages/*` — source-only internal packages named `@karibari/<name>`, whose `exports`
  point at their sources under `./src` (`.ts`, plus `.tsx` and the stylesheet for
  `packages/shadcn`) — they are consumed as source and never bundled.
- `packages/<name>-app` — the Hono app of the `apps/<name>` Worker (`api-app` /
  `auth-app` / `remote-mcp-app`); a new Hono Worker gets both workspaces (see `AGENTS.md` →
  Worker app conventions).
- A deploy unit that runs code holds a `wrangler.jsonc` with `main` and exports nothing:
  other workspaces import from its app package (`@karibari/api-app/client` is the typed Hono
  RPC client). `apps/viewer` is the deliberate exception to `main`: it declares static
  `assets` and no script, because the SPA is the whole deployment, and it reaches the api
  Worker cross-origin.
- `packages/theme` owns the theme stylesheet (`@karibari/theme/globals.css`): Tailwind, the
  fonts, the `@theme` tokens and the `@layer base` rules. It is CSS only.
- `packages/shadcn` owns the shadcn/ui components. Its stylesheet
  (`@karibari/shadcn/globals.css`) imports the theme and registers the components. Every app
  that uses them (`apps/viewer`) keeps its own `components.json`: its `ui` and `utils` aliases
  point at the package, and its `tailwind.css` points at the theme stylesheet, where the CSS
  variables live, which is what makes `shadcn add` run from the app install into the package.
  The package's own `components.json` uses `@karibari/shadcn/...` aliases and its stylesheet
  registers its classes with `@source`, because Tailwind scans from the app's root and skips
  `node_modules`.

## Where a new workspace has to be registered

Adding a package is not just a directory. Follow every item that applies:

1. **`package.json` → `workspaces.packages`** if the new package does not match an existing
   glob (`apps/*`, `packages/*`).
2. **`knip.config.ts` → `workspaces`** — add an entry. Knip only special-cases the `node:`
   protocol, so a Worker importing `cloudflare:workers` reads as a dependency literally
   named `cloudflare`; those workspaces need
   `ignoreDependencies: ["cloudflare"]`. A Worker's `test/env.types.ts` is read by `tsc`
   alone, so it also needs `entry: ["test/env.types.ts"]`.
3. **`.github/workflows/ci.yml` → the `test` job matrix** — add `{ name, path, worker }`.
   The matrix is keyed per workspace and each job runs `bun run --cwd ${{ matrix.path }} ...`
   except the test step, which goes through `vp run` (see `.github/AGENTS.md`),
   so a workspace missing from the matrix has **its tests silently never run**. Set
   `worker: true` for deploy units (`cf-typegen --check` + test + Wrangler dry-run) and
   `worker: false` for source packages (test only). Define `test` (a script, or a
   `run.tasks.test` in the package's `vite.config.ts`) for workspaces in the
   matrix and `type-check` for every workspace; the lint job's `vp run -r type-check`
   discovers the latter automatically. Workspaces without tests stay out of the matrix; a
   deploy unit with no unit tests therefore keeps its `build` and Wrangler dry-run steps in
   the job that already builds it (see the viewer in the `e2e` job).
4. **`.mise-tasks/`** — if the package needs a task no other workspace has (a generator, a
   special test suite), add one and sync it to lefthook and CI
   (→ `.claude/rules/mise-tasks.md`).
5. **`.claude/rules/mise-tasks.md`** — if you added a task, add it to the table there.
6. **`bun install`**, and commit `bun.lock` in the same change. There is one lockfile for
   the whole repo, so any workspace change moves it.
7. **`.gitattributes` → `linguist-generated=true`** for every generated file the workspace
   commits (`apps/*/worker-configuration.d.ts`). The registration goes in the root
   `.gitattributes` only.
8. **`AGENTS.md` → directory rules** if the new directory gets its own `AGENTS.md`.

## catalog

Shared dependency versions live in root `package.json` under `workspaces.catalog` and are
referenced as `"catalog:"`.

- **A catalog entry that nothing references fails knip** (`Unused catalog entries`). Add
  the version in the same change that adds the workspace consuming it — never ahead of it.
- **Versions that must move together still go in the catalog.** The pair
  `@cloudflare/vitest-plugin` ↔ `vitest` is cataloged as a unit, so one bump lands in one
  reviewable diff. (The two reference repos disagree: migiwa catalogs the pair, ax pins
  `@cloudflare/vitest-pool-workers` in the consuming package. karibari follows migiwa.)
  `vite-plus` sits in root `devDependencies`, not the catalog, but pins an exact `vitest`, so
  the `vitest` group in `renovate.json` bumps all three together.
- `typescript` is declared by every workspace as `"typescript": "catalog:"` in
  `peerDependencies`, and by the root in `devDependencies`.
- `bun` itself is never in the catalog: it is pinned in `packageManager` and `mise.toml`.
