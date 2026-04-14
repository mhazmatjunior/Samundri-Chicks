<?php
if ( ! function_exists( 'agriomy_child_enqueue_style' ) ) {
	/**
	 * Load child theme style
	 */
	function agriomy_child_style() {
		wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
		wp_enqueue_style( 'child-style', get_stylesheet_directory_uri() . '/style.css', array( 'parent-style' ) );
	}
	add_action( 'wp_enqueue_scripts', 'agriomy_child_style' );
}

/**
 * Your code goes below.
 */
