# @check-ins/ui — Plan

Turn the **Check-Ins Design System** in Figma into an agent-ready React component library.

- Figma file: `uKAEbgZB4J49d3jKedh4T0` (Check-Ins New)
  - Components page: **Check-Ins Design System** (`41:44`)
  - Screens built from components: **Check-Ins Design System applied** (`44:44`)
- Status: **waiting for approval.** Nothing has been built yet.

---

## 1. Decisions (from the interview)

| Topic | Decision | Why, in plain language |
|---|---|---|
| Stack | Vite + React + TypeScript + Tailwind + shadcn/ui (restyled to our tokens) + Storybook | shadcn gives accessible building blocks we own and can restyle. Storybook is the visual catalog people and agents browse. |
| Package name | `@check-ins/ui` | This is what apps install. The `@check-ins/` prefix leaves room for later `@check-ins/tokens` or `@check-ins/icons`. |
| Font | Figtree, **bundled** in the package (via `@fontsource/figtree`, weights 400/500/600/700) | Identical to Figma, works offline, and never calls Google. |
| Default theme | **Follow the system** (light or dark from the OS), with an override | Respects each person's setting. Apps can still force light or dark. |
| Icons | **Font Awesome 6 Free (Solid)** in code too | Figma already uses it, so icon names match one-to-one (`circle-check`, `robot`, `snowflake`…). |
| Charts | **Recharts through shadcn's chart component** | Reads our `Chart/*` color tokens directly, and has tooltips and animation built in. |
| First release | Button first (as the reference), then **Basics → Chat → Cards & dashboard → Charts & navigation** (all 65 components) | Small pieces first, because bigger components are made of them. |
| Repository | **New private GitHub repo.** You create it and run the first push. | Your account, your sign-in. I never touch passwords or tokens. |
| Figma fixes | **I apply them** through the Figma API and show you before and after. Renaming component properties only with your OK. | Code names in Figma are what keep Figma, the code and Code Connect speaking the same language. |

---

## 2. Figma audit summary

**Already strong**
- 65 components, **every one has a description**.
- 85 semantic color variables with **Light + Dark** modes, and no "all scopes" variables.
- 39 text styles (Figtree) and 6 Elevation effect styles with token-bound shadow colors.
- Components use auto layout and are almost fully bound to tokens.

**Fixes, by priority**

