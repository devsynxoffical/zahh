<?php
/**
 * Four financial calculators.
 *
 * [rr_calculator type="mortgage"]     Monthly payment with Florida taxes, insurance and HOA.
 * [rr_calculator type="affordability"] Price range from income, debts and down payment.
 * [rr_calculator type="seller-net"]   Estimated seller proceeds including Florida documentary stamp tax.
 * [rr_calculator type="investment"]   NOI, cap rate, cash-on-cash return and DSCR for investment property.
 */
defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', function () {
	wp_register_script( 'rr-calculators', RR_CORE_URL . 'assets/calculators.js', array(), RR_CORE_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
} );

function rr_calc_definitions(): array {
	return array(
		'mortgage'      => array(
			'title'  => 'Mortgage Payment Calculator',
			'intro'  => 'Estimate the full monthly cost of a South Florida home, including property tax, insurance and association fees.',
			'fields' => array(
				'price'     => array( 'Purchase price ($)', 1500000 ),
				'down'      => array( 'Down payment (%)', 20 ),
				'rate'      => array( 'Interest rate (%)', 6.5 ),
				'term'      => array( 'Loan term (years)', 30 ),
				'taxrate'   => array( 'Property tax (% of price per year)', 1.8 ),
				'insurance' => array( 'Homeowners & flood insurance ($ per year)', 12000 ),
				'hoa'       => array( 'HOA / condo fees ($ per month)', 0 ),
			),
		),
		'affordability' => array(
			'title'  => 'Home Affordability Calculator',
			'intro'  => 'See an estimated purchase price range based on income, monthly debts and the cash you plan to put down.',
			'fields' => array(
				'income' => array( 'Annual household income ($)', 400000 ),
				'debts'  => array( 'Monthly debt payments ($)', 1500 ),
				'down'   => array( 'Cash for down payment ($)', 300000 ),
				'rate'   => array( 'Interest rate (%)', 6.5 ),
				'term'   => array( 'Loan term (years)', 30 ),
				'costs'  => array( 'Taxes & insurance (% of price per year)', 2.6 ),
			),
		),
		'seller-net'    => array(
			'title'  => 'Seller Net Proceeds Calculator',
			'intro'  => 'Estimate what you could walk away with after the sale, including Florida documentary stamp tax on the deed.',
			'fields' => array(
				'price'      => array( 'Expected sale price ($)', 2000000 ),
				'mortgage'   => array( 'Mortgage payoff ($)', 600000 ),
				'commission' => array( 'Brokerage compensation (%) — negotiable', '' ),
				'closing'    => array( 'Other closing costs (% of price)', 1 ),
				'county'     => array( 'County', 'select', array(
					'0.70'  => 'Broward, Palm Beach, St. Lucie & other Florida counties',
					'0.60'  => 'Miami-Dade — single-family residence',
					'1.05'  => 'Miami-Dade — condominium or other property',
				) ),
			),
		),
		'investment'    => array(
			'title'  => 'Investment Property Calculator',
			'intro'  => 'Analyze a commercial or income property: net operating income, cap rate, cash flow and cash-on-cash return.',
			'fields' => array(
				'price'    => array( 'Purchase price ($)', 3000000 ),
				'income'   => array( 'Gross annual income ($)', 280000 ),
				'vacancy'  => array( 'Vacancy & credit loss (%)', 5 ),
				'expenses' => array( 'Annual operating expenses ($)', 85000 ),
				'down'     => array( 'Down payment (%)', 30 ),
				'rate'     => array( 'Interest rate (%)', 7 ),
				'term'     => array( 'Amortization (years)', 25 ),
			),
		),
	);
}

function rr_calculator_shortcode( $atts ): string {
	$atts = shortcode_atts( array( 'type' => 'mortgage' ), $atts, 'rr_calculator' );
	$defs = rr_calc_definitions();
	$type = isset( $defs[ $atts['type'] ] ) ? $atts['type'] : 'mortgage';
	$def  = $defs[ $type ];
	wp_enqueue_script( 'rr-calculators' );

	$html  = '<div class="rr-calc" data-rr-calc="' . esc_attr( $type ) . '">';
	$html .= '<div class="rr-calc__head"><h3 class="rr-calc__title">' . esc_html( $def['title'] ) . '</h3><p>' . esc_html( $def['intro'] ) . '</p></div>';
	$html .= '<div class="rr-calc__body"><div class="rr-calc__inputs">';
	foreach ( $def['fields'] as $key => $f ) {
		$id = 'rr-calc-' . $type . '-' . $key;
		$html .= '<div class="rr-field"><label for="' . esc_attr( $id ) . '">' . esc_html( $f[0] ) . '</label>';
		if ( 'select' === $f[1] ) {
			$html .= '<select id="' . esc_attr( $id ) . '" data-k="' . esc_attr( $key ) . '">';
			foreach ( $f[2] as $v => $l ) {
				$html .= '<option value="' . esc_attr( $v ) . '">' . esc_html( $l ) . '</option>';
			}
			$html .= '</select>';
		} else {
			$html .= '<input id="' . esc_attr( $id ) . '" type="number" inputmode="decimal" min="0" step="any" data-k="' . esc_attr( $key ) . '" value="' . esc_attr( $f[1] ) . '"' . ( '' === $f[1] ? ' placeholder="Enter %"' : '' ) . '>';
		}
		$html .= '</div>';
	}
	$html .= '</div><div class="rr-calc__results" aria-live="polite"><dl data-rr-out></dl></div></div>';
	$html .= '<p class="rr-calc__note">Estimates for illustration only, not a loan offer, appraisal or tax advice. Rates, taxes, insurance and closing costs vary by property; confirm figures with your lender, closing agent and tax adviser.</p>';
	$html .= '</div>';
	return $html;
}
add_shortcode( 'rr_calculator', 'rr_calculator_shortcode' );
