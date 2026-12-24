<?php
/**
 * RR Luxury theme setup.
 */
defined( 'ABSPATH' ) || exit;

define( 'RR_THEME_VERSION', '1.0.0' );

require_once get_theme_file_path( 'inc/template-tags.php' );
require_once get_theme_file_path( 'inc/menus.php' );

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'editor-styles' );
	add_editor_style( 'assets/css/editor.css' );
	add_theme_support( 'align-wide' );

	register_nav_menus( array(
		'primary' => 'Main navigation',
		'footer'  => 'Footer — quick links',
		'markets' => 'Footer — markets',
	) );

	add_image_size( 'rr-hero', 2400, 1350, true );
	add_image_size( 'rr-wide', 1600, 900, true );
	add_image_size( 'rr-card', 800, 560, true );
	add_image_size( 'rr-portrait', 900, 1200, true );

	// Brand palette in the block editor, so editors can only pick on-brand colours.
	add_theme_support( 'editor-color-palette', array(
		array( 'name' => 'Navy', 'slug' => 'navy', 'color' => '#0B1B2E' ),
		array( 'name' => 'Black', 'slug' => 'ink', 'color' => '#0A0C10' ),
		array( 'name' => 'Champagne gold', 'slug' => 'gold', 'color' => '#C5A467' ),
		array( 'name' => 'Ivory', 'slug' => 'ivory', 'color' => '#F7F4EE' ),
		array( 'name' => 'White', 'slug' => 'white', 'color' => '#FFFFFF' ),
	) );
	add_theme_support( 'disable-custom-colors' );
} );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'rr-main', get_theme_file_uri( 'assets/css/main.css' ), array(), RR_THEME_VERSION );
	wp_enqueue_script( 'rr-main', get_theme_file_uri( 'assets/js/main.js' ), array(), RR_THEME_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );

	// Front-end only needs core block styles; drop the rest for speed.
	wp_dequeue_style( 'classic-theme-styles' );
	wp_dequeue_style( 'global-styles' );
} );

// Preload the two fonts used above the fold.
add_action( 'wp_head', function () {
	foreach ( array( 'cormorant-garamond-latin-500-normal.woff2', 'montserrat-latin-500-normal.woff2' ) as $font ) {
		echo '<link rel="preload" href="' . esc_url( get_theme_file_uri( 'assets/fonts/' . $font ) ) . '" as="font" type="font/woff2" crossorigin>' . "\n";
	}
	if ( is_front_page() ) {
		echo '<link rel="preload" as="image" href="' . esc_url( get_theme_file_uri( 'assets/img/waterfront-balcony-intracoastal.jpg' ) ) . '" fetchpriority="high">' . "\n";
	}
	echo '<meta name="theme-color" content="#0B1B2E">' . "\n";
}, 1 );

// Remove emoji scripts and other head clutter.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'rsd_link' );

add_filter( 'body_class', function ( $classes ) {
	// Every template opens with a dark hero, so the header starts transparent over it.
	$classes[] = 'has-overlay-header';
	return $classes;
} );

/**
 * Safe access to RR Core helpers if the plugin is not active.
 */
function rr_theme_business(): array {
	if ( function_exists( 'rr_business' ) ) {
		return rr_business();
	}
	return array(
		'name'      => 'Rajkumar Ramkerath, P.A.',
		'title'     => 'South Florida Luxury Residential & Commercial Real Estate Advisor',
		'brand'     => 'South Florida Luxury Homes & Business',
		'brokerage' => 'Beachfront Realty Inc.',
		'phone'     => '954-536-6050',
		'email'     => 'rajkumar@rajkumarramkerathpa.com',
		'license'   => '',
		'broker_addr' => '',
		'areas'     => array(),
	);
}

function rr_theme_opt( string $key ): string {
	return function_exists( 'rr_opt' ) ? (string) rr_opt( $key ) : '';
}
