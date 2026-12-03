const fs = require('fs');
const path = require('path');
const config = require('./../config/webpack.config');
const createDirectory = require('./modules/createDirectory');

// --all smaze i webpack cache
const removeAll = process.argv.includes('--all');
const keep = removeAll ? [] : ['cache'];

createDirectory(config.path.temp);

fs.readdirSync(config.path.temp)
    .filter(name => !keep.includes(name))
    .forEach(name => fs.rmSync(path.join(config.path.temp, name), {recursive: true, force: true}));
