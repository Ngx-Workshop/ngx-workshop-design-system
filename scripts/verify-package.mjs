import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const temp = mkdtempSync(path.join(root, '.consumer-'));
try {
  execFileSync('npm', ['pack', '--pack-destination', temp], {
    cwd: path.join(root, 'dist/ngx-workshop-ui'),
    stdio: 'pipe',
  });
  const { readdirSync } = await import('node:fs');
  const tar = path.join(
    temp,
    readdirSync(temp).find((f) => f.endsWith('.tgz')),
  );
  const target = path.join(temp, 'node_modules/@tmdjr/ngx-workshop-design-system');
  mkdirSync(target, { recursive: true });
  execFileSync('tar', ['-xzf', tar, '--strip-components=1', '-C', target]);
  writeFileSync(
    path.join(temp, 'consumer.ts'),
    `import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {NgxActionBar,NgxSaveFeedback,NgxInlineStatus,NgxSaveState,NgxInlineStatusTone,NgxBackground,NgxEntrance,NgxPanel,NgxStatus,NgxCodeBlock,NgxPanelShape,NgxPanelBackground,NgxPanelMotion,NgxButton,NgxButtonShape,NgxCodeLanguage} from '@tmdjr/ngx-workshop-design-system';
@Component({selector:'consumer-test',imports:[NgxActionBar,NgxSaveFeedback,NgxInlineStatus,NgxBackground,NgxPanel,NgxStatus,NgxCodeBlock,NgxButton,NgxEntrance,MatButtonModule],template:'<ngx-action-bar heading="Workspace" [sticky]="false" (heightChange)="height = $event"><ngx-inline-status ngxActionBarIndicators label="Ready" [tone]="statusTone" [announce]="true" /><ngx-save-feedback ngxActionBarFeedback [state]="saveState" name="Reports" [retryable]="true" (retry)="saveState = retryState" /><button mat-flat-button ngxButton>New item</button></ngx-action-bar><ngx-background design="theme" [animated]="false" placement="viewport" [size]="420" [aspectRatio]="0.65" [spacing]="1.1" [rotation]="30" [traceSeed]="42" /><ngx-panel ngxEntrance="grow" [entranceDuration]="420" heading="Consumer" [shape]="shape" [background]="background" [motion]="motion"><ngx-status label="Ready" /></ngx-panel><ngx-code-block code="const ready = true;" [language]="language" contrast="original" [wrap]="true" /><button mat-flat-button ngxButton [shape]="buttonShape" surface="outline" motion="glitch">Execute</button>'})
export class Consumer { height = 0; saveState:NgxSaveState = "error"; retryState:NgxSaveState = "saving"; statusTone:NgxInlineStatusTone = "warning"; language:NgxCodeLanguage="typescript"; buttonShape: NgxButtonShape = "chevron"; shape: NgxPanelShape = "stepped"; background: NgxPanelBackground = "glass"; motion: NgxPanelMotion = "boot"; }`,
  );
  writeFileSync(
    path.join(temp, 'tsconfig.json'),
    JSON.stringify(
      {
        extends: '../tsconfig.json',
        compilerOptions: { paths: {}, outDir: './out' },
        files: ['./consumer.ts'],
      },
      null,
      2,
    ),
  );
  execFileSync(
    process.execPath,
    [
      path.join(root, 'node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js'),
      '-p',
      path.join(temp, 'tsconfig.json'),
    ],
    { stdio: 'inherit' },
  );
  const sass = await import('sass');
  const result = sass.compileString(
    '@use "pkg:@tmdjr/ngx-workshop-design-system/theme" as ngx; @include ngx.theme(); .packed-overlay-policy { @include ngx.overlay-policy(); } .consumer { @include ngx.expansion-theme(); } .warning { @include ngx.warning-slide-toggle(); }',
    {
      importers: [new sass.NodePackageImporter(temp)],
      loadPaths: [path.join(root, 'node_modules')],
    },
  );
  for (const family of [
    'Inter',
    'Public Sans',
    'DM Mono',
    'Archivo Black',
    'Space Grotesk',
    'DM Serif Display',
    'IBM Plex Mono',
  ]) {
    if (!result.css.includes(family)) throw Error(`Missing packaged font: ${family}`);
  }
  if (
    !result.css.includes('data:font/woff2;base64,') ||
    !result.css.includes('data:image/svg+xml,')
  )
    throw Error('Missing embedded NASA assets');
  for (const file of [
    'INTER-OFL.txt',
    'PUBLICSANS-OFL.txt',
    'DMMONO-OFL.txt',
    'NASA-ASSETS.md',
    'archivo-black-OFL.txt',
    'dm-serif-display-OFL.txt',
    'ibm-plex-mono-OFL.txt',
    'space-grotesk-OFL.txt',
  ]) {
    if (!readFileSync(path.join(target, 'styles', file), 'utf8').length)
      throw Error(`Missing asset attribution: ${file}`);
  }
  for (const [name, color] of [
    ['orange', '#ff5d00'],
    ['yellow', '#ffc000'],
    ['chocolate', '#2f1c0b'],
  ]) {
    if (!result.css.includes(`--ngx-reeses-${name}: ${color}`))
      throw Error(`Missing packaged Reese’s reference: ${name}`);
  }
  if (
    !readFileSync(path.join(target, 'styles/REESES-ASSETS.md'), 'utf8').includes('hersheyland.com')
  )
    throw Error('Missing Reese’s source attribution');
  if (
    !readFileSync(path.join(target, 'styles/_reeses.scss'), 'utf8').includes('data:image/svg+xml,')
  )
    throw Error('Missing embedded Reese’s wordmark');
  if (
    !result.css.includes('--ngx-background-pattern-image: var(--ngx-brand-pattern-image)') ||
    !result.css.includes('--ngx-background-lattice-display: none')
  )
    throw Error('Missing packaged automatic background design tokens');
  if (!result.css.includes('--ngx-color-primary: #27f5ef'))
    throw Error('Packaged theme did not emit expected tokens');
  for (const theme of [
    'light',
    'amber-light',
    'amber',
    'teal-light',
    'teal-dark',
    'nasa-light',
    'nasa-dark',
    'reeses-light',
    'reeses-dark',
    'academy-light',
    'academy-dark',
    'rewind-light',
    'rewind-dark',
  ]) {
    if (!result.css.includes(`html[data-ngx-theme=${theme}]`))
      throw Error(`Packaged ${theme} theme is missing`);
  }
  if (
    !result.css.includes('color-scheme: light') ||
    !result.css.includes('--ngx-color-primary: #ffb547')
  )
    throw Error('Packaged light scheme or amber tokens are missing');
  if (
    !result.css.includes('--ngx-code-background: #262335') ||
    !result.css.includes('.ngx-syntax-keyword')
  )
    throw Error('Packaged Synthwave code styles are missing');
  if (
    !readFileSync(path.join(target, 'styles/SYNTHWAVE-LICENSE.txt'), 'utf8').includes(
      '2026 fsegurai',
    )
  )
    throw Error('Missing theme attribution');
  if (
    !result.css.includes('backdrop-filter: blur(var(--ngx-overlay-backdrop-blur') ||
    !result.css.includes('.cdk-overlay-backdrop')
  )
    throw Error('Packaged glass overlay styles are missing');
  if (
    !result.css.includes('.packed-overlay-policy .ngx-select-panel') ||
    !result.css.includes('animation-fill-mode: forwards !important') ||
    !result.css.includes('.packed-overlay-policy .ngx-design-system-overlay') ||
    !result.css.includes(
      '.packed-overlay-policy .ngx-design-system-backdrop:not(.cdk-overlay-transparent-backdrop)',
    )
  )
    throw Error('Missing packaged overlay policy or transparent-backdrop exclusion');
  const policyOnly = sass.compileString(
    '@use "pkg:@tmdjr/ngx-workshop-design-system/theme" as ngx; @include ngx.overlay-policy();',
    {
      importers: [new sass.NodePackageImporter(temp)],
      loadPaths: [path.join(root, 'node_modules')],
    },
  ).css;
  if (!policyOnly.includes('.ngx-select-panel') || !policyOnly.includes('color-scheme: inherit'))
    throw Error('Standalone packaged overlay policy is missing its class contracts');
  if (policyOnly.includes('--mat-sys-primary:') || policyOnly.includes('color-scheme: dark'))
    throw Error('Standalone overlay policy unexpectedly regenerates a Material palette');
  const pkg = JSON.parse(readFileSync(path.join(target, 'package.json'), 'utf8'));
  if (!pkg.exports['.'] || !pkg.exports['./theme']) throw Error('Missing exports');
  console.log(
    'PASS: packed tarball compiles in an Angular consumer and resolves packaged Sass through its public export.',
  );
} finally {
  rmSync(temp, { recursive: true, force: true });
}
