<?php
/**
 * Settings → RR Site Settings. Everything the client may need to change without a developer.
 */
defined( 'ABSPATH' ) || exit;

function rr_settings_fields(): array {
	return array(
		'identity'     => array(
			'label'  => 'Identity & compliance',
			'fields' => array(
				'agent_name'        => array( 'Agent name', 'text' ),
				'agent_title'       => array( 'Professional title', 'text' ),
				'consumer_brand'    => array( 'Consumer brand', 'text' ),
				'brokerage'         => array( 'Brokerage (shown on every page)', 'text' ),
				'brokerage_address' => array( 'Brokerage office address', 'text' ),
				'license'           => array( 'Florida license number', 'text' ),
				'phone'             => array( 'Phone', 'text' ),
				'email'             => array( 'Public email', 'email' ),
			),
		),
		'leads'        => array(
			'label'  => 'Lead delivery',
			'fields' => array(
				'notify_email'    => array( 'Send new leads to (email)', 'email' ),
				'fub_api_key'     => array( 'Follow Up Boss API key', 'password' ),
				'fub_system'      => array( 'Follow Up Boss system name', 'text' ),
				'fub_system_key'  => array( 'Follow Up Boss system key (optional)', 'password' ),
			),
		),
		'integrations' => array(
			'label'  => 'Search, booking & analytics',
			'fields' => array(
				'idx_embed'     => array( 'IDX search embed code (iHomefinder / IDX Broker)', 'code' ),
				'idx_url'       => array( 'IDX search page URL (if hosted by the IDX provider)', 'url' ),
				'booking_url'   => array( 'Appointment booking URL (Calendly, Follow Up Boss, Google)', 'url' ),
				'ga4_id'        => array( 'Google Analytics 4 measurement ID (G-XXXX)', 'text' ),
				'gsc_verify'    => array( 'Google Search Console verification code', 'text' ),
				'bing_verify'   => array( 'Bing Webmaster verification code', 'text' ),
			),
		),
		'social'       => array(
			'label'  => 'Social profiles',
			'fields' => array(
				'social_facebook'  => array( 'Facebook URL', 'url' ),
				'social_instagram' => array( 'Instagram URL', 'url' ),
				'social_linkedin'  => array( 'LinkedIn URL', 'url' ),
				'social_youtube'   => array( 'YouTube URL', 'url' ),
			),
		),
	);
}

add_action( 'admin_menu', function () {
	add_options_page( 'RR Site Settings', 'RR Site Settings', 'manage_options', 'rr-core', 'rr_settings_page' );
} );

add_action( 'admin_init', function () {
	register_setting( 'rr_core', 'rr_core_settings', array(
		'type'              => 'array',
		'sanitize_callback' => 'rr_sanitize_settings',
	) );
} );

function rr_sanitize_settings( $input ): array {
	$clean = array();
	$input = is_array( $input ) ? $input : array();
	foreach ( rr_settings_fields() as $group ) {
		foreach ( $group['fields'] as $key => $def ) {
			$val = $input[ $key ] ?? '';
			switch ( $def[1] ) {
				case 'email':
					$clean[ $key ] = sanitize_email( $val );
					break;
				case 'url':
					$clean[ $key ] = esc_url_raw( $val );
					break;
				case 'code':
					// IDX providers supply script embeds; only administrators can save this field.
					$clean[ $key ] = current_user_can( 'unfiltered_html' ) ? trim( (string) $val ) : wp_kses_post( $val );
					break;
				default:
					$clean[ $key ] = sanitize_text_field( $val );
			}
		}
	}
	return $clean;
}

function rr_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$opts = get_option( 'rr_core_settings', array() );
	echo '<div class="wrap"><h1>RR Site Settings</h1>';
	echo '<p>Contact details, lead delivery and integrations for RajkumarRamkerathPA.com. Leave a field empty to use the default.</p>';
	echo '<form method="post" action="options.php">';
	settings_fields( 'rr_core' );
	foreach ( rr_settings_fields() as $group ) {
		echo '<h2>' . esc_html( $group['label'] ) . '</h2><table class="form-table" role="presentation">';
		foreach ( $group['fields'] as $key => $def ) {
			$id  = 'rr_' . $key;
			$val = $opts[ $key ] ?? '';
			echo '<tr><th scope="row"><label for="' . esc_attr( $id ) . '">' . esc_html( $def[0] ) . '</label></th><td>';
			if ( 'code' === $def[1] ) {
				echo '<textarea class="large-text code" rows="5" id="' . esc_attr( $id ) . '" name="rr_core_settings[' . esc_attr( $key ) . ']">' . esc_textarea( $val ) . '</textarea>';
			} else {
				$type = 'password' === $def[1] ? 'password' : ( 'email' === $def[1] ? 'email' : ( 'url' === $def[1] ? 'url' : 'text' ) );
				echo '<input class="regular-text" type="' . esc_attr( $type ) . '" id="' . esc_attr( $id ) . '" name="rr_core_settings[' . esc_attr( $key ) . ']" value="' . esc_attr( $val ) . '" autocomplete="off">';
			}
			echo '</td></tr>';
		}
		echo '</table>';
	}
	submit_button();
	echo '</form></div>';
}
