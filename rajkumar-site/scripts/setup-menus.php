<?php
/**
 * Creates the main menu from the theme's default structure (only links to published pages).
 * Run with: wp eval-file scripts/setup-menus.php
 */
if ( ! defined( 'WP_CLI' ) ) {
	exit;
}

$name = 'Main navigation';
$menu = wp_get_nav_menu_object( $name );
if ( $menu ) {
	wp_delete_nav_menu( $menu->term_id );
}
$menu_id = wp_create_nav_menu( $name );

$add = function ( string $label, string $path, int $parent = 0 ) use ( $menu_id ) {
	$page = get_page_by_path( trim( $path, '/' ) );
	if ( ! $page || 'publish' !== $page->post_status ) {
		return 0;
	}
	return wp_update_nav_menu_item( $menu_id, 0, array(
		'menu-item-title'     => $label,
		'menu-item-object'    => 'page',
		'menu-item-object-id' => $page->ID,
		'menu-item-type'      => 'post_type',
		'menu-item-status'    => 'publish',
		'menu-item-parent-id' => $parent,
	) );
};

foreach ( rr_default_menu() as $item ) {
	$top = $add( $item[0], $item[1] );
	if ( ! $top ) {
		continue;
	}
	foreach ( $item[2] as $sub ) {
		$add( $sub[0], $sub[1], $top );
	}
}

$locations            = get_theme_mod( 'nav_menu_locations', array() );
$locations['primary'] = $menu_id;
set_theme_mod( 'nav_menu_locations', $locations );
WP_CLI::success( 'Main navigation created.' );
