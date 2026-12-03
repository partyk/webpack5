/**
 * Vygeneruje SCSS se seznamem SVG ikon z config.path.iconsSvg
 */
const fs = require('fs');
const path = require('path');
const config = require('./../config/webpack.config');
const createDirectory = require('./modules/createDirectory');

const names = fs.readdirSync(config.path.iconsSvg)
    .filter(file => file.endsWith('.svg'))
    .map(file => path.basename(file, '.svg'))
    .sort();

if (names.length === 0) {
    console.error(`No SVG icons found in ${config.path.iconsSvg}`);
    process.exit(1);
}

const list = names.map(name => `    '${name}'`).join(',\n');
const target = path.join(config.path.tempScss, '_iconSvg.scss');

createDirectory(config.path.tempScss);
fs.writeFileSync(target, `$icons: (\n${list}\n);\n`, 'utf8');
console.log(`Generated: ${target} (${names.length} icons)`);
