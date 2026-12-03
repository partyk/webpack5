const globals = require('globals');
const partyk = require('eslint-config-standart-partyk');
const vue = require('eslint-config-standart-partyk/vue');

module.exports = [
    {ignores: ['dist/**', 'temp/**', 'www/**']},
    ...partyk,
    ...vue,
    {
        files: ['eslint.config.js', 'webpack/**/*.js'],
        languageOptions: {
            sourceType: 'commonjs',
            globals: {
                ...globals.node,
                System: 'readonly',
            },
        },
    },
];
