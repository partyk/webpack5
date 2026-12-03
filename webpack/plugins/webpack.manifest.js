/**
 * @DOC https://www.npmjs.com/package/webpack-manifest-plugin
 */
const {WebpackManifestPlugin} = require('webpack-manifest-plugin');

module.exports = (options = {}) => {
    return new WebpackManifestPlugin(options);
};
