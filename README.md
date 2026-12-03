# webpack5
Webpack 5 devstack

Node.js: *v24.22.1* (see `.nvmrc`)

## Instalation from Git

1.  Download or clone repository
2.  run ```npm install```

## How to run Webpack

1. ```npm start``` – run for developer mode
2. ```npm run build``` – run for production mode
3. ```npm run build:cache``` – production with filesystem cache
4. ```npm run build:purge``` / ```npm run dev:purge``` – remove unused CSS (PurgeCSS)
5. ```npm run build -- --env pngquant``` – lossy PNG compression
6. ```npm run generateIcons``` – icon font from `src/icons`, SVG icon list from `src/images/icons` (runs automatically before the scripts above)
7. ```npm run cleanUp:all``` – delete `temp/webpack` including cache

## Configured files

### webpack.common.js

Config for all modes

### webpack.dev.js

Config overrides for developer mode

### webpack.prod.js

Config overrides for production mode
