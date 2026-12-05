# Publishing (run by the owner)

Agents prepare everything locally. These steps send things off your computer, so you run them yourself.
Never paste a token into a chat, a file in this repo, or a commit.

## 1. Code Connect → Figma

**What it does:** uploads the 65 `*.figma.ts` templates so Dev Mode in Figma shows real `@check-ins/ui` code for each component.

**Before you start**
- The Figma file must be on an **Organization or Enterprise** plan.
- Publish the components on the **Check-Ins Design System** page as a **team library** (Assets panel → Library → Publish). Code Connect only attaches to published components.
- Create a personal access token in Figma (Settings → Security → Personal access tokens) with **Code Connect: Write** and **File content: Read**.

**Steps** (from the repo folder, Node 22.12+)

```bash
pnpm connect:check                       # offline: all 65 templates parse
export FIGMA_ACCESS_TOKEN=…              # your token, in this terminal only
pnpm connect:dry-run                     # talks to Figma, validates, publishes nothing
pnpm connect:publish                     # publishes
unset FIGMA_ACCESS_TOKEN
```

**Check it worked:** open the Figma file in Dev Mode, select a Button instance; the code panel shows `<Button label=… />` labelled **React**.

**Undo:** `npx figma connect unpublish` (same token).

## 2. npm package

**What it does:** publishes `@check-ins/ui` (built `dist/`, `CLAUDE.md`, `components.json`).

**Before you start**
- The `@check-ins` scope must exist on npm and you must be able to publish to it (create the org at npmjs.com, or rename the package to a scope you own).
- The package publishes as **restricted** (private, needs a paid npm org) by default — see `publishConfig` in `package.json`. Change `access` to `public` only if you want anyone to install it.

**Steps**

```bash
pnpm install && pnpm test && pnpm build  # build runs typecheck and regenerates components.json
npm pack --dry-run                       # offline: lists exactly what would ship
npm login                                # you sign in, in the browser
npm publish                              # prepublishOnly re-runs tests and build first
```

Bump the version first for later releases: `npm version patch` (or `minor`), then `git push --follow-tags`.

## 3. Storybook online (Chromatic) + Figma "View documentation" links

**Why:** on the Figma Professional plan, Code Connect isn't available. Instead each Figma component gets a documentation link to its page in Storybook, hosted privately on Chromatic.

**One-time setup**
1. Go to chromatic.com → **Sign in with GitHub** → **Add project** → pick `sonikapatel/check-ins-ui`.
2. Chromatic shows a **project token**. Keep it to yourself; don't paste it into chat or a file in this repo.

**Publish Storybook** (repeat whenever components change)

```bash
export CHROMATIC_PROJECT_TOKEN=…   # your token, this terminal only
pnpm chromatic
unset CHROMATIC_PROJECT_TOKEN
```

The output ends with a **Storybook link** like `https://<branch>--<appId>.chromatic.com`. Share that link (not the token) with Claude to add the Figma links. Viewers need access to the GitHub repo to open it.
