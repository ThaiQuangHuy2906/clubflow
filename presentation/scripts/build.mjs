#!/usr/bin/env node
/**
 * Zero-dependency build script for the ClubFlow PA6 Web Presentation.
 * Produces:
 *   1. dist/      - Modular production web build (fonts, screenshots, styles.css, presentation.js, index.html)
 *   2. offline/   - Single-file 100% self-contained offline HTML (inlined WOFF2 fonts, PNGs, CSS, JS)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const OFFLINE = path.join(ROOT, 'offline');

const FONT_DEFS = [
  { family: 'Be Vietnam Pro', weight: 400, file: 'be-vietnam-pro-latin-400-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'Be Vietnam Pro', weight: 500, file: 'be-vietnam-pro-latin-500-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'Be Vietnam Pro', weight: 600, file: 'be-vietnam-pro-latin-600-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'Be Vietnam Pro', weight: 700, file: 'be-vietnam-pro-latin-700-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'Be Vietnam Pro', weight: 800, file: 'be-vietnam-pro-latin-800-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'Be Vietnam Pro', weight: 400, file: 'be-vietnam-pro-vietnamese-400-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'Be Vietnam Pro', weight: 500, file: 'be-vietnam-pro-vietnamese-500-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'Be Vietnam Pro', weight: 600, file: 'be-vietnam-pro-vietnamese-600-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'Be Vietnam Pro', weight: 700, file: 'be-vietnam-pro-vietnamese-700-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'Be Vietnam Pro', weight: 800, file: 'be-vietnam-pro-vietnamese-800-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'JetBrains Mono', weight: 400, file: 'jetbrains-mono-latin-400-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'JetBrains Mono', weight: 600, file: 'jetbrains-mono-latin-600-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'JetBrains Mono', weight: 700, file: 'jetbrains-mono-latin-700-normal.woff2', range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  { family: 'JetBrains Mono', weight: 400, file: 'jetbrains-mono-vietnamese-400-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'JetBrains Mono', weight: 600, file: 'jetbrains-mono-vietnamese-600-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
  { family: 'JetBrains Mono', weight: 700, file: 'jetbrains-mono-vietnamese-700-normal.woff2', range: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9' },
];

const CSS_ORDER = [
  'styles/tokens.css',
  'styles/stage.css',
  'styles/slides.css',
  'styles/presenter.css',
];

const JS_ORDER = [
  'content/slides-data.js',
  'diagrams/lifecycle-diagram.js',
  'diagrams/architecture-diagram.js',
  'slides/slide1-scope.js',
  'slides/slide2-architecture.js',
  'slides/slide3-limitations.js',
  'engine/motion.js',
  'engine/presenter.js',
  'engine/deck.js',
];

const SCREENSHOTS = [
  { token: '__ASSET_APPLICANT_RESULTS__', file: 'applicant-results-crop.png' },
  { token: '__ASSET_SCHEDULE_UNSAVED__', file: 'schedule-unsaved-preview-crop.png' },
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readUtf8(filePath) {
  return fs.readFileSync(filePath, 'utf8').replace(/\r\n?/g, '\n');
}

function stripEsmSyntax(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '')
    .replace(/^\s*export\s+(?=(const|let|var|function|class)\b)/gm, '');
}

function buildFontCss(inlineBase64) {
  return FONT_DEFS.map((f) => {
    const abs = path.join(SRC, 'assets', 'fonts', f.file);
    let srcUrl;
    if (inlineBase64) {
      const b64 = fs.readFileSync(abs).toString('base64');
      srcUrl = `data:font/woff2;base64,${b64}`;
    } else {
      srcUrl = `./fonts/${f.file}`;
    }
    return `@font-face {\n  font-family: '${f.family}';\n  font-style: normal;\n  font-weight: ${f.weight};\n  font-display: block;\n  src: url('${srcUrl}') format('woff2');\n  unicode-range: ${f.range};\n}`;
  }).join('\n\n');
}

function buildCombinedCss(inlineFonts) {
  const parts = [buildFontCss(inlineFonts)];
  for (const rel of CSS_ORDER) {
    parts.push(`/* === ${rel} === */\n` + readUtf8(path.join(SRC, rel)));
  }
  return parts.join('\n\n');
}

function buildCombinedJs(inlineImages) {
  const chunks = JS_ORDER.map((rel) => {
    const raw = readUtf8(path.join(SRC, rel));
    return `  // === ${rel} ===\n` + stripEsmSyntax(raw);
  });

  let bundle = `(function () {\n  'use strict';\n\n${chunks.join('\n\n')}\n})();\n`;

  for (const shot of SCREENSHOTS) {
    const abs = path.join(SRC, 'assets', 'screenshots', shot.file);
    let replacement;
    if (inlineImages) {
      const b64 = fs.readFileSync(abs).toString('base64');
      replacement = `data:image/png;base64,${b64}`;
    } else {
      replacement = `./assets/screenshots/${shot.file}`;
    }
    bundle = bundle.replaceAll(shot.token, replacement);
  }

  return bundle;
}

