const fs = require('fs');
const createDirectory = (path) => {
    if (fs.existsSync(path)) {
        return;
    }

    fs.mkdirSync(path, {
        recursive: true,
    });
    console.log(`Directory ${path} was created.`);
};

module.exports = createDirectory;
