<?php
/**
 * Structured data (JSON-LD) for search engines and AI answer engines:
 * RealEstateAgent on every page, BreadcrumbList on inner pages, FAQPage where a page has FAQs.
 */
defined( 'ABSPATH' ) || exit;

function rr_agent_schema(): array {
	$b      = rr_business();
	$same   = array_values( array_filter( array( rr_opt( 'social_facebook' ), rr_opt( 'social_instagram' ), rr_opt( 'social_linkedin' ), rr_opt( 'social_youtube' ) ) ) );
	$schema = array(
		'@type'              => 'RealEstateAgent',
		'@id'                => home_url( '/#agent' ),
		'name'               => $b['name'],
		'alternateName'      => $b['brand'],
		'description'        => $b['title'] . '. Luxury homes, waterfront estates, golf and gated communities, commercial, medical, religious and institutional properties, and business sales throughout South Florida.',
		'url'                => home_url( '/' ),
		'telephone'          => $b['phone'],
		'email'              => $b['email'],
		'areaServed'         => array_map( function ( $a ) {
			return array( '@type' => 'AdministrativeArea', 'name' => $a . ', Florida' );
		}, $b['areas'] ),
		'knowsAbout'         => array( 'Luxury real estate', 'Waterfront property', 'Commercial real estate', 'Medical office property', 'Religious and institutional property', 'Business sales and acquisitions', 'Real estate investment', 'Property valuation' ),
		'parentOrganization' => array( '@type' => 'RealEstateAgent', 'name' => $b['brokerage'] ),
	);
	$logo = get_theme_file_uri( 'assets/img/rr-shield-logo.jpg' );
	if ( $logo ) {
		$schema['logo'] = $logo;
	}
	$photo = get_theme_file_uri( 'assets/img/rajkumar-headshot-gold.jpg' );
	if ( $photo ) {
		$schema['image'] = $photo;
	}
	if ( $same ) {
		$schema['sameAs'] = $same;
	}
	return $schema;
}

add_action( 'wp_head', function () {
	$graph = array( rr_agent_schema() );

	if ( is_singular( 'page' ) && ! is_front_page() ) {
		$id    = get_queried_object_id();
		$items = array( array( 'name' => 'Home', 'url' => home_url( '/' ) ) );
		foreach ( array_reverse( get_post_ancestors( $id ) ) as $ancestor ) {
			$items[] = array( 'name' => get_the_title( $ancestor ), 'url' => get_permalink( $ancestor ) );
		}
		$items[] = array( 'name' => get_the_title( $id ), 'url' => get_permalink( $id ) );
		$list    = array();
		foreach ( $items as $i => $item ) {
			$list[] = array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => wp_strip_all_tags( $item['name'] ), 'item' => $item['url'] );
		}
		$graph[] = array( '@type' => 'BreadcrumbList', 'itemListElement' => $list );

		$faq = rr_get_faq( $id );
		if ( $faq ) {
			$graph[] = array(
				'@type'      => 'FAQPage',
				'mainEntity' => array_map( function ( $p ) {
					return array(
						'@type'          => 'Question',
						'name'           => $p['q'],
						'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $p['a'] ),
					);
				}, $faq ),
			);
		}
	}

	echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
}, 20 );
