<?php
/**
 * Lead capture: valuation, consultation, buyer and referral forms.
 *
 * Shortcode: [rr_lead_form type="home|commercial|business|consultation|buyer|referral" title="…"]
 *
 * Every submission is (1) saved as a private "Lead" in WordPress, (2) emailed to the agent and
 * (3) sent to Follow Up Boss when an API key is set. The forms carry no nonce so they keep working
 * behind Rocket.net's full-page cache; spam is stopped by a honeypot, a minimum fill time and a
 * per-visitor rate limit.
 */
defined( 'ABSPATH' ) || exit;

function rr_register_lead_cpt() {
	register_post_type( 'rr_lead', array(
		'labels'          => array(
			'name'          => 'Leads',
			'singular_name' => 'Lead',
			'menu_name'     => 'Leads',
		),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'menu_position'   => 3,
		'menu_icon'       => 'dashicons-groups',
		'supports'        => array( 'title' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
	) );
}
add_action( 'init', 'rr_register_lead_cpt' );

/**
 * Form definitions. Each field: [label, input type, required, options].
 */
function rr_lead_types(): array {
	$timeframes = array( 'Within 3 months', '3–6 months', '6–12 months', 'More than 12 months', 'Just researching' );
	return array(
		'home'         => array(
			'title'     => 'Request a Luxury Home Valuation',
			'button'    => 'Request My Home Valuation',
			'fub_type'  => 'Seller Inquiry',
			'tags'      => array( 'Seller', 'Residential Valuation' ),
			'fields'    => array(
				'address'       => array( 'Property address', 'text', true ),
				'city'          => array( 'City', 'text', true ),
				'property_type' => array( 'Property type', 'select', true, array( 'Single-family home', 'Waterfront estate', 'Condominium / penthouse', 'Townhome', 'Estate or acreage', 'Other' ) ),
				'timeframe'     => array( 'When are you considering selling?', 'select', false, $timeframes ),
			),
		),
		'commercial'   => array(
			'title'     => 'Request a Commercial Property Valuation',
			'button'    => 'Request Commercial Valuation',
			'fub_type'  => 'Seller Inquiry',
			'tags'      => array( 'Seller', 'Commercial Valuation' ),
			'fields'    => array(
				'address'       => array( 'Property address', 'text', true ),
				'city'          => array( 'City', 'text', true ),
				'property_type' => array( 'Property type', 'select', true, array( 'Office', 'Retail', 'Industrial / warehouse', 'Multifamily', 'Medical / healthcare', 'Religious / institutional', 'Land / development', 'Mixed-use', 'Other' ) ),
				'size'          => array( 'Approximate building or land size', 'text', false ),
				'timeframe'     => array( 'Timeframe', 'select', false, $timeframes ),
			),
		),
		'business'     => array(
			'title'     => 'Request a Confidential Business Valuation',
			'button'    => 'Request Business Valuation',
			'fub_type'  => 'Seller Inquiry',
			'tags'      => array( 'Seller', 'Business Sale' ),
			'fields'    => array(
				'business_name' => array( 'Business name (kept confidential)', 'text', false ),
				'industry'      => array( 'Industry', 'text', true ),
				'city'          => array( 'City', 'text', true ),
				'real_estate'   => array( 'Is the real estate included?', 'select', false, array( 'Business only (leased location)', 'Business and real estate', 'Not sure' ) ),
				'timeframe'     => array( 'Timeframe', 'select', false, $timeframes ),
			),
		),
		'consultation' => array(
			'title'     => 'Request a Private Consultation',
			'button'    => 'Request Consultation',
			'fub_type'  => 'General Inquiry',
			'tags'      => array( 'Consultation' ),
			'fields'    => array(
				'interest' => array( 'I am interested in', 'select', true, array( 'Selling a luxury home', 'Selling a commercial property', 'Selling a business', 'Buying a home', 'Investing / commercial purchase', 'Relocating to South Florida', 'Agent referral', 'Other' ) ),
			),
		),
		'buyer'        => array(
			'title'     => 'Find Your South Florida Property',
			'button'    => 'Send My Search Request',
			'fub_type'  => 'Property Search',
			'tags'      => array( 'Buyer' ),
			'fields'    => array(
				'areas'         => array( 'Preferred cities or communities', 'text', false ),
				'property_type' => array( 'Property type', 'select', false, array( 'Luxury home', 'Waterfront home', 'Condominium / penthouse', 'Golf or gated community', 'Commercial / investment', 'Business acquisition' ) ),
				'budget'        => array( 'Price range', 'select', false, array( 'Under $1M', '$1M–$2M', '$2M–$5M', '$5M+', 'Commercial / to be discussed' ) ),
			),
		),
		'referral'     => array(
			'title'     => 'Refer a Client to Rajkumar',
			'button'    => 'Send Referral',
			'fub_type'  => 'General Inquiry',
			'tags'      => array( 'Agent Referral' ),
			'fields'    => array(
				'brokerage'   => array( 'Your brokerage', 'text', true ),
				'market'      => array( 'Your city / country', 'text', false ),
				'client_need' => array( 'Client need', 'select', true, array( 'Selling in South Florida', 'Buying in South Florida', 'Commercial / investment', 'Business sale or purchase', 'Relocation' ) ),
			),
		),
	);
}

/**
 * Shortcode output.
 */
function rr_lead_form_shortcode( $atts ): string {
	$atts  = shortcode_atts( array( 'type' => 'consultation', 'title' => '', 'compact' => '' ), $atts, 'rr_lead_form' );
	$types = rr_lead_types();
	$type  = isset( $types[ $atts['type'] ] ) ? $atts['type'] : 'consultation';
	$def   = $types[ $type ];
	$id    = 'rr-form-' . $type . '-' . wp_rand( 100, 999 );
	$title = '' !== $atts['title'] ? $atts['title'] : $def['title'];
	$b     = rr_business();

	wp_enqueue_script( 'rr-forms' );

	$status = isset( $_GET['rr_lead'] ) ? sanitize_key( wp_unslash( $_GET['rr_lead'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification

	ob_start();
	?>
	<form class="rr-form rr-form--<?php echo esc_attr( $type ); ?>" id="<?php echo esc_attr( $id ); ?>" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" novalidate>
		<?php if ( '' !== $title && 'yes' !== $atts['compact'] ) : ?>
			<h3 class="rr-form__title"><?php echo esc_html( $title ); ?></h3>
		<?php endif; ?>
		<div class="rr-form__notice<?php echo 'error' === $status ? ' is-error' : ''; ?>" role="status" aria-live="polite"<?php echo in_array( $status, array( 'ok', 'error' ), true ) ? '' : ' hidden'; ?>>
			<?php
			if ( 'ok' === $status ) {
				esc_html_e( 'Thank you. Your request has been received and Rajkumar will contact you personally.', 'rr-core' );
			} elseif ( 'error' === $status ) {
				esc_html_e( 'Your request could not be sent. Please check the form or call directly.', 'rr-core' );
			}
			?>
		</div>
		<input type="hidden" name="action" value="rr_lead">
		<input type="hidden" name="rr_type" value="<?php echo esc_attr( $type ); ?>">
		<input type="hidden" name="rr_ts" value="" data-rr-ts>
		<input type="hidden" name="rr_page" value="<?php echo esc_attr( get_the_ID() ? get_permalink() : home_url( '/' ) ); ?>">
		<div class="rr-hp" aria-hidden="true"><label>Leave this empty<input type="text" name="rr_website" tabindex="-1" autocomplete="off"></label></div>

		<div class="rr-form__grid">
			<?php
			if ( 'referral' === $type ) {
				echo rr_field( 'first_name', 'Your first name', 'text', true ); // phpcs:ignore
				echo rr_field( 'last_name', 'Your last name', 'text', true ); // phpcs:ignore
			} else {
				echo rr_field( 'first_name', 'First name', 'text', true ); // phpcs:ignore
				echo rr_field( 'last_name', 'Last name', 'text', true ); // phpcs:ignore
			}
			echo rr_field( 'email', 'Email', 'email', true ); // phpcs:ignore
			echo rr_field( 'phone', 'Phone', 'tel', true ); // phpcs:ignore
			foreach ( $def['fields'] as $key => $f ) {
				echo rr_field( $key, $f[0], $f[1], $f[2], $f[3] ?? array() ); // phpcs:ignore
			}
			echo rr_field( 'message', 'referral' === $type ? 'Client details' : 'Anything else I should know?', 'textarea', false ); // phpcs:ignore
			?>
		</div>

		<label class="rr-form__consent">
			<input type="checkbox" name="rr_consent" value="1" required>
			<span><?php echo esc_html( sprintf( 'I agree to be contacted by %s of %s by phone, text and email about my inquiry. Consent is not a condition of any purchase or sale. Message and data rates may apply.', $b['name'], $b['brokerage'] ) ); ?></span>
		</label>
		<button type="submit" class="rr-btn rr-btn--gold rr-form__submit"><?php echo esc_html( $def['button'] ); ?></button>
		<p class="rr-form__privacy"><?php esc_html_e( 'Your information is kept private and is never sold.', 'rr-core' ); ?></p>
	</form>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'rr_lead_form', 'rr_lead_form_shortcode' );

function rr_field( string $key, string $label, string $type, bool $required, array $options = array() ): string {
	$id   = 'rr-' . $key . '-' . wp_rand( 1000, 9999 );
	$name = 'rr_' . $key;
	$req  = $required ? ' required' : '';
	$wide = in_array( $type, array( 'textarea' ), true ) || in_array( $key, array( 'address' ), true ) ? ' rr-field--wide' : '';
	$html = '<div class="rr-field' . $wide . '"><label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . ( $required ? ' <span aria-hidden="true">*</span>' : '' ) . '</label>';
	if ( 'select' === $type ) {
		$html .= '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '"' . $req . '><option value="">Select…</option>';
		foreach ( $options as $o ) {
			$html .= '<option>' . esc_html( $o ) . '</option>';
		}
		$html .= '</select>';
	} elseif ( 'textarea' === $type ) {
		$html .= '<textarea id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" rows="3"' . $req . '></textarea>';
	} else {
		$auto  = array( 'first_name' => 'given-name', 'last_name' => 'family-name', 'email' => 'email', 'phone' => 'tel', 'address' => 'street-address', 'city' => 'address-level2' );
		$html .= '<input id="' . esc_attr( $id ) . '" type="' . esc_attr( $type ) . '" name="' . esc_attr( $name ) . '"' . ( isset( $auto[ $key ] ) ? ' autocomplete="' . esc_attr( $auto[ $key ] ) . '"' : '' ) . $req . '>';
	}
	return $html . '</div>';
}

add_action( 'wp_enqueue_scripts', function () {
	wp_register_script( 'rr-forms', RR_CORE_URL . 'assets/forms.js', array(), RR_CORE_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
} );

add_action( 'admin_post_nopriv_rr_lead', 'rr_handle_lead' );
add_action( 'admin_post_rr_lead', 'rr_handle_lead' );

function rr_handle_lead() {
	$ajax  = isset( $_SERVER['HTTP_X_REQUESTED_WITH'] ) && 'fetch' === $_SERVER['HTTP_X_REQUESTED_WITH'];
	$back  = isset( $_POST['rr_page'] ) ? esc_url_raw( wp_unslash( $_POST['rr_page'] ) ) : home_url( '/' ); // phpcs:ignore WordPress.Security.NonceVerification
	$back  = wp_validate_redirect( $back, home_url( '/' ) );
	$fail  = function ( string $msg, int $code = 400 ) use ( $ajax, $back ) {
		if ( $ajax ) {
			wp_send_json( array( 'ok' => false, 'message' => $msg ), $code );
		}
		wp_safe_redirect( add_query_arg( 'rr_lead', 'error', $back ) );
		exit;
	};

	// phpcs:disable WordPress.Security.NonceVerification.Missing -- cache-safe public form, see file header.
	$types = rr_lead_types();
	$type  = isset( $_POST['rr_type'] ) ? sanitize_key( wp_unslash( $_POST['rr_type'] ) ) : '';
	if ( ! isset( $types[ $type ] ) ) {
		$fail( 'Unknown form.' );
	}

	// Spam checks: honeypot, minimum 3 seconds on page, rate limit.
	if ( ! empty( $_POST['rr_website'] ) ) {
		$fail( 'Submission rejected.' );
	}
	$ts = isset( $_POST['rr_ts'] ) ? (int) $_POST['rr_ts'] : 0;
	if ( $ts > 0 && ( time() - (int) ( $ts / 1000 ) ) < 3 ) {
		$fail( 'Please take a moment to complete the form.' );
	}
	$ip_key = 'rr_lead_' . md5( (string) ( $_SERVER['REMOTE_ADDR'] ?? '' ) );
	$count  = (int) get_transient( $ip_key );
	if ( $count >= 5 ) {
		$fail( 'Too many requests. Please call instead.', 429 );
	}

	$data = array();
	foreach ( array_merge( array( 'first_name', 'last_name', 'email', 'phone', 'message' ), array_keys( $types[ $type ]['fields'] ) ) as $key ) {
		$raw          = isset( $_POST[ 'rr_' . $key ] ) ? wp_unslash( $_POST[ 'rr_' . $key ] ) : '';
		$data[ $key ] = 'message' === $key ? sanitize_textarea_field( $raw ) : sanitize_text_field( $raw );
	}
	$data['email'] = sanitize_email( $data['email'] );
	$consent       = ! empty( $_POST['rr_consent'] );
	// phpcs:enable

	if ( '' === $data['first_name'] || ! is_email( $data['email'] ) || '' === $data['phone'] ) {
		$fail( 'Please provide your name, a valid email and phone number.' );
	}
	foreach ( $types[ $type ]['fields'] as $key => $f ) {
		if ( 'select' === $f[1] && '' !== $data[ $key ] && ! in_array( $data[ $key ], (array) ( $f[3] ?? array() ), true ) ) {
			$data[ $key ] = ''; // Only accept the listed options.
		}
		if ( $f[2] && '' === $data[ $key ] ) {
			$fail( sprintf( 'Please complete: %s.', $f[0] ) );
		}
	}
	if ( ! $consent ) {
		$fail( 'Please confirm we may contact you.' );
	}

	set_transient( $ip_key, $count + 1, 10 * MINUTE_IN_SECONDS );

	$label   = $types[ $type ]['title'];
	$lead_id = wp_insert_post( array(
		'post_type'   => 'rr_lead',
		'post_status' => 'private',
		'post_title'  => sprintf( '%s — %s %s', $label, $data['first_name'], $data['last_name'] ),
	) );
	if ( $lead_id && ! is_wp_error( $lead_id ) ) {
		foreach ( $data as $k => $v ) {
			update_post_meta( $lead_id, 'rr_' . $k, $v );
		}
		update_post_meta( $lead_id, 'rr_type', $type );
		update_post_meta( $lead_id, 'rr_source_page', $back );
		update_post_meta( $lead_id, 'rr_consent', current_time( 'mysql' ) );
	}

	rr_email_lead( $type, $label, $data, $back );
	$fub = rr_send_to_fub( $type, $data, $back );
	if ( $lead_id && ! is_wp_error( $lead_id ) ) {
		update_post_meta( $lead_id, 'rr_fub_status', $fub );
	}

	if ( $ajax ) {
		wp_send_json( array( 'ok' => true, 'message' => 'Thank you. Your request has been received and Rajkumar will contact you personally.' ) );
	}
	wp_safe_redirect( add_query_arg( 'rr_lead', 'ok', $back ) . '#contact' );
	exit;
}

function rr_email_lead( string $type, string $label, array $data, string $page ) {
	$to = rr_opt( 'notify_email', rr_business()['email'] );
	if ( ! $to ) {
		return;
	}
	$lines = array( $label, str_repeat( '-', strlen( $label ) ), '' );
	foreach ( $data as $k => $v ) {
		if ( '' !== $v ) {
			$lines[] = ucwords( str_replace( '_', ' ', $k ) ) . ': ' . $v;
		}
	}
	$lines[] = '';
	$lines[] = 'Submitted from: ' . $page;
	wp_mail( $to, '[Website Lead] ' . $label . ' — ' . $data['first_name'] . ' ' . $data['last_name'], implode( "\n", $lines ), array( 'Reply-To: ' . $data['email'] ) );
}

/**
 * Send the lead to Follow Up Boss as an event (the documented way to create leads from a website).
 * Returns a short status string stored on the lead.
 */
function rr_send_to_fub( string $type, array $data, string $page ): string {
	$key = rr_opt( 'fub_api_key' );
	if ( ! $key ) {
		return 'not-configured';
	}
	$def     = rr_lead_types()[ $type ];
	$details = array();
	foreach ( $def['fields'] as $k => $f ) {
		if ( '' !== $data[ $k ] ) {
			$details[] = $f[0] . ': ' . $data[ $k ];
		}
	}
	$body = array(
		'source'      => wp_parse_url( home_url(), PHP_URL_HOST ),
		'system'      => rr_opt( 'fub_system', 'RajkumarRamkerathPA.com' ),
		'type'        => $def['fub_type'],
		'message'     => $data['message'],
		'description' => $def['title'] . ( $details ? ' — ' . implode( '; ', $details ) : '' ),
		'pageUrl'     => $page,
		'person'      => array(
			'firstName' => $data['first_name'],
			'lastName'  => $data['last_name'],
			'emails'    => array( array( 'value' => $data['email'] ) ),
			'phones'    => array( array( 'value' => $data['phone'] ) ),
			'tags'      => $def['tags'],
		),
	);
	if ( ! empty( $data['address'] ) ) {
		$body['property'] = array(
			'street' => $data['address'],
			'city'   => $data['city'] ?? '',
			'state'  => 'FL',
			'type'   => $data['property_type'] ?? '',
		);
	}
	$headers = array(
		'Authorization' => 'Basic ' . base64_encode( $key . ':' ), // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
		'Content-Type'  => 'application/json',
		'X-System'      => rr_opt( 'fub_system', 'RajkumarRamkerathPA.com' ),
	);
	if ( rr_opt( 'fub_system_key' ) ) {
		$headers['X-System-Key'] = rr_opt( 'fub_system_key' );
	}
	$res = wp_remote_post( 'https://api.followupboss.com/v1/events', array(
		'headers' => $headers,
		'body'    => wp_json_encode( $body ),
		'timeout' => 15,
	) );
	if ( is_wp_error( $res ) ) {
		return 'error: ' . $res->get_error_message();
	}
	$code = wp_remote_retrieve_response_code( $res );
	return ( $code >= 200 && $code < 300 ) ? 'sent' : 'error: HTTP ' . $code;
}

/**
 * Show lead details on the Lead edit screen.
 */
add_action( 'add_meta_boxes_rr_lead', function () {
	add_meta_box( 'rr_lead_details', 'Lead details', function ( $post ) {
		$meta = get_post_meta( $post->ID );
		echo '<table class="widefat striped"><tbody>';
		foreach ( $meta as $k => $v ) {
			if ( 0 !== strpos( $k, 'rr_' ) ) {
				continue;
			}
			echo '<tr><th style="width:200px">' . esc_html( ucwords( str_replace( '_', ' ', substr( $k, 3 ) ) ) ) . '</th><td>' . esc_html( $v[0] ) . '</td></tr>';
		}
		echo '</tbody></table>';
	}, 'rr_lead', 'normal', 'high' );
} );
