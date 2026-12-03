const config = require('./../config/webpack.config');
const hasEnv = require('./../libs/hasEnv');

/* plugins */
const plugins = require('./../plugins/index');

const getPurgePlugins = () => {
    const {watchDirs, ...options} = config.purge;
    return [
        plugins.purgecss(options),
        ...(config.isDevelop ? [plugins.purgeWatchDeps(watchDirs)] : []),
    ];
};

/**
 * @param purge {boolean} styly lze procistit pres PurgeCSS (plati jen s --env purge)
 * @param postcssOptions {object} prepise vychozi postcssOptions (plugins nahrazuje cely seznam)
 */
module.exports = ({purge = false, postcssOptions = {}} = {}) => ({
    loader: 'postcss-loader',
    options: {
        sourceMap: config.isDevelop,
        postcssOptions: {
            plugins: [
                // TODO nefunguje clean duplicitniho kodu
                // plugins.discardDuplicates(),
                plugins.pixrem(),
                ...(purge && hasEnv('purge') ? getPurgePlugins() : []),
                'autoprefixer',
                'postcss-preset-env',
                ...(config.isProduction ? [plugins.cssnano()] : []),
            ],
            ...postcssOptions,
        },
    },
});
