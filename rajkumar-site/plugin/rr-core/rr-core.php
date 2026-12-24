<?php
/**
 * Plugin Name: RR Core — Rajkumar Ramkerath, P.A.
 * Description: Site functionality kept separate from the theme so it survives a redesign: seller and valuation lead forms, Follow Up Boss CRM delivery, four financial calculators, appointment booking, IDX embed, testimonials, structured data and SEO basics.
 * Version: 1.0.0
 * Requires at least: 6.4
 * Requires PHP: 8.0
 * Author: Zingo Assist for Rajkumar Ramkerath, P.A.
 * License: Proprietary — owned by Rajkumar Ramkerath, P.A.
 * Text Domain: rr-core
 */

defined( 'ABSPATH' ) || exit;

define( 'RR_CORE_VERSION', '1.0.0' );
define( 'RR_CORE_DIR', plugin_dir_path( __FILE__ ) );
define( 'RR_CORE_URL', plugin_dir_url( __FILE__ ) );

require_once RR_CORE_DIR . 'inc/settings.php';
require_once RR_CORE_DIR . 'inc/page-meta.php';
require_once RR_CORE_DIR . 'inc/leads.php';
require_once RR_CORE_DIR . 'inc/calculators.php';
require_once RR_CORE_DIR . 'inc/shortcodes.php';
require_once RR_CORE_DIR . 'inc/testimonials.php';
require_once RR_CORE_DIR . 'inc/schema.php';
require_once RR_CORE_DIR . 'inc/seo.php';

/**
 * Read one plugin setting with a default.
 */
function rr_opt( string $key, $default = '' ) {
	$opts = get_option( 'rr_core_settings', array() );
	return ( isset( $opts[ $key ] ) && '' !== $opts[ $key ] ) ? $opts[ $key ] : $default;
}

/**
 * Business identity used by the theme, schema and emails.
 */
function rr_business(): array {
	return array(
		'name'         => rr_opt( 'agent_name', 'Rajkumar Ramkerath, P.A.' ),
		'title'        => rr_opt( 'agent_title', 'South Florida Luxury Residential & Commercial Real Estate Advisor' ),
		'brand'        => rr_opt( 'consumer_brand', 'South Florida Luxury Homes & Business' ),
		'brokerage'    => rr_opt( 'brokerage', 'Beachfront Realty Inc.' ),
		'phone'        => rr_opt( 'phone', '954-536-6050' ),
		'email'        => rr_opt( 'email', 'rajkumar@rajkumarramkerathpa.com' ),
		'license'      => rr_opt( 'license', '' ),
		'broker_addr'  => rr_opt( 'brokerage_address', '' ),
		'areas'        => array( 'Broward County', 'Miami-Dade County', 'Palm Beach County', 'St. Lucie County' ),
	);
}

register_activation_hook( __FILE__, function () {
	rr_register_lead_cpt();
	rr_register_testimonial_cpt();
	flush_rewrite_rules();
} );
