# ngx-workshop-design-system

Angular **21.1.0** · Material/CDK **21.1.0** · Storybook **10.6.3**

The shared visual foundation for Ngx Workshop: midnight surfaces, electric cyan, magenta and signal red, angular HUD frames, technical typography and original wireframe details.

```sh
npm ci
npm run storybook
```

Open http://localhost:6006. Start with **Start here → Workshop frequency → Overview**.
Open **Foundations → Workshop UI → Component Sets** for the [Figma component index and theme guide](docs/figma-components.md). Compare Academy and Rewind in light and dark, or try the interactive workshop previews.

Explore **Material → Catalog → Overview** for the searchable index of all 36 installed Material UI families, with 92 new state stories and working interactions. See the [coverage matrix](docs/material-coverage.md).
The toolbar switches Neon, Neutral, Light / Daylight, Amber / Dawn, Amber / Dusk, Teal Light/Dark, NASA Light/Dark, Reese’s Light/Dark, Academy Light/Dark and Rewind Light/Dark themes, including Material overlays.
Daylight pairs pale surfaces with deep cyan and magenta; Dusk draws on amber city light, sage accents and olive-charcoal shadows. Dawn is its light counterpart, with warm ivory, amber, olive and terracotta.
The Teal pair combines teal, orange and gold on ivory or deep indigo surfaces.
NASA pairs insignia blue/red with cool white or near-black surfaces, Inter headings, Public Sans body text and DM Mono labels. Grid panels include a faint repeating insignia. Fonts and artwork are bundled for offline use.
Reese’s pairs vibrant orange, bright yellow and rich chocolate with cream or chocolate surfaces, preserving the default typography. Grid panels use a soft staggered wordmark pattern without grid lines.
`npm start` runs the same showcase as a standalone Angular application on port 4200.

![HUD design system preview](docs/images/hud-preview.png)

## Workspace

| Project                    | Purpose                                                             |
| -------------------------- | ------------------------------------------------------------------- |
| `projects/ngx-workshop-ui` | Packaged `@tmdjr/ngx-workshop-design-system` library and Sass theme |
| `projects/storybook`       | Storybook catalog and standalone showcase application               |

Included: token/typography foundations, Material buttons, form fields, selects, checkboxes, toggles, tabs, progress and dialogs; shared `NgxPanel`, `NgxStatus` and `NgxCodeBlock`.
Material controls keep their native APIs. Shared visual treatment uses public Sass override mixins; no private DOM selectors.

## Consume locally

```sh
npm run build
# In an Angular 21.1.0 consuming app:
npm install /absolute/path/to/ngx-workshop-design-system/dist/ngx-workshop-ui
```

Global `styles.scss`:

```scss
@use '@tmdjr/ngx-workshop-design-system/theme' as ngx;
@include ngx.theme();
```

Standalone component:

```ts
import { NgxPanel, NgxStatus, NgxCodeBlock } from '@tmdjr/ngx-workshop-design-system';
// Add these to your component's imports array.
```

```html
<ngx-panel heading="Angular signals" eyebrow="Next workshop">
  <p>Build something reactive.</p>
  <ngx-status label="Registration open" tone="success" />
</ngx-panel>
<ngx-code-block code="npm run build" />
```

Override semantic CSS variables to introduce another palette. Use `data-ngx-theme="neutral"`, `"light"`, `"amber-light"`, `"amber"`, `"teal-light"`, `"teal-dark"`, `"nasa-light"`, `"nasa-dark"`, `"reeses-light"` or `"reeses-dark"` on `<html>` for the included alternatives. See [tokens](docs/tokens.md).

## Workflow and checks

This is a lightweight Markdown adaptation of GitHub Spec Kit, with no Spec Kit CLI dependency.
Read [AGENTS.md](AGENTS.md), the [workflow](.specify/README.md), [constitution](.specify/memory/constitution.md) and [feature index](specs/README.md).
See [development](docs/development.md) for checks and [architecture](docs/architecture.md) for boundaries.
Pushes to `main` publish the Angular-aligned npm package and deploy the static Storybook catalog to
https://design-system.ngx-workshop.io. See [deployment and trusted publishing setup](docs/deployment.md).

Panel variants: [shape, surface and transition guide](docs/panels.md). Use the Storybook panel transition lab to replay boot, glitch and hologram intro/outro sequences.

Button variants: [shape, surface and interaction guide](docs/buttons.md). Apply `NgxButton` beside `mat-flat-button` and explore **Components → Button → Interaction lab** for hover, keyboard-focus and click effects.

Code blocks: [Synthwave ’84 usage and tokens](docs/code.md). Native `<pre><code>` and `NgxCodeBlock` share the code palette; optional languages load standalone parsers. Compare the lightweight renderer with the actual editor under **Components → Code block → CodeMirror parity**.

Overlay depth: [glass backdrops](docs/overlays.md) are shared across CDK-backed modal dialogs and sheets. Menus and selects keep transparent dismissal backdrops. Light palettes include distinct canvas, base and raised surfaces. Workshop Frequency includes an interactive glass/solid/grid preview and live overlay actions.

Shared introductions and Material policy: [NgxEntrance and Sass mixins](docs/entrance.md).

Backgrounds: add one [`<ngx-background />`](docs/backgrounds.md) and the selected theme chooses the design automatically: NASA insignias, Reese’s wordmarks, or the palette-colored lattice. Explore **Foundations → Backgrounds → Theme aware**. Use `design="lattice"` to keep the geometric design in every theme.

Workspace UI: [shared action bars, save feedback and inline indicators](docs/workspace-actions.md). Explore **Components → Action bar → Workspace** for responsive composition and retry intent.

Shared overlay policy: [portal classes and select closing behavior](docs/overlays.md#shared-portal-policy). `theme()` includes the policy; custom compositions can use `overlay-policy()`. Explore **Foundations → Overlay policy** in native-popover and container modes.
