/* config for develop mode */
const {merge} = require('webpack-merge');
const common = require('./webpack.common');
const {fileCache} = require('./webpack.cache');
const hasEnv = require('./../libs/hasEnv');
// plugins
const {terser} = require('./../modules/index');

module.exports = merge(common, {
    mode: 'production',
    // filesystem cache v produkci jen s --env cache
    ...(hasEnv('cache') ? {cache: fileCache} : {}),
    // https://webpack.js.org/configuration/performance/
    performance: {
        hints: 'warning',
    },
    stats: {
        preset: 'minimal',
    },
    ...terser(),
});
