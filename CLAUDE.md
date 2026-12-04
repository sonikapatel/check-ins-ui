# CLAUDE.md — @check-ins/ui

Instructions for **any agent** (Claude or others) that builds UI with, or works on, the Check-Ins design system.
Read this file first. Then read `PLAN.md` for history and decisions.

> **Status:** all 65 Figma components are built, with stories, tests and Code Connect templates (not yet published to Figma).
> **Exact props:** `components.json` lists every component with its props, types, descriptions, Figma node and Code Connect file. Prefer it over guessing; regenerate it with `pnpm manifest`.
> **Node 22.12+ is required** (Storybook and the test runner need it).

---

## 1. What this is

`@check-ins/ui` is the React component library for **Check-Ins**, a weekly check-in product with an AI coach named **Bo**.
It is generated from the Figma file **Check-Ins New** (`uKAEbgZB4J49d3jKedh4T0`), page **Check-Ins Design System** (`41:44`).
**Figma is the source of truth** for tokens and component APIs. Code follows Figma, never the other way around.

Stack: Vite · React · TypeScript · Tailwind CSS v4 · shadcn/ui (restyled to our tokens) · Storybook · Font Awesome 6 Free (Solid) · Recharts · Figtree (bundled).

---

## 2. Using the library in an app

```tsx
import "@check-ins/ui/styles.css";          // tokens, Figtree, base styles (once, at the app root)
import { ThemeProvider, Button } from "@check-ins/ui";

<ThemeProvider defaultTheme="system">      {/* "system" (default) | "light" | "dark" */}
  <Button label="Check in with Bo" variant="primary" size="md" />
</ThemeProvider>
```

- **Theme:** follows the OS by default. Force one with `defaultTheme="light" | "dark"`, which sets `data-theme` on `<html>`.
- **Font:** Figtree ships with the package. Don't add Google Fonts.
- **Exact API:** read `components.json` (generated from the code) for every prop, its type and whether it's required.
- **Icons:** always `<Icon name="circle-check" />`. Names are Font Awesome 6 Free Solid names, the same as the `Glyph` property in Figma. Don't import other icon sets.

---

## 3. Rules (must follow)

1. **Use a component before writing markup.** Check the catalog (§6) first. Only compose raw HTML when no component fits, and then use tokens only.
2. **Tokens only. Never hard-code values.**
   - Colors: `bg-surface-*`, `text-text-*`, `border-border-*`, `fill-icon-*`, `chart-*` utilities, or `var(--token)`.
   - Spacing and radius: token steps, e.g. `p-16`, `gap-24`, `rounded-12`, `rounded-full`.
   - Type: text-style utilities, e.g. `text-body-3`, `text-label-2-medium`, `text-heading-2`. The plain name is the **lightest** weight in that family (`text-heading-3` = Heading 3 Medium); heavier weights add a suffix (`-semibold`, `-bold`). There is no `text-heading-3-medium`.
   - Shadows: `shadow-1 … shadow-5` (Elevation styles).
   - ❌ No hex, rgb, px literals or Tailwind arbitrary values (`[#123456]`, `[13px]`). Lint fails on them.
   - Tailwind silently ignores classes that don't exist, so `src/lib/tokens.test.ts` fails the build if a component uses a token class that isn't defined (e.g. `p-15`, `bg-surface-nope`).
   - Sizes with no spacing step (224 nav, 232 tooltip, 240 illustration, 1200 container) are built from existing steps with `calc(var(--spacing-N) * k)` in a `style`, with a comment. Don't add arbitrary values.
3. **Pick color by meaning, not by look.** For example, `Surface/action` is for primary actions, `Text/secondary` for supporting text, and `Surface/error` for error backgrounds. Never borrow a token for its color alone.
4. **Light and dark must both work.** Every token has both modes. Don't write `dark:` overrides with raw colors.
5. **Accessibility:**
   - Icon-only controls (`IconButton`) need `aria-label`.
   - Keep the focus ring (`Border/focus`).
   - Don't remove keyboard behavior that comes from shadcn/Radix.
   - Headings: pages use `h1` (`PageHeader`, `GreetingHeader`), sections `h2` (`SectionHeader size="large"`), cards `h3`. Keep the order when you compose a page.
   - Charts render a hidden data table for screen readers; give them a `caption`.
