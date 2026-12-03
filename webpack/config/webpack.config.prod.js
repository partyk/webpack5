const path = require('node:path');
const pkg = require('./../../package.json');
// eslint-disable-next-line no-path-concat
const rootDir = path.resolve(__dirname + './../../');

const config = {
    pkg,
    dir: {
        src: 'src',
        dist: 'dist',
    },
    path: {
        root: rootDir,
        src: path.resolve(rootDir, 'src'),
        dist: path.resolve(rootDir, 'dist'),
        temp: path.resolve(rootDir, 'temp/webpack'),
        assets: path.resolve(rootDir, 'dist/assets'),
        node_modules: path.resolve(rootDir, 'node_modules'),
        publicPath: '/',
        publicPathAssets: '/assets/',
        // zdroje ikon a generovane soubory
        // iconsFont: path.resolve(rootDir, 'src/icons'),
        // iconsSvg: path.resolve(rootDir, 'src/images/icons'),
        // tempFonts: path.resolve(rootDir, 'temp/webpack/fonts/icons'),
        // tempScss: path.resolve(rootDir, 'temp/webpack/scss'),
    },
    // PurgeCSS se zapina jen pres --env purge
    // purge: {
    //     content: [
    //         path.join(rootDir, 'src/template/**/*.html'),
    //         path.join(rootDir, 'src/js/**/*.{js,vue}'),
    //     ],
    //     // adresare, jejichz zmena vyvola pri watch nove zpracovani stylu
    //     watchDirs: [
    //         path.resolve(rootDir, 'src/template'),
    //         path.resolve(rootDir, 'src/js'),
    //     ],
    //     safelist: {
    //         standard: [/^icon-/],
    //     },
    // },
};

module.exports = config;
