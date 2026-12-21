# Handoff for Academy and Rewind

Implemented locally on 2026-12-20. Browser automation remains pending.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md)

## Delivered behavior

The shared Sass theme ships four opt-in palettes, local typefaces and chevron artwork. Existing theme keys and the default are preserved. Storybook has a searchable Figma index, four responsive previews and new calendar, filter and link examples. Material and NGX components retain their existing APIs.

## Acceptance and verification evidence

| Check         | Method                                                            | Result  | Evidence                                                                                                                                                                                                                  |
| ------------- | ----------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-001        | Inspect tokens and rendered controls                              | Pass    | Checked 19 foreground and background pairs per mode. Minimum measured contrast was 5.69 to 1. All four Material subject selects worked in Chrome at 390px.                                                                |
| AC-002        | Playwright request test and Chrome                                | Pass    | All 50 unique set IDs map to built stories. Search narrowed 50 sets to Calendar and preserved the chosen theme on navigation.                                                                                             |
| AC-003        | Chrome desktop and 390px emulation                                | Pass    | Checked blank title validation, preview, save, filtering after completion, paging, sorting, retry, submission, calendar ranges, keyboard focus and disabled links. The examples use local data.                           |
| AC-004        | `CI=true npm run verify` with Node 22.23.3                        | Pass    | Library, demo, Storybook type checks and static build, packed Angular consumer and Sass exports passed. CI mode avoids the local native Angular cache failure. Existing Sass deprecation and bundle-size warnings remain. |
| Browser suite | `npm test -- tests/learning.spec.ts --workers=1 --max-failures=1` | Blocked | Request test passed. macOS denied the headless Chromium Mach port registration before the first browser test. The remaining browser cases and full regression suite require a runner that supports Chromium.              |

Each of the four final preview scans in Storybook reported 37 passes, zero violations and one inconclusive rule for contrast. The manual token measurements above cover the palette pairs, while some rendered Material controls still require human contrast review.

## Contract and consumer handoff

No dependent repository changes, deployment or publication. A future package release can expose the four theme keys to the shell. See [the integration guide](../../docs/figma-components.md) for the global selector, contrast mapping, bundled assets and native link and filter patterns.

## Remaining work and next action

Run `npm test` after `npm run verify` on a Chromium-capable runner. The new coverage lives in `tests/learning.spec.ts` and `tests/themes.spec.ts`.

## Context maintenance

README and the feature index link to the local work. The existing public Sass entry point, Material composition and development commands stay the same.
