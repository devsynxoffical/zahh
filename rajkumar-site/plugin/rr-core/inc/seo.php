<?php
/**
 * SEO basics. If a full SEO plugin (Yoast, Rank Math, AIOSEO, SEOPress) is installed,
 * titles, descriptions and social tags are left to it.
 */
defined( 'ABSPATH' ) || exit;

function rr_seo_plugin_active(): bool {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}

function rr_meta_description(): string {
	if ( is_front_page() ) {
		$b = rr_business();
		return $b['name'] . ', ' . $b['title'] . '. Sell your luxury home, commercial property or business with confidence in Broward, Miami-Dade, Palm Beach, St. Lucie and Monroe counties.';
	}
	if ( is_singular() ) {
		$post = get_queried_object();
		$text = $post->post_excerpt ? $post->post_excerpt : wp_strip_all_tags( strip_shortcodes( $post->post_content ) );
		return wp_html_excerpt( trim( preg_replace( '/\s+/', ' ', $text ) ), 158, '…' );
	}
	return get_bloginfo( 'description' );
}

add_filter( 'pre_get_document_title', function ( $title ) {
	if ( rr_seo_plugin_active() || ! is_singular() ) {
		return $title;
	}
	$custom = get_post_meta( get_queried_object_id(), 'rr_seo_title', true );
	return $custom ? $custom : $title;
} );

add_filter( 'document_title_separator', function () {
	return '|';
} );

add_action( 'wp_head', function () {
	$b = rr_business();
	if ( rr_opt( 'gsc_verify' ) ) {
		echo '<meta name="google-site-verification" content="' . esc_attr( rr_opt( 'gsc_verify' ) ) . '">' . "\n";
	}
	if ( rr_opt( 'bing_verify' ) ) {
		echo '<meta name="msvalidate.01" content="' . esc_attr( rr_opt( 'bing_verify' ) ) . '">' . "\n";
	}
	if ( rr_seo_plugin_active() ) {
		return;
	}
	$desc  = rr_meta_description();
	$title = wp_get_document_title();
	$url   = is_singular() ? get_permalink() : home_url( add_query_arg( array() ) );
	$image = is_singular() && has_post_thumbnail() ? get_the_post_thumbnail_url( null, 'full' ) : get_theme_file_uri( 'assets/img/waterfront-balcony-intracoastal.jpg' );
	echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
	echo '<meta property="og:type" content="' . ( is_front_page() ? 'website' : 'article' ) . '">' . "\n";
	echo '<meta property="og:site_name" content="' . esc_attr( $b['name'] ) . '">' . "\n";
	echo '<meta property="og:title" content="' . esc_attr( $title ) . '">' . "\n";
	echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n";
	echo '<meta property="og:url" content="' . esc_url( $url ) . '">' . "\n";
	echo '<meta property="og:image" content="' . esc_url( $image ) . '">' . "\n";
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	if ( is_front_page() ) {
		echo '<link rel="canonical" href="' . esc_url( home_url( '/' ) ) . '">' . "\n";
	}
}, 2 );

// Google Analytics 4. Lead forms fire a "generate_lead" event (see assets/forms.js).
add_action( 'wp_head', function () {
	$id = rr_opt( 'ga4_id' );
	if ( ! $id || is_user_logged_in() ) {
		return;
	}
	echo '<script async src="https://www.googletagmanager.com/gtag/js?id=' . esc_attr( $id ) . '"></script>' . "\n";
	echo "<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config'," . wp_json_encode( $id ) . ");</script>\n";
}, 5 );

// Keep private post types and thin archives out of the XML sitemap.
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );
add_filter( 'wp_sitemaps_taxonomies', '__return_empty_array' );

/**
 * /llms.txt, a plain-text summary of who the site is for and its key pages,
 * read by AI assistants (ChatGPT, Gemini, Copilot, Perplexity) when they cite sources.
 */
add_action( 'parse_request', function ( $wp ) {
	$path = trim( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ), '/' ); // phpcs:ignore
	if ( 'llms.txt' !== $path ) {
		return;
	}
	$b     = rr_business();
	$lines = array(
		'# ' . $b['name'],
		'',
		'> ' . $b['title'] . '. ' . $b['brand'] . '. Brokered by ' . $b['brokerage'] . '. Serving ' . implode( ', ', $b['areas'] ) . ', Florida.',
		'',
		'Contact: ' . $b['phone'] . ' · ' . $b['email'],
		'',
		'## Key pages',
	);
	$pages = get_pages( array( 'parent' => 0, 'sort_column' => 'menu_order', 'number' => 40 ) );
	foreach ( $pages as $p ) {
		$lines[] = '- [' . wp_strip_all_tags( get_the_title( $p ) ) . '](' . get_permalink( $p ) . ')' . ( $p->post_excerpt ? ': ' . wp_strip_all_tags( $p->post_excerpt ) : '' );
	}
	header( 'Content-Type: text/plain; charset=utf-8' );
	echo implode( "\n", $lines ) . "\n"; // phpcs:ignore
	exit;
} );