6. **Bo's privacy model is part of the UI.** Check-in content is private by default. Anything shared goes through a review step (`SummaryCard` / `ScoreSummaryCard`) with an explicit choice. Managers and executives see grouped trends only. Never design or build a UI that reveals individual answers without that consent step.

---

## 4. Props: how Figma maps to code

**Figma property name → React prop name**, in camelCase.

| Figma | Code |
|---|---|
| Text `Label`, `Title`, `Body`… | `label`, `title`, `body` (string) |
| Boolean `Show leading icon` | `showLeadingIcon` |
| Instance swap `Leading icon` / `Icon` | `leadingIcon` / `icon`: an icon name (`IconName`) |
| Variant `Variant=Primary` | `variant="primary"`. Values are lower-case kebab-case: `"On track"` → `"on-track"`, `"1 of 4"` → `1` |
| `State=Disabled` | `disabled` |
| `State=Selected` / `Active` | `selected` / `active` |
| `State=Hover` / `Pressed` / `Focus` | **not props.** They are CSS `:hover` / `:active` / `:focus-visible` |
| Numbered props (`X label 1–4`, `Series 1–3 label`, `Column 1–4`, `Link 1/2`, `Show reply 3`, `Show tag 3/4`) | one array prop: `labels`, `series`, `columns`, `links`, `replies`, `tags` |
| Content slots | `children` |

Naming vocabulary:
- `variant` is the visual style: primary, secondary, ghost.
- `tone` is the color meaning: info, neutral, success, warning, error.
- `status` is a workflow state: on-track, completed, at-risk…
- `size` is `sm` | `md`.

Each component's `<Name>.figma.ts` (Code Connect) is the exact, authoritative mapping for that component.

---

## 5. Tokens

- **Source:** Figma variables, exported to `tokens/tokens.json`. `pnpm sync-tokens` (`scripts/build-tokens.mjs`) generates `src/styles/tokens.css`, `src/styles/theme.css` and `src/lib/tokens.generated.ts`.
- **CSS variable names = Figma code syntax.** For example, `Surface/page` → `--surface-page` and `Chart/series-1` → `--chart-series-1`.
- **Color groups:**
  - `Surface/*` — backgrounds
  - `Text/*` — text
  - `Icon/*` — icons
  - `Border/*` — borders
  - `Chart/*` — data viz: series-1…3, area-fill, axis, gridline, positive, negative
- Status families exist for success, error, warning, info and neutral, with `-hover`, `-strong` and `on-*` variants.
- **Spacing / radius:** `spacing-N` / `radius-N` in steps of 4, plus `radius-full`. Use the steps that already appear in components.
- **Type:** Figtree. The text-style families are Title 1–3, Heading 1–3, Body 1–4, Label 1–3 and Caption 1–2, each in several weights. Line height is 160% for body and label styles.
- **Layout:** desktop is 1728 × 1117 with a 12-column grid and a 1200px content container. Common column spans are 8 + 4 (792 / 384), 6 + 6 (588) and 4 × 3 (282).
- **Merging classes:** always use `cn()` from `@/lib/utils`. It knows the token scales, so `text-label-2-semibold` (type) and `text-text-action` (color) don't cancel each other.
- **Never edit `tokens.css` by hand.** Change the variable in Figma, then re-run the sync.

---

## 6. Component catalog

Use when = the Figma description, shortened. `components.json` has every prop; this table lists the ones you'll reach for first. `*` = required.

**Basics**

| Component | Use when | Key props |
|---|---|---|
| `Icon` | Any icon (Font Awesome 6 Solid) | `name*`, `size` 12/16/20/24/32, `label` (only if it carries meaning) |
| `Button` | Actions. Primary = main CTA, Secondary = outlined alternative, Ghost = low emphasis | `label*`, `variant`, `size`, `shape` rounded/pill, `leadingIcon`, `trailingIcon`, `disabled` |
| `IconButton` | Icon-only action (Send, close, collapse nav). **Needs `aria-label`** | `icon*`, `aria-label*`, `variant`, `size` |
| `Badge` | Pill context label ("Private", "BETA") | `label*`, `tone`, `size` |
| `Tag` | Squared count/owner tag ("23 check-ins", "S/O Aiyu Chen") | `label*`, `tone` |
| `StatusLabel` | Dot + label for goal and person status | `status`, `showLabel` |
| `Tab`, `TabBar` | Segmented switch between views; one tab active | `label*`, `active`; TabBar needs `aria-label` and takes `Tab` children |
| `Divider`, `Overlay` | Horizontal rule; modal scrim | — |
| `PageDots` | Carousel position (3 steps) | `active*`, `count`, `onSelect` (makes dots clickable) |

