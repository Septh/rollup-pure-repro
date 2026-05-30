export default {
    input: 'index.js',
    output: { file: 'bundle.js' },
    treeshake: {
        manualPureFunctions: [ 'lib.func' ]
    },
    external: 'lib'
}
