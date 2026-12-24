<?php
/**
 * Homepage. Section text is written here so the layout stays exact; the hero headline,
 * lead and image can be changed from the "Home" page (title, excerpt, featured image).
 */
get_header();
$b     = rr_theme_business();
$front = (int) get_option( 'page_on_front' );
$lead  = $front ? get_post_field( 'post_excerpt', $front ) : '';
$lead  = $lead ? $lead : 'Professional real estate guidance for homeowners, luxury property owners, commercial property owners, investors and business owners throughout South Florida.';
$url   = function ( string $path ) {
	return esc_url( home_url( $path ) );
};
?>

<section class="rr-hero">
	<?php
	if ( $front && has_post_thumbnail( $front ) ) {
		echo get_the_post_thumbnail( $front, 'rr-hero', array( 'class' => 'rr-hero__img', 'loading' => 'eager', 'fetchpriority' => 'high', 'alt' => '' ) );
	} else {
		echo rr_img( 'waterfront-balcony-intracoastal.jpg', '', array( 'class' => 'rr-hero__img', 'loading' => 'eager', 'fetchpriority' => 'high' ) ); // phpcs:ignore
	}
	?>
	<div class="rr-container rr-hero__inner">
		<p class="rr-kicker rr-hero__kicker">South Florida Luxury Residential &amp; Commercial Real Estate</p>
		<h1 class="rr-hero__title">Sell Your Luxury Property or Business <em>With Confidence.</em></h1>
		<p class="rr-hero__lead"><?php echo esc_html( $lead ); ?></p>
		<div class="rr-hero__actions" role="group" aria-label="Request a valuation">
			<a class="rr-btn rr-btn--gold" href="<?php echo $url( '/home-valuation/' ); ?>">Home Valuation</a>
			<a class="rr-btn rr-btn--light" href="<?php echo $url( '/commercial-valuation/' ); ?>">Commercial Valuation</a>
			<a class="rr-btn rr-btn--light" href="<?php echo $url( '/business-valuation/' ); ?>">Business Valuation</a>
		</div>
		<p class="rr-hero__tagline">Experience <span>•</span> Market Knowledge <span>•</span> Proven Results</p>
	</div>
	<a class="rr-hero__search" href="<?php echo $url( '/search-properties/' ); ?>">
		<span class="rr-kicker">Buying or investing?</span>
		<span class="rr-hero__search-text">Search South Florida homes, estates &amp; investment properties</span>
		<?php echo rr_icon( 'arrow' ); // phpcs:ignore ?>
	</a>
</section>

<section class="rr-specialties" aria-label="Specialties">
	<div class="rr-container">
		<ul class="rr-specialties__list">
			<?php
			$specialties = array(
				array( 'home', 'Luxury Homes', '/luxury-residential/' ),
				array( 'wave', 'Waterfront Estates', '/luxury-residential/waterfront-luxury-homes/' ),
				array( 'golf', 'Golf & Gated Communities', '/luxury-residential/golf-course-communities/' ),
				array( 'office', 'Commercial Properties', '/commercial-real-estate/' ),
				array( 'cross', 'Medical Facilities', '/medical-healthcare-real-estate/' ),
				array( 'column', 'Religious & Institutional', '/religious-institutional-real-estate/' ),
				array( 'brief', 'Business Sales', '/business-sales-acquisitions/' ),
				array( 'chart', 'Investment Real Estate', '/commercial-real-estate/investment-properties/' ),
			);
			foreach ( $specialties as $s ) {
				echo '<li><a href="' . $url( $s[2] ) . '">' . rr_icon( $s[0] ) . '<span>' . esc_html( $s[1] ) . '</span></a></li>'; // phpcs:ignore
			}
			?>
		</ul>
	</div>
</section>

