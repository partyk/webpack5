const argv = require('minimist')(process.argv.slice(2));

// --env lze zadat vickrat (--env production --env purge), minimist pak vraci pole
const flags = [].concat(argv.env || []).map(String);

const hasEnv = name => flags.includes(name);
hasEnv.flags = flags;

module.exports = hasEnv;
