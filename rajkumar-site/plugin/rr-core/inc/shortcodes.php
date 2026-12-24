<?php
/**
 * Content shortcodes usable in any page.
 *
 * [rr_idx_search]      Property search: the IDX provider embed once approved, otherwise a buyer request form.
 * [rr_booking]         Appointment scheduling: the booking page embed, otherwise a consultation form.
 * [rr_child_pages]     Card grid of this page's child pages (division hubs).
 * [rr_contact_details] Phone, email and brokerage block.
 */
defined( 'ABSPATH' ) || exit;

add_shortcode( 'rr_idx_search', function ( $atts ) {
	$atts  = shortcode_atts( array( 'title' => 'Search South Florida Properties' ), $atts );
	$embed = rr_opt( 'idx_embed' );
	$out   = '<section class="rr-idx" aria-label="' . esc_attr( $atts['title'] ) . '">';
	if ( $embed ) {
		$out .= '<div class="rr-idx__embed">' . $embed . '</div>'; // Administrator-supplied provider code.
	} else {
		$url  = rr_opt( 'idx_url' );
		$out .= '<div class="rr-idx__pending"><h3>' . esc_html( $atts['title'] ) . '</h3>';
		$out .= '<p>Tell me what you are looking for and I will send you matching homes, waterfront estates and investment properties, including opportunities not yet widely advertised.</p>';
		if ( $url ) {
			$out .= '<p><a class="rr-btn rr-btn--gold" href="' . esc_url( $url ) . '">Open Property Search</a></p>';
		}
		$out .= do_shortcode( '[rr_lead_form type="buyer" compact="yes"]' ) . '</div>';
	}
	return $out . '</section>';
} );

add_shortcode( 'rr_booking', function () {
	$url = rr_opt( 'booking_url' );
	if ( $url ) {
		return '<div class="rr-booking"><iframe src="' . esc_url( $url ) . '" title="Schedule a consultation" loading="lazy" width="100%" height="720" style="border:0"></iframe></div>';
	}
	return do_shortcode( '[rr_lead_form type="consultation" title="Schedule a Private Consultation"]' );
} );

add_shortcode( 'rr_child_pages', function ( $atts ) {
	$atts     = shortcode_atts( array( 'parent' => 0, 'limit' => 60 ), $atts );
	$parent   = $atts['parent'] ? (int) $atts['parent'] : get_the_ID();
	$children = get_pages( array(
		'parent'      => $parent,
		'sort_column' => 'menu_order,post_title',
		'number'      => (int) $atts['limit'],
	) );
	if ( ! $children ) {
		return '';
	}
	$out = '<div class="rr-cards">';
	foreach ( $children as $child ) {
		$kicker = get_post_meta( $child->ID, 'rr_kicker', true );
		$desc   = $child->post_excerpt ? $child->post_excerpt : wp_trim_words( wp_strip_all_tags( $child->post_content ), 22 );
		$out   .= '<a class="rr-card" href="' . esc_url( get_permalink( $child ) ) . '">';
		if ( has_post_thumbnail( $child ) ) {
			$out .= get_the_post_thumbnail( $child, 'rr-card', array( 'class' => 'rr-card__img', 'loading' => 'lazy' ) );
		}
		$out .= '<span class="rr-card__body">';
		if ( $kicker ) {
			$out .= '<span class="rr-kicker">' . esc_html( $kicker ) . '</span>';
		}
		$out .= '<span class="rr-card__title">' . esc_html( get_the_title( $child ) ) . '</span>';
		$out .= '<span class="rr-card__text">' . esc_html( $desc ) . '</span>';
		$out .= '<span class="rr-card__more">Explore</span></span></a>';
	}
	return $out . '</div>';
} );

add_shortcode( 'rr_contact_details', function () {
	$b   = rr_business();
	$out = '<div class="rr-contact-details">';
	$out .= '<p class="rr-contact-details__name">' . esc_html( $b['name'] ) . '</p>';
	$out .= '<p>' . esc_html( $b['title'] ) . '</p>';
	$out .= '<p><a href="tel:' . esc_attr( preg_replace( '/[^0-9+]/', '', $b['phone'] ) ) . '">' . esc_html( $b['phone'] ) . '</a><br>';
	$out .= '<a href="mailto:' . esc_attr( $b['email'] ) . '">' . esc_html( $b['email'] ) . '</a></p>';
	$out .= '<p class="rr-contact-details__broker">Brokered by ' . esc_html( $b['brokerage'] ) . ( $b['broker_addr'] ? '<br>' . esc_html( $b['broker_addr'] ) : '' ) . '</p>';
	return $out . '</div>';
} );
