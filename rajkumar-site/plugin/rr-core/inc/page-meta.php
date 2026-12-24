<?php
/**
 * Per-page fields, editable in the WordPress editor's "Custom Fields" panel.
 *
 * rr_kicker      Small gold line above the page title (e.g. "Broward County").
 * rr_subtitle    One-sentence lead under the title in the hero.
 * rr_cta         Which lead form the page leads to: home | commercial | business | consultation | referral | buyer.
 * rr_seo_title   Optional <title> override.
 * rr_faq         Questions and answers, one pair per block: "Q: …" line then "A: …" lines. Rendered on the page and as FAQPage schema.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	add_post_type_support( 'page', array( 'excerpt', 'custom-fields' ) );
	foreach ( array( 'rr_kicker', 'rr_subtitle', 'rr_cta', 'rr_seo_title', 'rr_faq' ) as $key ) {
		register_post_meta( 'page', $key, array(
			'type'          => 'string',
			'single'        => true,
			'show_in_rest'  => true,
			'auth_callback' => function () {
				return current_user_can( 'edit_pages' );
			},
		) );
	}
} );

/**
 * Parse the rr_faq field into question/answer pairs.
 */
function rr_get_faq( int $post_id ): array {
	$raw = (string) get_post_meta( $post_id, 'rr_faq', true );
	if ( '' === trim( $raw ) ) {
		return array();
	}
	$pairs = array();
	$q     = null;
	$a     = array();
	foreach ( preg_split( '/\r\n|\r|\n/', $raw ) as $line ) {
		$line = trim( $line );
		if ( preg_match( '/^Q:\s*(.+)$/i', $line, $m ) ) {
			if ( $q && $a ) {
				$pairs[] = array( 'q' => $q, 'a' => trim( implode( ' ', $a ) ) );
			}
			$q = $m[1];
			$a = array();
		} elseif ( preg_match( '/^A:\s*(.+)$/i', $line, $m ) ) {
			$a[] = $m[1];
		} elseif ( '' !== $line && $q ) {
			$a[] = $line;
		}
	}
	if ( $q && $a ) {
		$pairs[] = array( 'q' => $q, 'a' => trim( implode( ' ', $a ) ) );
	}
	return $pairs;
}
