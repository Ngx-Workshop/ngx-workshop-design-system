# Workshop UI in Storybook

[Ngx-Workshop UI Components](https://www.figma.com/design/v0kXPnSMndXtWj4t5h24c0/NGX-Workshop?node-id=3-552) contains 50 component sets. Start with [Component Sets](http://localhost:6006/?path=/story/foundations-workshop-ui--component-sets) after `npm run storybook`. Search by name or Figma state, then open the live example or its Figma source. The theme toolbar controls the index and individual examples. The four preview stories pin their named palette.

| Preview                                                                                    | Headings         | Body and labels | Action fill | Link    | Radius |
| ------------------------------------------------------------------------------------------ | ---------------- | --------------- | ----------- | ------- | ------ |
| [Academy Light](http://localhost:6006/?path=/story/foundations-workshop-ui--academy-light) | DM Serif Display | Inter           | #2249CA     | #2148BD | 10px   |
| [Academy Dark](http://localhost:6006/?path=/story/foundations-workshop-ui--academy-dark)   | DM Serif Display | Inter           | #A3C3FF     | #A9C8FF | 10px   |
| [Rewind Light](http://localhost:6006/?path=/story/foundations-workshop-ui--rewind-light)   | Archivo Black    | Space Grotesk   | #FF69AE     | #5627CA | 4px    |
| [Rewind Dark](http://localhost:6006/?path=/story/foundations-workshop-ui--rewind-dark)     | Archivo Black    | Space Grotesk   | #FF77B8     | #6FFFE2 | 4px    |

## Use in an Angular app

Include the public Sass theme once in the global stylesheet. Apps already including it only need the new theme value after upgrading.

```scss
@use '@tmdjr/ngx-workshop-design-system/theme' as ngx;
@include ngx.theme();
```

Set `data-ngx-theme` on `html` to `academy-light`, `academy-dark`, `rewind-light` or `rewind-dark` so the overlay container inherits the same tokens. Neon remains the default.

Use `--ngx-color-action` with `--ngx-color-on-action` for fills in these four themes. For text actions use `--ngx-color-secondary`. Rewind Light also maps Material primary ink to purple for contrast on cream. The filled action stays pink. Code keeps the Synthwave palette and uses IBM Plex Mono.

```html
<a ngxTextLink href="/workshops">View workshops</a>
<a ngxTextLink role="link" aria-disabled="true">Workshop unavailable</a>
<button mat-flat-button ngxButton shape="chevron" motion="none">Run tests</button>

<mat-chip-listbox ngxFilterGroup aria-label="Filter workshops">
  <mat-chip-option value="all" selected>All</mat-chip-option>
  <mat-chip-option value="active">In progress</mat-chip-option>
  <mat-chip-option value="done">Completed</mat-chip-option>
</mat-chip-listbox>
```

`ngxTextLink` and `ngxFilterGroup` are style hooks. Omit href, router bindings and click handlers on a disabled anchor. Import Material buttons, chips and the existing NgxButton directive where used. The application owns filter state.

## Coverage

The [component map](../projects/storybook/src/learning/component-sets.ts) follows the Figma page order. Forty-one sets use Angular Material, including shared examples for button variants and text inputs. Nine use NGX patterns and primitives. The search terms reflect the 179 named states in Figma across four palettes. Some states share an example and appear through interaction, such as keyboard focus, hover, open overlays and sort direction.

Each preview uses local fixtures. The table has 12 sortable workshops and begins on page one. Continue advances the lesson count. Saving, retrying, running tests and submitting answers simulate feedback without contacting services. The inline confirmation and notification show persistent examples. Use the Material dialog and snackbar stories for actual overlay behavior.

The package embeds the four Figma chevron fills and Latin WOFF2 subsets from Fontsource (DM Serif Display, Archivo Black and Space Grotesk 5.3.1, IBM Plex Mono 5.3.2). Inter is shared with NASA. The adjacent OFL files ship with the Sass source. No runtime font or Figma asset requests are needed.
