<?php
/**
 * Navigation. Menus are editable in Appearance → Menus; until one is assigned the
 * default structure below is shown (and the setup script creates it as a real menu).
 */
defined( 'ABSPATH' ) || exit;

function rr_default_menu(): array {
	return array(
		array( 'Sell', '/sell/', array(
			array( 'Home Valuation', '/home-valuation/' ),
			array( 'Commercial Valuation', '/commercial-valuation/' ),
			array( 'Business Valuation', '/business-valuation/' ),
			array( 'Sell My Luxury Home', '/luxury-residential/sell-my-luxury-home/' ),
			array( 'Seller Services', '/sell/' ),
		) ),
		array( 'Residential', '/luxury-residential/', array(
			array( 'Residential Services', '/residential-real-estate-services/' ),
			array( 'South Florida Luxury Homes', '/luxury-residential/' ),
			array( 'Waterfront Luxury Homes', '/luxury-residential/waterfront-luxury-homes/' ),
			array( 'Golf Course Communities', '/luxury-residential/golf-course-communities/' ),
			array( 'Gated Luxury Communities', '/luxury-residential/gated-luxury-communities/' ),
			array( 'Search Properties', '/search-properties/' ),
		) ),
		array( 'Commercial', '/commercial-real-estate/', array(
			array( 'Commercial Real Estate', '/commercial-real-estate/' ),
			array( 'Owner Representation', '/commercial-real-estate/owner-representation/' ),
			array( 'Medical & Healthcare', '/medical-healthcare-real-estate/' ),
			array( 'Religious & Institutional', '/religious-institutional-real-estate/' ),
			array( 'Investment Calculators', '/financial-calculators/' ),
		) ),
		array( 'Business Sales', '/business-sales-acquisitions/', array() ),
		array( 'Markets', '/markets/', array(
			array( 'Broward County', '/markets/broward-county/' ),
			array( 'Miami-Dade County', '/markets/miami-dade-county/' ),
			array( 'Palm Beach County', '/markets/palm-beach-county/' ),
			array( 'St. Lucie County', '/markets/st-lucie-county/' ),
			array( 'Monroe County', '/markets/monroe-county/' ),
		) ),
		array( 'About', '/about/', array(
			array( 'About Rajkumar', '/about/' ),
			array( '20+ Years of Experience', '/about/experience-market-knowledge/' ),
			array( 'Luxury Listing Specialist', '/about/luxury-listing-specialist/' ),
			array( 'Why Work With Rajkumar', '/about/why-work-with-rajkumar/' ),
			array( 'Agent Referral Partners', '/agent-referrals/' ),
		) ),
		array( 'Contact', '/contact/', array() ),
	);
}

function rr_nav( string $location, string $class ) {
	if ( has_nav_menu( $location ) ) {
		wp_nav_menu( array(
			'theme_location' => $location,
			'container'      => false,
			'menu_class'     => $class,
			'depth'          => 2,
			'fallback_cb'    => false,
		) );
		return;
	}
	if ( 'primary' !== $location ) {
		return;
	}
	$current = trailingslashit( (string) wp_parse_url( home_url( add_query_arg( array() ) ), PHP_URL_PATH ) );
	echo '<ul class="' . esc_attr( $class ) . '">';
	foreach ( rr_default_menu() as $item ) {
		$has = ! empty( $item[2] );
		$cls = 'menu-item' . ( $has ? ' menu-item-has-children' : '' ) . ( 0 === strpos( $current, $item[1] ) ? ' current-menu-ancestor' : '' );
		echo '<li class="' . esc_attr( $cls ) . '"><a href="' . esc_url( home_url( $item[1] ) ) . '">' . esc_html( $item[0] ) . '</a>';
		if ( $has ) {
			echo '<ul class="sub-menu">';
			foreach ( $item[2] as $sub ) {
				echo '<li class="menu-item"><a href="' . esc_url( home_url( $sub[1] ) ) . '">' . esc_html( $sub[0] ) . '</a></li>';
			}
			echo '</ul>';
		}
		echo '</li>';
	}
	echo '</ul>';
}
