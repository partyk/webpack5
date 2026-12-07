const config = require('./../config/webpack.config');
const fs = require('fs');
const path = require('path');
const download = require('download');
const createDirectory = require('./modules/createDirectory');

(async () => {
    createDirectory(config.path.temp);
    fs.writeFileSync(path.join(config.path.temp, 'reklama.css'), await download('https://1gr.cz/css/externi/reklama.css'));
})().catch((error) => {
    console.error(error);
    process.exit(1);
});
