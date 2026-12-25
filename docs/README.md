---
meta:
  contentType: Landing
contentPlan:
  overview: Repository setup, validation, integrations, and navigation
  goal: Run and validate the portfolio locally
  audience: Contributors maintaining Steven Nguyen's portfolio
  sections: Features, setup, integrations, validation, and related documentation
  openQuestions: []
---

# Run and maintain Steven Nguyen’s portfolio

This repository contains the Next.js portfolio deployed at [xosnos.com](https://www.xosnos.com). Use this guide to run, validate, and navigate the website codebase.

The root [`README.md`](../README.md) is the public GitHub profile, not the website setup guide. Website content lives in [`src/data/`](../src/data/); see [customization](CUSTOMIZE.md) for keeping both surfaces consistent.

## Features

The website combines typed portfolio content with optional server integrations:

- **Artificial intelligence (AI) assistant**: floating Google Gemini chat that streams answers about Steven's experience, projects, and skills through `/api/chat`
- **Projects and education**: cards with interactive detail modals
- **Project pages**: a `/projects` index and a page per published project, with room for an optional case study
- **Experience**: work, volunteer, and project history with publication filtering, sorted newest first
- **Skills**: primary-stack chips and domain chips at the top of the section, plus the full badge list sourced from [`src/data/skills.ts`](../src/data/skills.ts) and synced to the GitHub profile README
- **Resume gate**: expiring, token-based download links sent through Resend, with the PDF stored in Google Drive and access logged to Google Sheets
- **Contact link**: opens the visitor's email client through a `mailto:` URL
- **Motion and theming**: page, section, and modal animations with a system-aware light and dark theme
- **Observability and metadata**: Vercel Analytics, Speed Insights, semantic HTML, Accessible Rich Internet Applications (ARIA) attributes, and search metadata

The repository also contains an unmounted music player and its API routes. `/api/music/now-playing` reads Apple Music's most recently played track, then falls back to Spotify's short-term top track. The homepage does not render this player or call the route.

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Lucide React, next-themes, Google Gemini (`@google/genai`), Google APIs, Resend, Vercel Analytics, and Speed Insights.

## Getting started

Install Node.js 20.9 or newer and [Bun](https://bun.sh/) before you start.

```bash
git clone https://github.com/xosnos/xosnos.git
cd xosnos
bun install --frozen-lockfile
bun run dev
```

Open the [local portfolio](http://localhost:3000).

No environment file is required to browse the portfolio or run the tests. To enable integrations, copy [`.env.example`](../.env.example) to `.env.local` and configure only the services you need. Never commit credentials.

### Configure optional integrations

Use the environment template for variable names and these requirements for service setup:

| Integration     | Requirements                                                                                  | Behavior without configuration                                     |
| --------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| AI assistant    | `GEMINI_API_KEY`                                                                              | The widget renders; valid chat requests return 503                 |
| Resume email    | `RESEND_API_KEY`, `RESUME_TOKEN_SECRET`, and a verified Resend sender for `steven@xosnos.com` | Valid submissions cannot send a download link                      |
| Resume download | The same token secret plus all four Google variables in `.env.example`                        | A signed link alone cannot deliver the PDF                         |
| Music API       | Both Apple Music tokens, or all three Spotify credentials                                     | `/api/music/now-playing` returns 503; the player remains unmounted |

For resume downloads, enable the Google Drive and Sheets APIs for the service account's project. Share the resume PDF with the service account as a viewer and the logging spreadsheet as an editor. Create a sheet tab named `Downloads`; the route appends email, name, timestamp, and the original request IP to columns A–D. Both the Drive fetch and Sheets append must succeed before the route returns the PDF.

Keep `RESUME_TOKEN_SECRET` stable across instances. Changing it invalidates existing download links. For local Spotify authorization, follow the [OAuth setup instructions](ARCHITECTURE.md#api-routes).

### Build for production

```bash
bun run build
bun run start
```

Production-mode chat and resume POST requests accept only the two public site origins. Local production builds and preview domains return 403 for these requests unless you update the [origin allowlist](../src/lib/request-guard.ts). Development mode skips this check.

### Validate

Install Playwright's Chromium browser before the first test run, and again after a Playwright upgrade:

```bash
bunx --no-install playwright install chromium
```

On Linux, add `--with-deps` to install required system libraries. Then run the repository checks in this order:

1. Format the repository:

```bash
bun run format
```

2. Check formatting, lint rules, and import order:

```bash
bun run lint
```

3. Check TypeScript:

```bash
bun run typecheck
```

4. Run the unit tests:

```bash
bun run test
```

5. Run the end-to-end tests:

```bash
bun run test:e2e
```

After you change [`src/data/skills.ts`](../src/data/skills.ts), run `bun run check:readme-skills` to confirm the GitHub profile README still matches, and `bun run sync:readme-skills` to update it.

[`lefthook.yml`](../lefthook.yml) enforces these fast checks in parallel on every local commit: Biome formats and lints staged files (and re-stages fixes), `bun run check:readme-skills` verifies the README skills section, `bun run typecheck` checks types, and `bun run test` runs the unit test suite.

Unit tests use Bun's built-in test runner. They live next to the code as `*.test.ts` files under `src/`, and [`bunfig.toml`](../bunfig.toml) limits `bun test` to that directory so it never picks up the Playwright specs in `e2e/`. They cover date parsing, rate limiting, resume token signing and expiry, origin and client-IP guards, and content integrity checks for `src/data/` (unique IDs, valid dates, sort order, and image files that exist in `public/`). They need no server, credentials, or environment file.

Playwright manages its own server: [`playwright.config.ts`](../playwright.config.ts) runs `bun run dev` on port 3000 and reuses a server that is already running outside CI. Tests run in Chromium only, with two retries and one worker in CI.

The suite covers homepage content, navigation, skills, dialog behavior, invalid API requests, and a mocked resume submission. It does not verify live Gemini, Resend, Google, or music-provider calls, or production-only origin checks.

### Structured server logs

API routes and music-provider helpers use [`src/lib/logger.ts`](../src/lib/logger.ts). Each call writes one JSON line with an ISO timestamp, `level`, a stable `event` name, and optional `route`, `provider`, `operation`, `status`, and `error` fields. Info records go to stdout; errors go to stderr, where the hosting platform can collect them.

```ts
logger.error('music.upstream_failed', {
  provider: 'apple',
  operation: 'recent_tracks',
  status: 403,
});
```

Use fixed event names and route paths, not URLs with query strings. Never pass tokens, request bodies, chat history, email addresses, or IP addresses. The logger omits extra context fields and serializes only an Error's name, message, and stack, excluding SDK attachments and causes. Messages and stacks are not redacted: keep sensitive data out of error text. Music-provider HTTP failures log status codes rather than raw response bodies.

[`e2e/logging.spec.ts`](../e2e/logging.spec.ts) runs with the existing Playwright suite and checks JSON output, error serialization, excluded fields, and mocked provider/callback logging without live credentials. Run it alone with `bun run test:e2e e2e/logging.spec.ts`.

### Continuous integration

The [pull request checks](../.github/workflows/pr-checks.yml) run when a pull request opens, receives commits, or reopens. A new run cancels any superseded run.

Four jobs share the Bun setup and `node_modules` cache. The `lint` job runs `bun run lint` and `bun run check:readme-skills`. The `typecheck` job runs `bun run typecheck`. The `unit` job runs `bun run test`. The `e2e` job installs Chromium and runs `bun run test:e2e`. The workflow does not run a production build.

### Amp orbs

Executable [`.agents/setup`](../.agents/setup) uses the orb's preinstalled Bun and Node.js, installs dependencies from `bun.lock`, and caches Playwright's Chromium browsers and system dependencies. Amp can reuse the prepared project snapshot and cached downloads on later runs. [`.agents/resume`](../.agents/resume) does not install anything on wake.

Start the supervised development server and obtain its authenticated preview URL:

```bash
amp orb services ensure
```

The service is declared in [`.amp/services.yaml`](../.amp/services.yaml) on port 3000, matching the Playwright tests. Setup never starts a server. Basic development and tests need no database or environment file.

Configure optional integration credentials through Amp runtime secrets or an untracked `.env.local`. Setup never writes credentials or overwrites that file. Git ignores generated portal links.

### Dev container

[`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json) works with VS Code, Cursor, GitHub Codespaces, and the `devcontainer` CLI. The [Dockerfile](../.devcontainer/Dockerfile) starts from the Microsoft TypeScript/Node.js 24 image and adds Bun 1.4.2. On creation, [`post-create.sh`](../.devcontainer/post-create.sh) runs `bun install --frozen-lockfile` and installs Playwright Chromium with its system libraries, so every validation command runs without extra setup.

`node_modules` lives in a named Docker volume so Linux binaries never mix with a host install. Port 3000 is forwarded for `bun run dev`. The editor gets the Biome (format on save), TypeScript native preview, Playwright, and Tailwind CSS extensions. The container never creates `.env.local`; add one yourself to enable the optional integrations.

```bash
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . bun run test
```

## Connect via MCP

The site serves a public, read-only [Model Context Protocol](https://modelcontextprotocol.io) server at `https://www.xosnos.com/api/mcp` (Streamable HTTP, no auth). It exposes `get_profile`, `list_projects`, `get_project`, `list_experience`, `get_skills`, `request_resume_info`, and a `profile://full` resource, all generated from `src/data/`. It never returns the resume PDF.

Clients send MCP requests using POST. The endpoint is stateless: GET and DELETE session operations return 405. Use direct HTTP with Claude Code versions that tolerate that response:

```bash
claude mcp add --transport http xosnos https://www.xosnos.com/api/mcp
```

If your Claude Code version fails to connect after a GET returns 405, remove the direct configuration and use the [mcp-remote stdio bridge](https://github.com/geelen/mcp-remote#transport-strategies) with HTTP transport only (requires Bun):

```bash
claude mcp remove xosnos
claude mcp add --transport stdio xosnos -- bunx --bun mcp-remote@0.15.2 https://www.xosnos.com/api/mcp --transport http-only
```

To inspect the local server:

```bash
bunx @modelcontextprotocol/inspector   # then connect to http://localhost:3000/api/mcp
```

## Find related portfolio documentation

Use these references when you change the website:

- [Architecture](ARCHITECTURE.md): App Router composition, directories, API routes, and security
- [Environment variable reference](../.env.example): configuration for optional integrations
- [Customize portfolio content](CUSTOMIZE.md): projects, experience, education, skills, and theme tokens
- [Design system](DESIGN.md): colors, typography, breakpoints, motion, accessibility, and performance measures
- [Product truth](PRODUCT.md): audience, positioning, capabilities, principles, and brand commitments

## License

MIT.

## Contact Steven

- **Email**: [steven@xosnos.com](mailto:steven@xosnos.com)
- **GitHub**: [@xosnos](https://github.com/xosnos)
- **LinkedIn**: [/in/xosnos](https://linkedin.com/in/xosnos)
- **X**: [@xosnos](https://x.com/xosnos)
