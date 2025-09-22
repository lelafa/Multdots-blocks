<?php
/**
 * Plugin Name: My Unified Blocks
 * Description: A collection of custom Gutenberg blocks.
 * Version: 1.0.0
 * Author: Your Name
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'init', function() {
    foreach ( glob( __DIR__ . '/build/*' ) as $block_dir ) {
        if ( is_dir( $block_dir ) && file_exists( $block_dir . '/block.json' ) ) {
            register_block_type( $block_dir );
        }
    }
});
