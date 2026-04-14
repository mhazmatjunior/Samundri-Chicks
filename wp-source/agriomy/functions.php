<?php
/**
 * Theme Functions
 *
 * @author Jegstudio
 * @package agriomy
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

defined( 'AGRIOMY_VERSION' ) || define( 'AGRIOMY_VERSION', '1.0.0' );
defined( 'AGRIOMY_DIR' ) || define( 'AGRIOMY_DIR', trailingslashit( get_template_directory() ) );

defined( 'GUTENVERSE_COMPANION_REQUIRED_VERSION' ) || define( 'GUTENVERSE_COMPANION_REQUIRED_VERSION', '1.0.5' );
defined( 'GUTENVERSE_FRAMEWORK_REQUIRED_VERSION' ) || define( 'GUTENVERSE_FRAMEWORK_REQUIRED_VERSION', '2.0.0' );

require get_parent_theme_file_path( 'inc/autoload.php' );

Agriomy\Init::instance();