**Chat (Bo check-ins)**

| Component | Use when | Key props |
|---|---|---|
| `ChatHeader` + `NoticeBar` | Top of every check-in; states who can see it | `title*`, `privacy` shared/private, `description*` |
| `ChatMessage` | One conversation turn | `sender` bot/user, `message*` |
| `ChatComposer` | Message input below the thread | `text` (placeholder), `disabled`, `value`, `onValueChange`, `onSend` |
| `QuickReplies` | Up to 3 suggested replies under a bot message | `replies*`, `onSelect` |
| `SummaryCard` | IC reviews what will be shared with their manager (consent step) | `title*`, `summaryPoints*`, `status` pending/sent/private, `showActions`, `recipient`, `onSend`, `onEdit`, `onKeepPrivate` |
| `ScoreSummaryCard` | End of check-in: Bo's suggested scores plus why; the person confirms | `scores*`, `why*`, `state` review/confirmed, `confirmedNote`, `onConfirm`, `onAdjust` |
| `ScoreAdjustCard`, `ScoreScale` | The person changes a suggested score (1–5) | `children*`, `note`, `onSave`; `label*`, `selected*`, `hint`, `onChange` |
| `ThreadNote`, `ThreadDivider` | System note at the end of a thread; topic separator | `text*`; `label` |

**Cards & dashboard**

| Component | Use when | Key props |
|---|---|---|
| `GreetingHeader` | Personalized page greeting with Bo avatar (`h1`) | `title*`, `subtitle`, `showAvatar` |
| `PageHeader`, `SectionHeader`, `PersonHeader` | Page, section and report headings | `title*`, `size`, `subtitle`/`meta`, `action`, `tabs`; PersonHeader `name*`, `role*`, `status` |
| `FocusCard` + `MantraCard` | Weekly focus with CTA, beside the weekly mantra (8 + 4 cols) | `title*`, `body*`, `showAction`, `actionLabel`, `onAction`, `showMenu`; `mantra*`, `showPager`, `page`, `onPageChange` |
| `SectionCard` | General bordered content card | `title*`, `body`, `overline`, `detail`, `link`, `children` |
| `MetricTile` | KPI tile; trend colors neutral/up/down | `metric*`, `value*`, `trend`, `trendLabel` |
| `PersonStatusCard` | Team member or VP summary with sparkline (grouped trend only) | `name*`, `initials*`, `description*`, `status` on-track/not-achieving, `duration`, `sentiment`, `trendData` |
| `GoalTile`, `GoalsTrackingCard` | Goals with status and date; selectable | `goal*`, `date*`, `status`, `selected`, `onClick`; `goals*`, `meta`, `selectedIndex`, `onSelectGoal` |
| `ProjectCard`, `AddProjectSlot`, `DayHeader` | Career history week board | `title*`, `links`, `tag`, `showThumbnail`, `thumbnail`; `label`; `date*`, `weekday*` |

**Charts & navigation**

| Component | Use when | Key props |
|---|---|---|
| `LineChart` | Up to 3 series over time | `labels*`, `series*` (`label`, `data`), `showLegend`, `yDomain`, `caption` |
| `AreaChart` | One series with an optional highlighted point and tooltip | `labels*`, `data*`, `highlightIndex`, `tooltip` (ChartTooltip props), `showDataPoint`, `showTooltip`, `caption` |
| `Sparkline` | Compact trend in cards (decorative; put the meaning in text) | `trend` up/down, `data` |
| `ChartCard` | Card wrapper for a chart with an optional written summary | `title*`, `children*` (the chart), `tabs`, `summaryOverline`, `summary` |
| `ChartTooltip` | Hover/selection tooltip for charts | `title*`, `subtitle`, `body`, `showAction`, `onAction` |
| `SideNavigation`, `NavItem` | App navigation (collapsed 64px is the default) | `mode`, `onModeChange`, `children*`; `label*`, `icon*`, `href`, `count`, `selected` |
| `AppShell` | Desktop frame: nav + centered 1200 content column | `nav*`, `children*` |

