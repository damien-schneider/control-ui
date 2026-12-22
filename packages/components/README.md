# @ctrl-ui/react

Every Control UI component, block, and primitive with neutral defaults. The package needs no provider or skin config, and ships one opt-in skin, [Refined](#use-the-refined-skin). Use the [registry](https://control-ui.dev/get-started) when you want to own and edit the component source.

## Install

```bash
bun add @ctrl-ui/react
```

Requires React 19 and Tailwind CSS v4. Wire the styles once in your global CSS:

```css
@import "tailwindcss";
@import "@ctrl-ui/react/styles/index.css";
@source "../node_modules/@ctrl-ui/react/dist";
@source not "../node_modules/@ctrl-ui/react/dist/docs";
```

## Use

```tsx
import { Button } from "@ctrl-ui/react/ui/button";

<Button>Save</Button>
```

Import paths mirror the registry tree. To ship less CSS, import `styles/theme.css` and only the recipes and effects your components use.

Each component's docs ship at `dist/docs/<id>.md` (exports, composition, usage example, anatomy, knobs) and match the installed version, so read them before the online docs, which follow the latest release.

## Text and class names

Render text with `Text` and `Heading`. Size, tone, and weight are props; `className` carries layout only:

```tsx
import { Text } from "@ctrl-ui/react/ui/typography";

<Text size="caption" tone="muted">Saved</Text>
```

Merge class names with the package's `cn`. A bare `twMerge` reads `text-micro` as a text color and silently drops it next to `text-muted-foreground`. Add your own type rungs on top of `withControlUiMerge` instead of starting a second merger:

```ts
import { withControlUiMerge } from "@ctrl-ui/react/lib/cn";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({ extend: { classGroups: { "font-size": [{ text: ["hero"] }] } } }, withControlUiMerge);
```

Controls size their own text: pick the control's `size`, or set its `--cui-*-font-size` knob in your theme, rather than wrapping the label in a `text-*` span.

## Lint rules

These rules keep call sites honest. They come from one policy (`lint/class-policy.mjs`) and ship for Biome, ESLint, and oxlint, except the stylesheet rule, which is Biome only:

- `no-component-style-classes` errors when `className` on a component imported from `@ctrl-ui/react` (or a `components/control-ui` directory) sets what the component owns: colors, type, padding, borders, radius, shadows, filters, state styles such as `hover:` and `data-[…]:`, arbitrary properties that paint (`[background:…]`), or `!important`. Every `text-*` class counts except alignment and wrapping (`text-center`, `text-pretty`, `text-ellipsis`…). The rule also reads string constants the `className` references in the same file, and the `className` of the element passed to the component's `render` prop. On any other element, it errors on classes that reach into a component's parts, such as `[&_[data-slot=trigger]]:` or `*:data-[slot=icon]:`. Layout classes (`flex`, `gap-*`, widths, heights, margins, placement) stay allowed. Restyle through the component's props or its `--cui-*` knobs instead.
- `no-component-style-props` applies the same boundary to `style`: `--cui-*` knobs and layout keys pass, while paint keys error (`color`, `background`, `font*`, `padding*`, `border*`, `boxShadow`, `opacity`, `filter`…). It also checks same-file constant objects and the element passed to `render`. When the paint is data, such as a user-picked fill, put it on a plain element of your own and let the component inherit it.
- `no-component-part-css` errors when a stylesheet paints a component part: a rule whose subject is `[data-slot]`, `[data-control-family]`, another `[data-control…]` attribute, or a `.cui-…` class, including nested `&` rules and `@apply`. Setting the part's `--cui-*` knobs and layout there stays allowed. The preset skips installed Control UI source under `components/control-ui`.
- Paint-free components own no look, so both component rules treat them like plain elements: `RevealScope` can be the painted row or card itself, through `className`, `style`, or its `render` element. Part selectors on it still error, and `Reveal` keeps the full rule because its recipe owns opacity.
- `no-raw-type-classes` errors on text sizes in any `className`: the type rungs, Tailwind's `text-xs`…`text-9xl`, and arbitrary `text-[13px]`. It reaches beyond Control UI, so adopt it folder by folder while you migrate.

The Biome rules need Biome 2.5.0 or later: the preset scopes the stylesheet rule with plugin `includes`.

Biome, extending the shipped preset so rules added later arrive with the package update:

```json
{
  "extends": ["@ctrl-ui/react/biome"],
  "overrides": [{ "includes": ["src/features/**"], "plugins": ["./node_modules/@ctrl-ui/react/lint/no-raw-type-classes.grit"] }]
}
```

ESLint flat config:

```js
import controlUi from "@ctrl-ui/react/eslint-plugin";

export default [
  {
    plugins: { "control-ui": controlUi },
    rules: { "control-ui/no-component-style-classes": "error", "control-ui/no-component-style-props": "error" },
  },
];
```

oxlint, through its JS plugin support:

```json
{
  "jsPlugins": ["@ctrl-ui/react/eslint-plugin"],
  "rules": { "control-ui/no-component-style-classes": "error", "control-ui/no-component-style-props": "error" }
}
```

When your app imports components through its own wrapper package or folder, declare that path so the rules follow those imports too:

```js
const options = { importSources: ["@acme/ui/components/"] };
rules: { "control-ui/no-component-style-classes": ["error", options], "control-ui/no-component-style-props": ["error", options] }
```

Biome's Grit plugins take no options, so the package ships `control-ui-grit` to write the rules with your paths. Run it on install so a package update regenerates them, gitignore `.control-ui`, and list the generated `no-component-style-classes.grit`, `no-component-style-props.grit`, and `no-component-part-css.grit` from `./.control-ui/` under `plugins` in place of the preset:

```json
{ "scripts": { "postinstall": "control-ui-grit --import-source=@acme/ui/components/ --out=.control-ui" } }
```

## Customize

Your application owns its theme. Override the library's neutral defaults in your CSS:

```css
:root {
  --primary: oklch(0.45 0.18 260);
  --radius: 4px;
}
.dark {
  --primary: oklch(0.78 0.1 260);
}
```

Component knobs customize one instance:

```tsx
<Button style={{ "--cui-button-radius": "4px" }}>Save</Button>
```

For scoped themes, behavior choices, or adornments, pass your own `ControlUiSkin` to the optional provider. Define configurations containing render functions in a client module:

```tsx
"use client";

import type { ReactNode } from "react";
import type { ControlUiSkin } from "@ctrl-ui/react/skin";
import { SkinProvider } from "@ctrl-ui/react/skin-provider";

const skin: ControlUiSkin = { id: "acme", indicators: { sidebar: "hover" } };

export function AppTheme({ children }: { children: ReactNode }) {
  return <SkinProvider skin={skin}><div data-skin="acme">{children}</div></SkinProvider>;
}
```

Scope the corresponding CSS to `[data-skin="acme"]`. Portalled surfaces carry the provider's id, so they receive the same theme. With no provider, portals inherit the root theme. Each provider owns its subtree; there is no global skin singleton.

To draw every built-in glyph from your own icon set, set `icons` on the skin. Keys are semantic (`chevronDown`, `close`, `check`, `success`, `spinner`, …; see `SkinIconName`) and each value is a component that receives SVG props. Unset keys keep the default lucide or inline glyph, and icons passed as children or props still win per instance. Keep the map at module scope or memoized so icon identities stay stable:

```tsx
import type { ControlUiSkin, SkinIcons } from "@ctrl-ui/react/skin";

const icons: SkinIcons = { chevronDown: AcmeChevronDown, close: AcmeClose, spinner: AcmeSpinner };
const skin: ControlUiSkin = { id: "acme", icons };
```

Use `useSkinIcon(name, Fallback)` from `@ctrl-ui/react/skin-provider` to give your own components the same override.

### Use the Refined skin

The Refined skin is the only one in the package; the others install from the [registry](https://control-ui.dev/skins). Import its two stylesheets after the package styles:

```css
@import "@ctrl-ui/react/styles/index.css";
@import "@ctrl-ui/react/styles/skins/refined/skin-theme.css";
@import "@ctrl-ui/react/styles/skins/refined/skin.css";
```

Then set `data-skin="refined"` on `<html>` and pass its config to the provider:

```tsx
"use client";

import type { ReactNode } from "react";
import { SkinProvider } from "@ctrl-ui/react/skin-provider";
import { skin } from "@ctrl-ui/react/skins/refined";

export function AppTheme({ children }: { children: ReactNode }) {
  return <SkinProvider skin={skin}>{children}</SkinProvider>;
}
```

## Optional peers

Install a peer only when you import an entry that needs it.

| Entry | Peers |
| --- | --- |
| `ui/calendar` | `react-day-picker` |
| `ui/chart`, `ui/chart-cartesian`, `ui/chart-marks`, `ui/chart-polar`, `ui/chart-series` | `@tanstack/charts` |
| `ui/code` | `@tanstack/react-virtual`, `shiki` |
| `ui/code-diff`, `ui/markdown-components` | `@tanstack/react-virtual`, `diff`, `shiki` |
| `code-diff-selection` | `diff` |
| `ui/command`, `model-switcher` | `cmdk` |
| `ui/emoji-picker` | `frimousse` |
| `ui/flow` | `@xyflow/react` |
| `ui/markdown`, `markdown-block` | `@tanstack/react-virtual`, `diff`, `shiki`, `streamdown` |
| `ui/phone-input` | `cmdk`, `libphonenumber-js`, `react-phone-number-input` |
| `ui/resizable`, `blocks/design-canvas`, `blocks/file-explorer` | `react-resizable-panels` |
| `chat-composer-editor` | `prosemirror-commands`, `prosemirror-history`, `prosemirror-keymap`, `prosemirror-model`, `prosemirror-state`, `prosemirror-view` |
| `markdown-editor`, `blocks/discussion-markdown-input` | `@lezer/markdown`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-table`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit` |
| `markdown-editor-live` | `@codemirror/commands`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/state`, `@codemirror/view`, `@lezer/common`, `@lezer/markdown` |
| `blocks/discussion` | `@lezer/markdown`, `@tanstack/react-virtual`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-table`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `diff`, `shiki`, `streamdown` |
| `email/email`, `email/email-brand`, `email/email-footer` | `react-email` |
| `email/email-code`, `email/templates` | `@lezer/markdown`, `react-email` |
| `lib/phone-number` | `react-phone-number-input`, `zod` |

`ui/flow` also needs the React Flow structural stylesheet. It ships in an `xyflow` layer, so declare that layer after Tailwind's `base` and before the recipes:

```css
@layer theme, base, xyflow, components, utilities;
@import "tailwindcss";
@import "@xyflow/react/dist/base.css";
```