| # | Priority | Fix | Matters most for |
|---|---|---|---|
| 1 | P1 | Add **code names** (`var(--surface-page)`) to 74 colors and to all spacing, radius and stroke variables. Only Chart colors have them today. | Code ✅ Agents ✅ Code Connect ✅ |
| 2 | P1 | Icons are a Font Awesome **font glyph** (text). Code uses the Font Awesome React package with the same names. Document this mapping. | Code ✅ |
| 3 | P1 | **Numbered properties** become lists in code: Line/Area Chart `X label 1–4` and `Series 1–3`, Table Header Row `Column 1–4`, Project Card `Link 1/2`, Quick Replies `Show reply 3`, Selection Panel `Show tag 3/4`. | Code ✅ Agents ✅ |
| 4 | P1 | Interaction states (`Hover`, `Pressed`, `Focus`) are variants in Figma but **CSS states in code**. Only `Disabled`, `Selected` and `Active` become props. Documented, not changed. | Code ✅ Agents ✅ |
| 5 | P2 | One naming rule: `variant` = visual style, `tone` = color meaning, `status` = workflow status. Badge and Tag list their tones in different orders. | Agents ✅ |
| 6 | P2 | Option values with spaces (`1 of 4`, `Continue disabled`, `On track`) → code values `1`, `continueDisabled`, `"on-track"`. Documented in the mapping. | Code ✅ |
| 7 | P2 | Spacing (34 steps) and radius (35 steps) scales are oversized. Code exposes only the steps actually used; the full scale stays in Figma. | Code ✅ Agents ✅ |
| 8 | P2 | Five `Border/*` status colors are identical in Light and Dark. Check contrast on dark surfaces. | Quality |
| 9 | P2 | Bare values: Wizard Header (padding/gap), Chart Card (1 gap), Metric Tile (a shadow that isn't an Elevation style). | Code ✅ |
| 10 | P3 | Text styles aren't variable-bound. Line height is stored as `160.0000023841858%`, which should be `160%`. Style names mix "Semi Bold" and "SemiBold". | Code (cleaner) |
| 11 | P3 | Add one-line descriptions to the 39 text styles and 6 effect styles. | Agents ✅ |
| 12 | P3 | Tab Bar, Goals Tracking Card, Divider and Overlay have no properties. In code, Tab Bar takes its tabs as children. | Code |

---

## 3. How Figma becomes code (naming rules)

The rule is simple: **the Figma property name becomes the React prop name**, in camelCase.

| Figma | React | Example |
|---|---|---|
| Text property `Label` | `label: string` | `<Button label="Check in with Bo" />` |
| Boolean `Show leading icon` | `showLeadingIcon?: boolean` | |
| Instance swap `Leading icon` | `leadingIcon?: IconName` | `leadingIcon="arrow-right"` |
| Variant `Variant=Primary` | `variant?: "primary"` (lower-case, kebab-case) | `variant="secondary"` |
| Variant `Size=sm` | `size?: "sm" \| "md"` | |
| Variant value with spaces `On track` | `"on-track"` | `status="not-achieving"` |
| `State=Disabled` | `disabled?: boolean` | |
| `State=Selected` / `Active` | `selected?: boolean` / `active?: boolean` | |
| `State=Hover / Pressed / Focus` | **no prop**, handled by CSS | |
| Numbered props (`X label 1–4`) | one list prop (`labels: string[]`) | `<LineChart labels={[…]} series={[…]} />` |
| `Show content slot` / slots | `children` | |
| Component name `Score Summary Card` | `ScoreSummaryCard` | |

Any exception is written in that component's Code Connect file and its Storybook docs.

---

## 4. Tokens → CSS → Tailwind → shadcn

1. **Export** Figma variables to `tokens/tokens.json` with a small script I write (`scripts/sync-tokens.ts`), run with the Figma MCP. It needs no tokens of yours.
2. **Generate** `src/styles/tokens.css`:
   - Light values on `:root`.
   - Dark values on `[data-theme="dark"]`, and under `@media (prefers-color-scheme: dark)` when no theme is forced.
   - The names are exactly the Figma code names, e.g. `--surface-page` and `--text-primary`.
3. **Tailwind v4** `@theme` maps tokens to utilities, e.g. `bg-surface-page`, `text-text-primary`, `p-16` (spacing-16) and `rounded-12`. **No arbitrary values** (`[#fff]`, `[13px]`) are allowed, and a lint rule enforces this.
4. **shadcn's theme variables** (`--background`, `--primary`, `--ring`, `--chart-1`…) point at our tokens.
   🛑 **Checkpoint 1:** I show you the full mapping table before writing any theme code.
5. Elevation styles → `--shadow-1…5`. Text styles → typography utilities such as `text-body-3` and `text-heading-2`.

---

## 5. Repository layout

```
check-ins-ui/
├─ CLAUDE.md              ← instructions for any agent (also in this folder)
├─ PLAN.md
├─ package.json           ← "@check-ins/ui"
├─ vite.config.ts         ← library mode build
├─ components.json        ← shadcn config
├─ figma.config.json      ← Code Connect config
├─ tokens/tokens.json     ← exported from Figma (source of truth)
├─ scripts/sync-tokens.ts
├─ .storybook/            ← light/dark toolbar, Figtree, tokens loaded
└─ src/
   ├─ styles/tokens.css, globals.css
   ├─ lib/cn.ts, theme.tsx (ThemeProvider: system | light | dark)
   ├─ icons/Icon.tsx      ← Font Awesome wrapper, name-based like Figma
   └─ components/<Name>/
        <Name>.tsx         ← the component (JSDoc = Figma description)
        <Name>.stories.tsx ← every variant, light + dark
        <Name>.figma.ts    ← Code Connect: Figma node → this code
        index.ts
```

---

## 6. Phases

| Phase | Work | Ends with |
|---|---|---|
| 0. Figma fixes | P1/P2 fixes in Figma: code names on all variables, bare values bound, line-height cleanup, style descriptions. Property renames only with your OK. | Before/after summary |
| 1. Scaffold | `git init`, Vite library, TypeScript, Tailwind v4, shadcn init, Storybook, Figtree, Font Awesome, Recharts, ESLint + Prettier, Vitest | Commit |
| 2. Tokens | sync script → `tokens.json` → `tokens.css` → Tailwind `@theme` | 🛑 **Checkpoint 1:** shadcn ↔ token mapping table |
| 3. Button | Restyled shadcn Button, all variants and sizes in light and dark, Code Connect file | 🛑 **Checkpoint 2:** Button vs Figma (light + dark) and `Button.figma.ts` |
| 4. Basics | Icon, Icon Button, Badge, Tag, Tab, Tab Bar, Status Label, Divider, Overlay | Commit per component |
| 5. Chat | Chat Message, Chat Composer, Notice Bar, Chat Header, Summary Card, Quick Replies, Thread Note, Thread Divider, Score Scale, Score Summary Card, Score Adjust Card | Commit per component |
| 6. Cards & dashboard | Section Card, Metric Tile, Focus Card, Mantra Card, Greeting Header, Person Status Card, Section/Page/Person Header, Goal Tile, Goals Tracking Card, Project Card, and the remaining Onboarding and Merchandising pieces | Commit per component |
| 7. Charts & navigation | Line Chart, Area Chart, Sparkline, Chart Card, Chart Tooltip, Nav Item, Side Navigation, App Shell | Commit per component |
| 8. Agent-readiness | Final CLAUDE.md catalog, `components.manifest.json` (name, props, Figma node, when to use), Storybook autodocs, a11y checks (axe) | Commit |
| 9. Leaving your computer | Push to GitHub, publish Code Connect | 🛑 **Checkpoint 3:** I prepare the commands; **you** sign in and run them |

**A component is "done" when:**
- It matches Figma in light and dark in Storybook.
- Every variant has a story.
- Props are typed and follow §3.
- Its JSDoc is the Figma description.
- `<Name>.figma.ts` points to the Figma node.
- It passes typecheck, lint and the a11y check.
- It's committed.

---

## 7. Checkpoints (where I stop and show you)

1. **Theme mapping table** (shadcn variables → your tokens), before any theme code.
2. **Button** next to the Figma Button in light and dark, plus its Code Connect file.
3. **Anything leaving your computer**: a GitHub push, or publishing Code Connect. You run sign-ins and publishing yourself. I never handle passwords or access tokens.

Between checkpoints I work in long stretches and commit often, with one commit per logical step.

---

## 8. Figma → code reference (node IDs for Code Connect)

| Group | Component (node) |
|---|---|
| Foundations | Icon `25:63` |
| Actions | Button `26:407`, Icon Button `26:463`, Badge `26:485`, Tag `26:498` |
| Navigation | Nav Item `28:84`, Side Navigation `28:171`, Tab `28:179`, Tab Bar `28:180`, App Shell `28:267` |
| Chat | Chat Message `29:53`, Chat Composer `29:77`, Notice Bar `29:87`, Chat Header `29:89`, Summary Card `29:181`, Score Scale `72:664`, Score Summary Card `72:729`, Score Adjust Card `72:808` |
| Cards | Status Label `30:66`, Section Card `30:68`, Goal Tile `30:99`, Metric Tile `30:113`, Chart Tooltip `30:115` |
| Onboarding | Icon Box `31:59`, Progress Ring `31:85`, Step Status `31:99`, Icon Label Item `31:101`, Info Panel `31:106`, Setup Accordion `32:187`, Setup Status Panel `32:245`, Option Card `32:287`, Step Progress `32:297`, Wizard Footer `32:329` |
| Merchandising | Page Dots `42:368`, Testimonial Quote `42:369`, Greeting Header `42:375`, Focus Card `42:382`, Mantra Card `42:400`, Promo Banner `42:456`, Learn More Modal `42:574` |
| Charts | Line Chart `50:434`, Area Chart `50:459`, Sparkline `50:487`, Person Status Card `50:514`, Chart Card `50:572` |
| Patterns | Page Header `52:515`, Section Header `52:558`, Person Header `52:559`, Goals Tracking Card `52:568`, Thread Divider `52:621`, Quick Replies `52:626`, Thread Note `52:647`, Search Field `52:657`, Table Header Row `52:658`, Recipient Row `52:667`, Pagination `52:679`, Wizard Header `52:710`, Recipient Summary `52:720`, Setting Row `52:735`, Selection Panel `52:747`, Day Header `52:758`, Project Card `52:761`, Add Project Slot `52:768`, Overlay `52:772`, Divider `52:773` |

## Follow-ups noted during build

- **Icon bundle size.** Dependencies are now external (`dist/index.js` is ~68 KB), but `Icon` still registers the whole Font Awesome Solid set at runtime in the app. Before release, register only the glyphs Figma uses.
- **Fonts.** `styles.css` inlines 16 Figtree files (~173 KB gzipped). Could drop the `.woff` fallbacks or the latin-ext subset if names never need it.
- **Node.** Storybook 11 needs Node 22.12+. The repo pins this in `.nvmrc` and `engines`.
- **Border colors to review in Figma.** `Border/action`, `Border/success`, `Border/error`, `Border/neutral` and `Border/info` have the same value in light and dark. The `Surface/inverse*`, `Text/on-inverse*` and `Icon/on-inverse*` tokens have no descriptions.

### Questions for the designer (raised at Checkpoint 3)

1. **Icon Button md.** Figma's md variants are 32px with a 16px glyph; the description says 36px with 20px. Code follows the description. Fixing Figma needs the shared `Icon` swap property restructured.
2. **Primary pressed.** Uses `Surface/info-strong-hover`; there's no `Surface/action-pressed` token.
3. **Dark mode, active Tab.** `Surface/raised` = `Surface/primary` (#292b2e), so the active tab barely stands out.
4. **Dark mode, Metric Tiles** blend into their card (both `Surface/page`, weak shadow).
5. **Chat Composer Send** uses IconButton sm in code to keep the 50px composer height (Figma uses md at 32px).
6. **Contrast misses (WCAG AA 4.5:1), all token pairs from Figma:**
   - `Text/tertiary` on `Surface/primary`/`Surface/raised`: 4.26 light, 3.94 dark (StatusLabel "Not started" on a Goal Tile, Chart Tooltip subtitle).
   - Dark: info/action blue #4b85f5 on `Surface/primary` = 4.03 (StatusLabel "In progress" on a Goal Tile) and on `Surface/info` = 4.2 (ghost "View Recipients" in Recipient Summary).
7. **Missing size variables.** 224 (expanded nav), 232 (chart tooltip), 240 (promo illustration) and 1200 (content container) have no spacing step; code builds them from existing steps. Consider size variables in Figma.
8. **Collapsed side navigation has no expand control in Figma.** Code makes the logo the expand button.
9. **Product name.** Side Navigation shows "Nucleus" / "N" (from the source kit). Code defaults to that; should it be "Check-Ins"?
10. **Wizard Header and Focus Card icons.** The Wizard Header's Icon Box and close button use the default glyph in Figma; code uses `users` and `xmark`.