<section class="rr-intro">
	<div class="rr-container rr-intro__grid">
		<figure class="rr-intro__photo">
			<?php echo rr_img( 'rajkumar-standing-gold.jpg', $b['name'] . ', South Florida luxury real estate advisor', array( 'class' => 'rr-intro__img', 'sizes' => '(max-width: 900px) 90vw, 40vw' ) ); // phpcs:ignore ?>
			<figcaption class="rr-intro__badge"><span class="rr-intro__years">20+</span><span>Years of South Florida<br>real estate experience</span></figcaption>
		</figure>
		<div class="rr-intro__text">
			<p class="rr-kicker">Meet your advisor</p>
			<h2 class="rr-h2">Rajkumar Ramkerath, P.A.</h2>
			<p class="rr-intro__role">Luxury Listing Specialist <span>|</span> Residential &amp; Commercial Real Estate Advisor</p>
			<p>Selling a significant property is rarely just a transaction. It is a financial decision, often a family decision and sometimes a business succession decision. For more than twenty years, Rajkumar Ramkerath has guided South Florida owners through exactly these moments with discretion, preparation and a clear strategy.</p>
			<p>His practice spans two worlds that most agents keep separate: luxury residential property — waterfront estates, golf and gated communities, penthouses — and commercial real estate, including medical facilities, religious and institutional properties, investment property and the sale of operating businesses. Owners benefit from one advisor who understands both how buyers live and how investors underwrite.</p>
			<ul class="rr-checklist">
				<li>Personal representation from first conversation to closing</li>
				<li>Pricing grounded in current sales, competition and buyer demand</li>
				<li>Premium marketing to local, national and international buyers</li>
				<li>Confidential handling of business and off-market sales</li>
			</ul>
			<div class="rr-intro__actions">
				<a class="rr-btn rr-btn--dark" href="<?php echo $url( '/about/' ); ?>">About Rajkumar</a>
				<a class="rr-link" href="<?php echo $url( '/about/why-work-with-rajkumar/' ); ?>">Why work with Rajkumar <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
			</div>
		</div>
	</div>
</section>

<section class="rr-valuations">
	<div class="rr-container">
		<div class="rr-section-head rr-section-head--light">
			<p class="rr-kicker">For property &amp; business owners</p>
			<h2 class="rr-h2">What is your property worth today?</h2>
			<p>Request a private, no-obligation valuation prepared personally — not an automated estimate.</p>
		</div>
		<div class="rr-valuations__grid">
			<?php
			$vals = array(
				array( 'golf-lake-community.jpg', 'Luxury Home Valuation', 'Waterfront estates, golf and gated community homes, condominiums and penthouses.', '/home-valuation/', 'Value my home' ),
				array( 'commercial-office-interior.jpg', 'Commercial Property Valuation', 'Office, retail, industrial, multifamily, medical, religious and institutional property.', '/commercial-valuation/', 'Value my property' ),
				array( 'business-restaurant-interior.jpg', 'Business Valuation', 'Confidential guidance for owners selling an operating business, with or without real estate.', '/business-valuation/', 'Value my business' ),
			);
			foreach ( $vals as $v ) :
				?>
				<a class="rr-valcard" href="<?php echo $url( $v[3] ); ?>">
					<?php echo rr_img( $v[0], '', array( 'class' => 'rr-valcard__img' ) ); // phpcs:ignore ?>
					<span class="rr-valcard__body">
						<span class="rr-valcard__title"><?php echo esc_html( $v[1] ); ?></span>
						<span class="rr-valcard__text"><?php echo esc_html( $v[2] ); ?></span>
						<span class="rr-valcard__more"><?php echo esc_html( $v[4] ); ?> <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></span>
					</span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<section class="rr-divisions">
	<div class="rr-container">
		<div class="rr-section-head">
			<p class="rr-kicker">Two divisions, one advisor</p>
			<h2 class="rr-h2">Residential &amp; Commercial Expertise</h2>
		</div>
		<div class="rr-divisions__grid">
			<a class="rr-division" href="<?php echo $url( '/luxury-residential/' ); ?>">
				<?php echo rr_img( 'mediterranean-estate-street.jpg', '', array( 'class' => 'rr-division__img' ) ); // phpcs:ignore ?>
				<span class="rr-division__body">
					<span class="rr-kicker">Luxury Residential</span>
					<span class="rr-division__title">Estates, waterfront &amp; private communities</span>
					<span class="rr-division__list">Waterfront &amp; Intracoastal · Golf &amp; country club · Guard-gated · Penthouses · New construction</span>
				</span>
			</a>
			<a class="rr-division" href="<?php echo $url( '/commercial-real-estate/' ); ?>">
				<?php echo rr_img( 'commercial-office-interior.jpg', '', array( 'class' => 'rr-division__img' ) ); // phpcs:ignore ?>
				<span class="rr-division__body">
					<span class="rr-kicker">Commercial</span>
					<span class="rr-division__title">Commercial, institutional &amp; investment</span>
					<span class="rr-division__list">Office · Retail · Industrial · Multifamily · Medical · Religious &amp; institutional · Land</span>
				</span>
			</a>
		</div>
	</div>
</section>

