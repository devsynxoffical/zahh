<?php
/**
 * Creates or updates WordPress pages from content/pages/*.html.
 *
 * Run with WP-CLI from the WordPress root:
 *   wp eval-file /path/to/rajkumar-site/scripts/import-pages.php
 *
 * Each file starts with a header comment of "key: value" lines, then the page body (HTML):
 *
 *   <!--
 *   title: Home Valuation
 *   path: home-valuation             (full path; the parent must come earlier in file order)
 *   template: page-templates/valuation.php
 *   kicker / subtitle / excerpt / seo_title / cta / image / order / status
 *   faq:
 *   Q: Question?
 *   A: Answer.
 *   -->
 *
 * Pages are matched by path, so running the script again updates them in place.
 * Images named in "image" are taken from the theme's assets/img folder and added to the Media Library once.
 */

if ( ! defined( 'WP_CLI' ) ) {
	exit( "Run with: wp eval-file import-pages.php\n" );
}

require_once ABSPATH . 'wp-admin/includes/image.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';

$dir   = dirname( __DIR__ ) . '/content/pages';
$files = glob( $dir . '/*.html' );
sort( $files, SORT_NATURAL );

$created = 0;
$updated = 0;

foreach ( $files as $file ) {
	$raw = file_get_contents( $file );
	if ( ! preg_match( '/^\s*<!--(.*?)-->\s*(.*)$/s', $raw, $m ) ) {
		WP_CLI::warning( basename( $file ) . ': no header, skipped' );
		continue;
	}
	$meta = rr_parse_header( $m[1] );
	$body = trim( $m[2] );
	if ( empty( $meta['title'] ) || ! isset( $meta['path'] ) ) {
		WP_CLI::warning( basename( $file ) . ': title and path are required' );
		continue;
	}

	$path   = trim( $meta['path'], '/' );
	$parts  = explode( '/', $path );
	$slug   = array_pop( $parts );
	$parent = 0;
	if ( $parts ) {
		$parent_page = get_page_by_path( implode( '/', $parts ) );
		if ( ! $parent_page ) {
			WP_CLI::warning( basename( $file ) . ': parent ' . implode( '/', $parts ) . ' not found, skipped' );
			continue;
		}
		$parent = $parent_page->ID;
	}

	$existing = '' === $path ? null : get_page_by_path( $path, OBJECT, 'page' );
	if ( '' === $path ) { // The homepage.
		$front    = (int) get_option( 'page_on_front' );
		$existing = $front ? get_post( $front ) : null;
		$slug     = 'home';
	}
	$postarr = array(
		'post_type'    => 'page',
		'post_title'   => $meta['title'],
		'post_name'    => $slug,
		'post_parent'  => $parent,
		'post_content' => $body,
		'post_excerpt' => $meta['excerpt'] ?? '',
		'post_status'  => $meta['status'] ?? 'publish',
		'menu_order'   => (int) ( $meta['order'] ?? 0 ),
	);
	if ( $existing ) {
		$postarr['ID'] = $existing->ID;
		$id            = wp_update_post( $postarr, true );
		$updated++;
	} else {
		$id = wp_insert_post( $postarr, true );
		$created++;
	}
	if ( is_wp_error( $id ) ) {
		WP_CLI::warning( basename( $file ) . ': ' . $id->get_error_message() );
		continue;
	}

	update_post_meta( $id, '_wp_page_template', $meta['template'] ?? 'default' );
	foreach ( array( 'kicker', 'subtitle', 'cta', 'seo_title', 'faq' ) as $key ) {
		if ( isset( $meta[ $key ] ) && '' !== $meta[ $key ] ) {
			update_post_meta( $id, 'rr_' . $key, $meta[ $key ] );
		} else {
			delete_post_meta( $id, 'rr_' . $key );
		}
	}
	if ( ! empty( $meta['image'] ) ) {
		$att = rr_theme_image_attachment( $meta['image'] );
		if ( $att ) {
			set_post_thumbnail( $id, $att );
		}
	} else {
		delete_post_thumbnail( $id );
	}
	if ( '' === $path ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $id );
	}
	if ( ! empty( $meta['posts_page'] ) ) {
		update_option( 'page_for_posts', $id );
	}
	WP_CLI::log( sprintf( '%-60s %s', '/' . $path . ( $path ? '/' : '' ), $meta['title'] ) );
}

WP_CLI::success( "$created created, $updated updated." );

function rr_parse_header( string $text ): array {
	$meta = array();
	$lines = preg_split( '/\r\n|\r|\n/', trim( $text ) );
	$in_faq = false;
	$faq = array();
	foreach ( $lines as $line ) {
		if ( $in_faq ) {
			$faq[] = trim( $line );
			continue;
		}
		if ( preg_match( '/^\s*([a-z_]+):\s?(.*)$/', $line, $m ) ) {
			if ( 'faq' === $m[1] ) {
				$in_faq = true;
				continue;
			}
			$meta[ $m[1] ] = trim( $m[2] );
		}
	}
	if ( $faq ) {
		$meta['faq'] = trim( implode( "\n", $faq ) );
	}
	return $meta;
}

function rr_theme_image_attachment( string $file ): int {
	$existing = get_posts( array(
		'post_type'   => 'attachment',
		'meta_key'    => '_rr_source',
		'meta_value'  => $file,
		'numberposts' => 1,
		'fields'      => 'ids',
	) );
	if ( $existing ) {
		return (int) $existing[0];
	}
	$src = get_theme_file_path( 'assets/img/' . $file );
	if ( ! file_exists( $src ) ) {
		WP_CLI::warning( "Image not found: $file" );
		return 0;
	}
	$tmp = wp_tempnam( $file );
	copy( $src, $tmp );
	$alt = ucwords( str_replace( array( '-', '.jpg', '.png', '.webp' ), array( ' ', '', '', '' ), $file ) );
	$id  = media_handle_sideload( array( 'name' => $file, 'tmp_name' => $tmp ), 0, $alt );
	if ( is_wp_error( $id ) ) {
		WP_CLI::warning( $id->get_error_message() );
		return 0;
	}
	update_post_meta( $id, '_rr_source', $file );
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	return (int) $id;
}
