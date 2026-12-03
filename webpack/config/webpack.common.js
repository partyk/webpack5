const config = require('./webpack.config');
const path = require('path');
const entry = require('./webpack.entry');
const {merge} = require('webpack-merge');
// loader
const loaders = require('./../loaders/index');
// plugins
const plugins = require('./../plugins/index');

module.exports = merge(
    {
        entry,
        mode: 'development',
        // a complete list of "stats" setting is on https://webpack.js.org/configuration/stats/
        resolve: {
            extensions: ['.vue', '.js'/*, '.css', '.tsx', '.ts','.json' */],
            modules: [
                path.resolve(config.path.root, 'node_modules'),
            ],
            alias: {
                '@src': path.resolve(config.path.root, 'src'),
                '@js': path.resolve(config.path.root, 'src', 'js'),
                '@scss': path.resolve(config.path.root, 'src', 'scss'),
                '@images': path.resolve(config.path.root, 'src', 'images'),
                '@temp': path.resolve(config.path.root, 'temp'),
                '@node_modules': path.resolve(config.path.root, 'node_modules'),
            },
        },
        output: {
            path: path.resolve(config.path.assets),
            publicPath: path.resolve(config.path.publicPathAssets),
            clean: true,
        },
        plugins: [
            plugins.define({
                // feature flags pro Vue 3
                __VUE_OPTIONS_API__: true,
                __VUE_PROD_DEVTOOLS__: false,
                __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
            }),
            plugins.clean(),
            plugins.copy(),
            plugins.miniCssExtract(),
            // plugins.imageMin(),
            plugins.webpackBar(),
            // plugins.manifest(),
            plugins.ESLint({
                failOnError: process.env.NODE_ENV === 'production',
                // configType: 'eslintrc',
                extensions: [
                    '.js',
                    '.vue',
                ],
            }),
            plugins.htmlWebpack({
                ver: Math.floor(Math.random() * (100000 - 1) + 1),
                filename: path.resolve(config.path.dist, 'index.html'),
                template: path.resolve(config.path.src, 'template/index.html'),
                inject: false,
                hash: true,
            }),
        ],
    },
    loaders.vue(),
    loaders.javaScript(),
    loaders.styleCSS({
        exclude: [
            path.resolve(config.path.src, 'css'),
        ],
    }),
    loaders.styleCSS({
        include: [
            path.resolve(config.path.src, 'css'),
        ],
        finalLoader: {
            type: 'miniCssExtrac',
        },
        purge: true, // ucinne jen s --env purge
    }),
    loaders.styleLess({
        exclude: [
            path.resolve(config.path.src, 'less'),
        ],
    }),
    loaders.styleLess({
        include: [
            path.resolve(config.path.src, 'less'),
        ],
        finalLoader: {
            type: 'miniCssExtrac',
        },
        purge: true, // ucinne jen s --env purge
    }),
    loaders.styleScss({
        exclude: [
            path.resolve(config.path.src, 'scss'),
        ],
    }),
    loaders.styleScss({
        include: [
            path.resolve(config.path.src, 'scss'),
        ],
        finalLoader: {
            type: 'miniCssExtrac',
        },
        purge: true, // ucinne jen s --env purge
    }),
    loaders.imageMinimizer(),
    // loaders.imageMin(),
);
