const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );
const glob = require( 'glob' );

const entries = {};
glob.sync( './src/*/index.js' ).forEach( file => {
    const blockName = path.basename( path.dirname( file ) );
    entries[blockName] = file;
});

module.exports = {
    ...defaultConfig,
    entry: entries,
    output: {
        path: path.resolve( __dirname, 'build' ),
        filename: '[name]/index.js'
    }
};
