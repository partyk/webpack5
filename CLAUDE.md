# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Webpack 5 + Babel + Vue 3 + CSS/LESS/SCSS (PostCSS) build template ("devstack"). It is not an application: `src/` holds sample content that exercises the pipeline. There are no tests (`npm test` always fails), so changes are verified by building.

## Branch state: `develop/eslint-9x`

ESLint 10 with flat config (`eslint.config.js`, checked 2026-12-03). The shared config `eslint-config-standart-partyk` 3.x is linked from the sibling folder (`file:../eslint-config-standart`), so that folder must exist and have its own `npm install` done. Replace the link with the npm version once 3.x is published.

`npx eslint .` baseline: 2 errors, 27 warnings (the build lints only files in the bundle and passes).

## Commands

Node version is in `.nvmrc` (`nvm use`), then `npm ci`.

```bash
npm run dev                      # development build + watch
npm run dev -- --no-watch        # one-off development build
npm start                        # like dev, but skips cleanUp
npm run dev:server               # http://localhost:8080/, static files from dist/
npm run build                    # production build into dist/
npm run build:cache              # production with filesystem cache
npm run build:purge              # production with PurgeCSS (dev:purge for watch)
npm run build -- --env pngquant  # lossy PNG compression
npm run generateIcons            # icon font + SVG icon list into temp/webpack
npm run cleanUp                  # empty temp/webpack except cache (cleanUp:all removes cache too)
npm run download                 # fetch external CSS into temp/webpack
```

`dev`, `start`, `dev:purge` and `dev:server` do not exit on their own.

## Architecture

**Config composition.** `webpack/config/webpack.{dev,prod,devServer}.js` each `merge` over `webpack.common.js`. Common is assembled from factory functions, one per file, in `webpack/loaders/`, `webpack/plugins/` and `webpack/modules/` (optimization), each exported through the folder's `index.js`. Add a loader or plugin as a new factory there rather than inline in common.

**Settings.** Take paths from `config.path.*` in `webpack/config/webpack.config.js`. It merges `webpack.config.prod.js` (the base settings for all modes, despite the name) with an optional, gitignored `webpack.config.local.js`, which is where local overrides belong. The icon paths and the `purge` block in `webpack.config.prod.js` are required by the npm scripts and loaders.

**Flags.** Mode and options come from `--env` flags, which may repeat; read them with `webpack/libs/hasEnv.js`. `libs/isProduction.js` is `hasEnv('production')`.

**Styles.** Each of CSS, LESS and SCSS is registered twice in common: files under `src/css`, `src/less` or `src/scss` are extracted to separate files (MiniCssExtract, eligible for PurgeCSS), and styles imported from anywhere else are injected with `style-loader`. `libs/getFinalStyleLoader.js` picks between them (the type key is spelled `miniCssExtrac`). All three share the PostCSS chain in `loaders/webpack.postCSS.js`.

**Entries.** `webpack/config/webpack.entry.js` defines one JS entry (`src/js/src/index.js`, which dynamically imports core-js, regenerator and `src/js/main/`) and three style-only entries. `src/template/index.html` is rendered to `dist/index.html` with `inject: false`, so the template places the asset tags itself.

**Generated files.** The npm `pre*` hooks run `webpack/script/` to produce the icon font from `src/icons` and the SCSS `$icons` list from `src/images/icons` into `temp/webpack`. SCSS imports them through the `@temp` alias, so calling `npx webpack` directly on a clean clone fails. Do not edit `temp/`, `dist/assets/` or `dist/index.html`.

**Cache.** `config/webpack.cache.js` keeps a separate filesystem cache per combination of `--env` flags; dev and devServer always use it, production only with `--env cache`.

## Constraints

- Rules come from the shared config; add project rules or globals in `eslint.config.js`. Formatting rules are named `@stylistic/*`.
- ESLint errors fail the build. `failOnError` in common also keys off `NODE_ENV=production`, which the npm scripts do not set; setting it makes the build crash with `HookWebpackError`.
- In `plugins/webpack.cssnano.js`, settings go through `options`; the `ie 8` browserslist entry (keeps pixrem px fallbacks) and `normalizeCharset.add` (marks the encoding of CSS containing icons) are intentional.
- Browser targets for Babel are set in `.babelrc`.
- Code style: 4 spaces, single quotes, semicolons, no spaces inside object braces, trailing commas in multiline literals. Node globals are enabled only for `webpack/` and `eslint.config.js`. Working tree files use CRLF.
- `projects/*` branches are long-lived variants and are not merged back into `main`.
