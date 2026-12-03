/**
 * PostCSS plugin: prida adresare s obsahem pro PurgeCSS mezi zavislosti stylu,
 * aby se pri watch po zmene sablony styly zpracovaly znovu.
 */
module.exports = (dirs = []) => ({
    postcssPlugin: 'purge-watch-deps',
    Once(root, {result}) {
        dirs.forEach((dir) => {
            result.messages.push({
                type: 'dir-dependency',
                plugin: 'purge-watch-deps',
                dir,
                parent: result.opts.from,
            });
        });
    },
});