**Onboarding (org setup and wizards)**

| Component | Use when | Key props |
|---|---|---|
| `SetupAccordion` | One expandable setup step (8 cols) | `title*`, `icon*`, `count*`, `subtitle`, `tone`, `complete`, `detail`, `open`/`defaultOpen`, `description`, `children` (InfoPanel), `actions` |
| `SetupStatusPanel` | Right-rail setup summary (4 cols); Launch disabled until ready | `progress*`, `rows*`, `ready`, `onLaunch` |
| `OptionCard` | Pick a setup method, three in a row | `title*`, `description*`, `icon*`, `selected`, `onSelect` |
| `WizardHeader`, `StepProgress`, `WizardFooter` | Wizard chrome | `title*`, `subtitle`, `step`, `onClose`; `step*`, `totalSteps`; `onBack`, `onContinue`, `continueDisabled` |
| `IconBox`, `ProgressRing`, `StepStatus`, `InfoPanel`, `IconLabelItem` | Building blocks used above | `icon*`, `tone`; `progress*`, `showLabel`; `count*`, `complete`; `intro*`, `items*`; `icon*`, `label*` |

**Tables (recipients and settings)**

| Component | Use when | Key props |
|---|---|---|
| `SearchField` | Search input with leading icon | `placeholder`, `value`, `onValueChange` |
| `TableHeaderRow`, `RecipientRow` | Recipients table. Wrap both in `<div role="table" aria-label="…">` | `columns`; `name*`, `title`, `team`, `enabled`, `onTeamClick` |
| `Pagination` | Under a table | `page*`, `pageCount*`, `onPageChange*`, `meta` |
| `RecipientSummary` | Selected-recipient total with ring | `count*`, `progress*`, `detail`, `onAction` |
| `SettingRow` | Setting with description and a select-style action | `title*`, `body`, `action` (e.g. secondary sm Button with `trailingIcon="chevron-down"`) |
| `SelectionPanel` | Group of selected people shown as tags | `heading*`, `tags*` |

**Merchandising (feature promotion)**

| Component | Use when | Key props |
|---|---|---|
| `PromoBanner` | Feature promotion. Employee = Learn More; Manager = Book demo + Learn more | `title*`, `body*`, `audience`, `overline`, `badge`, `onLearnMore`, `onBookDemo`, `illustration` |
| `LearnMoreModal` | 3-step carousel opened from the banner (Radix Dialog: focus trap, Esc to close) | `open*`, `onOpenChange*`, `steps*`, `step`, `onStepChange`, `onPreview`, `finalActions` |
| `TestimonialQuote` | Customer quote with attribution | `quote*`, `attribution*` |

---

## 7. Working on this repo (maintainers and agents)

- **Commands:**
  - `pnpm dev` — Storybook
  - `pnpm build` — library
  - `pnpm test`
  - `pnpm lint`
  - `pnpm typecheck`
  - `pnpm sync-tokens` — Figma → tokens
  - `pnpm manifest` — regenerate `components.json` (also runs in `pnpm build`)
  - Use Node 22.12+ (`.nvmrc`).
- **New or changed component:**
  1. Read its Figma node: description, properties, light and dark screenshots.
  2. Start from the matching shadcn primitive if one exists, and restyle it with tokens only.
  3. Props follow §4. JSDoc on the component = the Figma description.
  4. Write stories for every variant and state. Storybook's toolbar switches light/dark.
  5. Write `<Name>.figma.ts` (Code Connect **template** format: `// url=` header, `figma.code` tagged template, never `figma.connect()`/`.figma.tsx`). Check it with `npx figma connect parse` (local, no upload).
  6. Run typecheck, lint and tests. `pnpm test` includes axe on every story (`src/stories.a11y.test.tsx`) and the token-class check. Check color contrast in Storybook's Accessibility panel in **both** themes.
  7. Run `pnpm manifest`, update the catalog above, and commit. Use one commit per component, with a message like `feat(button): add Button with Code Connect`.
- **If Figma and code disagree,** Figma wins. If something is ambiguous (a missing token, an unclear variant), **ask** instead of guessing. Don't invent new tokens or variants.
- **Never** handle passwords, npm tokens or Figma access tokens. Pushing to GitHub, publishing to npm and `figma connect publish` are run by the owner.
- Keep this file and the catalog current whenever a component is added or its API changes.
