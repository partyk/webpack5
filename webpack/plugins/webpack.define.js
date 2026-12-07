const webpack = require('webpack');

/**
 * @param options {{}}
 * @return {webpack.DefinePlugin}
 */
module.exports = (options = {}) => {
    return new webpack.DefinePlugin(options);
};