function buildThirdPartyLicenses() {
  const beLicense = readUtf8(path.join(SRC, 'assets', 'fonts', 'LICENSE-BeVietnamPro-OFL-1.1.txt'));
  const jbLicense = readUtf8(path.join(SRC, 'assets', 'fonts', 'LICENSE-JetBrainsMono-OFL-1.1.txt'));
  return [
    'CLUBFLOW FINAL PROJECT PRESENTATION - THIRD-PARTY FONT LICENSES',
    '================================================================',
    '',
    '1. Be Vietnam Pro (SIL Open Font License 1.1)',
    '---------------------------------------------',
    beLicense.trim(),
    '',
    '2. JetBrains Mono (SIL Open Font License 1.1)',
    '---------------------------------------------',
    jbLicense.trim(),
    '',
  ].join('\n');
}

function verifyTypographyRules(sourceFiles) {
  const forbidden = [
    { char: '\u2014', name: 'Em Dash (U+2014)' },
    { char: '\u00B7', name: 'Middle Dot (U+00B7)' },
  ];
  const violations = [];
  for (const rel of sourceFiles) {
    const text = readUtf8(path.join(SRC, rel));
    for (const rule of forbidden) {
      if (text.includes(rule.char)) {
        violations.push(`${rel} contains forbidden ${rule.name}`);
      }
    }
  }
  if (violations.length) {
    throw new Error(`Typography rule violation:\n  - ${violations.join('\n  - ')}`);
  }
}

function main() {
  // Check forbidden decorative characters across all slide content & diagram modules
  verifyTypographyRules([
    'content/slides-data.js',
    'diagrams/lifecycle-diagram.js',
    'diagrams/architecture-diagram.js',
    'slides/slide1-scope.js',
    'slides/slide2-architecture.js',
    'slides/slide3-limitations.js',
  ]);

  const template = readUtf8(path.join(SRC, 'template.html'));
  const licensesText = buildThirdPartyLicenses();

  // 1. Modular production web build (dist/)
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(path.join(DIST, 'assets', 'fonts'));
  ensureDir(path.join(DIST, 'assets', 'screenshots'));

  for (const f of FONT_DEFS) {
    fs.copyFileSync(
      path.join(SRC, 'assets', 'fonts', f.file),
      path.join(DIST, 'assets', 'fonts', f.file)
    );
  }
  for (const shot of SCREENSHOTS) {
    fs.copyFileSync(
      path.join(SRC, 'assets', 'screenshots', shot.file),
      path.join(DIST, 'assets', 'screenshots', shot.file)
    );
  }

  const distCss = buildCombinedCss(false);
  const distJs = buildCombinedJs(false);
  fs.writeFileSync(path.join(DIST, 'assets', 'styles.css'), distCss, 'utf8');
  fs.writeFileSync(path.join(DIST, 'assets', 'presentation.js'), distJs, 'utf8');

  const distHtml = template
    .replace('<!-- __STYLES__ -->', '<link rel="stylesheet" href="./assets/styles.css" />')
    .replace('<!-- __SCRIPTS__ -->', '<script defer src="./assets/presentation.js"></script>');
  fs.writeFileSync(path.join(DIST, 'index.html'), distHtml, 'utf8');
  fs.writeFileSync(path.join(DIST, 'THIRD-PARTY-LICENSES.txt'), licensesText, 'utf8');

  // 2. Single-file 100% offline presentation package (offline/)
  fs.rmSync(OFFLINE, { recursive: true, force: true });
  ensureDir(OFFLINE);

  const offlineCss = buildCombinedCss(true);
  const offlineJs = buildCombinedJs(true);
  const offlineHtml = template
    .replace('<!-- __STYLES__ -->', `<style>\n${offlineCss}\n  </style>`)
    .replace('<!-- __SCRIPTS__ -->', `<script>\n${offlineJs}\n  </script>`);

  const offlinePath = path.join(OFFLINE, 'ClubFlow-Presentation-Offline.html');
  fs.writeFileSync(offlinePath, offlineHtml, 'utf8');
  fs.writeFileSync(path.join(OFFLINE, 'THIRD-PARTY-LICENSES.txt'), licensesText, 'utf8');
  fs.writeFileSync(
    path.join(OFFLINE, 'open-presentation.bat'),
    '@echo off\r\nstart "" "%~dp0ClubFlow-Presentation-Offline.html"\r\n',
    'utf8'
  );

  // Sanity check: zero unresolved tokens and zero external http(s) URLs in offline build
  for (const shot of SCREENSHOTS) {
    if (distJs.includes(shot.token) || offlineJs.includes(shot.token)) {
      throw new Error(`Unresolved asset token: ${shot.token}`);
    }
  }
  const externalUrls = (offlineHtml.match(/https?:\/\/[^\s"'<>]+/gi) || []).filter(
    (u) => u !== 'http://www.w3.org/2000/svg'
  );
  if (externalUrls.length) {
    throw new Error(`External URL found in offline HTML: ${externalUrls.join(', ')}`);
  }

  console.log(`Built modular web bundle: ${DIST}`);
  console.log(`  dist/index.html (${fs.statSync(path.join(DIST, 'index.html')).size} B)`);
  console.log(`  dist/assets/styles.css (${fs.statSync(path.join(DIST, 'assets', 'styles.css')).size} B)`);
  console.log(`  dist/assets/presentation.js (${fs.statSync(path.join(DIST, 'assets', 'presentation.js')).size} B)`);
  console.log(`Built single-file offline bundle: ${offlinePath} (${(fs.statSync(offlinePath).size / 1024).toFixed(1)} KB)`);
  console.log('Typography & offline checks: 0 Em Dashes, 0 Middle Dots, 0 External URLs.');
}

main();
