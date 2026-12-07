const cssnano = require('cssnano');

module.exports = (options = {}) => {
    options = {
        ...{
            // bez volby preset bezi vychozi preset, nastaveni pluginu patri do options
            options: {
                discardComments: {
                    removeAll: true,
                },
                // CSS s ne-ASCII znaky (ikonovy font) oznaci kodovanim
                normalizeCharset: {
                    add: true,
                },
            },
            // bez ie 8 by cssnano pri slucovani pravidel zahodil px fallbacky z pixrem
            browserslist: {
                query: ['defaults', 'ie 8'],
            },
        },
        ...options,
    };
    return cssnano(options);
};
