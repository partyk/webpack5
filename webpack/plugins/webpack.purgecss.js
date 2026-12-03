/**
 * @DOC https://purgecss.com/plugins/postcss.html
 */
const {purgeCSSPlugin} = require('@fullhuman/postcss-purgecss');

module.exports = (options = {}) => {
    return purgeCSSPlugin(options);
};
