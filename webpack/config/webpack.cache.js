const config = require('./webpack.config');
const path = require('path');
const hasEnv = require('./../libs/hasEnv');

/**
 * @DOC https://webpack.js.org/configuration/cache/#cache
 */
const memCache = {
    type: 'memory',
    cacheUnaffected: true,
};

const fileCache = {
    allowCollectingMemory: true,
    type: 'filesystem',
    cacheDirectory: path.resolve(config.path.root, 'temp/webpack/cache'),
    compression: 'gzip',
    // samostatna cache pro kazdou kombinaci --env
    name: ['webpack', ...[...hasEnv.flags].sort()].join('-'),
    buildDependencies: {
        config: [
            __filename,
            // pres require zahrnuje i loadery, pluginy a lokalni konfiguraci
            path.resolve(__dirname, 'webpack.common.js'),
            path.resolve(config.path.root, '.babelrc'),
        ],
    },
};

module.exports = {
    memCache,
    fileCache,
};