<section class="rr-process">
	<div class="rr-container">
		<div class="rr-section-head">
			<p class="rr-kicker">The listing process</p>
			<h2 class="rr-h2">A Clear Plan From Valuation to Closing</h2>
		</div>
		<ol class="rr-process__steps">
			<li><span class="rr-process__num">01</span><h3>Private consultation</h3><p>Your goals, timing and priorities — and what a sale means for your family or business.</p></li>
			<li><span class="rr-process__num">02</span><h3>Valuation &amp; pricing strategy</h3><p>Recent comparable sales, active competition and buyer demand turned into a defensible price.</p></li>
			<li><span class="rr-process__num">03</span><h3>Preparation &amp; premium marketing</h3><p>Presentation, professional media and targeted exposure to qualified local, national and international buyers.</p></li>
			<li><span class="rr-process__num">04</span><h3>Negotiation &amp; closing</h3><p>Offers evaluated on price and terms, inspections and appraisal managed, and a smooth path to closing.</p></li>
		</ol>
	</div>
</section>

<section class="rr-markets">
	<div class="rr-container rr-markets__grid">
		<div class="rr-markets__text">
			<p class="rr-kicker">Markets served</p>
			<h2 class="rr-h2">Local Knowledge Across South Florida</h2>
			<p>From the Intracoastal estates of Fort Lauderdale and the private enclaves of Miami-Dade to Palm Beach County’s golf communities and the growing Treasure Coast, every market has its own buyers, pricing and pace.</p>
			<a class="rr-btn rr-btn--dark" href="<?php echo $url( '/markets/' ); ?>">Explore all markets</a>
		</div>
		<ul class="rr-markets__list">
			<li><a href="<?php echo $url( '/markets/broward-county/' ); ?>"><span>Broward County</span><small>Fort Lauderdale · Weston · Parkland · Lighthouse Point</small></a></li>
			<li><a href="<?php echo $url( '/markets/miami-dade-county/' ); ?>"><span>Miami-Dade County</span><small>Coral Gables · Aventura · Bal Harbour · Pinecrest</small></a></li>
			<li><a href="<?php echo $url( '/markets/palm-beach-county/' ); ?>"><span>Palm Beach County</span><small>Boca Raton · Delray Beach · Jupiter · Palm Beach</small></a></li>
			<li><a href="<?php echo $url( '/markets/st-lucie-county/' ); ?>"><span>St. Lucie County</span><small>Port St. Lucie · Tradition · Hutchinson Island</small></a></li>
		</ul>
	</div>
</section>

<?php
$testimonials = function_exists( 'rr_get_testimonials' ) ? rr_get_testimonials( 3 ) : array();
if ( $testimonials ) :
	?>
	<section class="rr-testimonials">
		<div class="rr-container">
			<div class="rr-section-head rr-section-head--light">
				<p class="rr-kicker">Client experiences</p>
				<h2 class="rr-h2">In Their Words</h2>
			</div>
			<div class="rr-testimonials__grid">
				<?php foreach ( $testimonials as $t ) : ?>
					<blockquote class="rr-quote">
						<?php echo rr_icon( 'quote' ); // phpcs:ignore ?>
						<div class="rr-quote__text"><?php echo wp_kses_post( wpautop( $t->post_content ) ); ?></div>
						<footer><cite><?php echo esc_html( get_the_title( $t ) ); ?></cite><?php $d = get_post_meta( $t->ID, 'rr_client_detail', true ); echo $d ? '<span>' . esc_html( $d ) . '</span>' : ''; ?></footer>
					</blockquote>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
<?php endif; ?>

<section class="rr-band">
	<div class="rr-container rr-band__grid">
		<div class="rr-band__item">
			<?php echo rr_icon( 'key' ); // phpcs:ignore ?>
			<h3>Buyers &amp; Investors</h3>
			<p>Luxury homes, second homes and income property — including opportunities not yet widely advertised.</p>
			<a class="rr-link" href="<?php echo $url( '/search-properties/' ); ?>">Search properties <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
		</div>
		<div class="rr-band__item">
			<?php echo rr_icon( 'globe' ); // phpcs:ignore ?>
			<h3>Relocation &amp; International</h3>
			<p>Guidance for families, executives and international buyers moving to or investing in South Florida.</p>
			<a class="rr-link" href="<?php echo $url( '/relocation-international/' ); ?>">Relocation services <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
		</div>
		<div class="rr-band__item">
			<?php echo rr_icon( 'brief' ); // phpcs:ignore ?>
			<h3>Agent Referral Partners</h3>
			<p>Agents and brokers worldwide: refer clients buying or selling in South Florida with confidence.</p>
			<a class="rr-link" href="<?php echo $url( '/agent-referrals/' ); ?>">Become a referral partner <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
		</div>
	</div>
</section>

<?php
rr_contact_section( 'home', 'Request your private home valuation.' );
get_footer();
