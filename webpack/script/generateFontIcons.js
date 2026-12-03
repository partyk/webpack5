/**
 * Vygeneruje ikonovy font a SCSS z SVG souboru v config.path.iconsFont
 * @DOC https://github.com/tancredi/fantasticon
 */
const config = require('./../config/webpack.config');
const createDirectory = require('./modules/createDirectory');

(async () => {
    const {generateFonts, OtherAssetType} = await import('fantasticon');
    createDirectory(config.path.tempFonts);
    await generateFonts({
        name: 'icons',
        inputDir: config.path.iconsFont,
        outputDir: config.path.tempFonts,
        assetTypes: [OtherAssetType.SCSS],
        // cesta musi fungovat z url() ve vyslednem SCSS (alias @temp)
        fontsUrl: '~@temp/webpack/fonts/icons',
        normalize: true,
        fontHeight: 1000,
    });
    console.log(`Generated icon font: ${config.path.tempFonts}`);
})().catch((error) => {
    console.error(error);
    process.exit(1);
});
