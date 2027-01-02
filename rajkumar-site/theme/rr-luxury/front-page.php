<?php
/**
 * Homepage. Editorial layout: 4K video hero with the wordmark, a statement with image inserts,
 * a video-filled word that opens on scroll, the advisor, valuations, a horizontal tour of the
 * specialties, markets over night-time Miami, the process, and the lead form.
 * The hero lead can be changed from the "Home" page excerpt.
 */
get_header();
$b     = rr_theme_business();
$front = (int) get_option( 'page_on_front' );
$lead  = $front ? get_post_field( 'post_excerpt', $front ) : '';
$lead  = $lead ? $lead : 'Professional real estate guidance for homeowners, luxury property owners, commercial property owners, investors and business owners throughout South Florida.';
$url   = function ( string $path ) {
	return esc_url( home_url( $path ) );
};
$arrow = rr_icon( 'arrow' );
?>

<section class="rr-hero" data-rr-hero>
	<div class="rr-hero__media">
		<?php echo rr_video( 'hero-miami-sunset', 'rr-hero__video', true ); // phpcs:ignore ?>
		<div class="rr-hero__shade"></div>
	</div>

	<div class="rr-hero__top">
		<h1 class="rr-hero__title" data-hero-title>Sell with<br><em>confidence.</em></h1>
		<div class="rr-hero__intro" data-hero-fade>
			<p class="rr-hero__lead"><?php echo esc_html( $lead ); ?></p>
			<p class="rr-hero__links">
				<a href="<?php echo $url( '/home-valuation/' ); ?>">Home valuation</a>
				<a href="<?php echo $url( '/commercial-valuation/' ); ?>">Commercial valuation</a>
				<a href="<?php echo $url( '/business-valuation/' ); ?>">Business valuation</a>
			</p>
		</div>
	</div>

	<div class="rr-hero__bottom">
		<div class="rr-hero__meta" data-hero-fade>
			<span>Luxury residential<br>&amp; commercial</span>
			<span>25.7617° N<br>80.1918° W</span>
			<span class="rr-hero__meta-links"><a href="<?php echo $url( '/search-properties/' ); ?>">Search properties</a> <a href="<?php echo $url( '/contact/' ); ?>">Private consultation</a></span>
			<span class="rr-hero__scroll">Scroll<br>20+ years · 5 counties</span>
		</div>
		<p class="rr-hero__word" aria-hidden="true" data-hero-word>Ramkerath</p>
	</div>
</section>

<section class="rr-statement">
	<div class="rr-container">
		<div class="rr-meta-row"><span>01 / 07 · Statement</span><span>Broward · Miami-Dade · Palm Beach · St. Lucie</span></div>
		<p class="rr-statement__text" data-words>
			Selling a significant property is <span class="rr-pill-img"><?php echo rr_img( 'waterfront-balcony-intracoastal.jpg', '' ); // phpcs:ignore ?></span> rarely just a transaction. It is a financial decision, <span class="rr-pill-img"><?php echo rr_img( 'mediterranean-estate-street.jpg', '' ); // phpcs:ignore ?></span> a family decision, sometimes a business <span class="rr-pill-img"><?php echo rr_img( 'commercial-office-interior.jpg', '' ); // phpcs:ignore ?></span> succession decision.
		</p>
		<div class="rr-statement__foot">
			<p class="rr-mono">Residential · Commercial<br>One advisor</p>
			<p>For more than twenty years, Rajkumar Ramkerath has guided South Florida owners through exactly these moments with discretion, preparation and a clear strategy, from waterfront estates to medical buildings and operating businesses.</p>
		</div>
	</div>
</section>

<section class="rr-mask" data-rr-mask aria-label="South Florida">
	<div class="rr-mask__stage">
		<?php echo rr_video( 'coast-south-beach', 'rr-mask__video' ); // phpcs:ignore ?>
		<div class="rr-mask__cover" aria-hidden="true"><span>Florida</span></div>
		<div class="rr-mask__caption">
			<p class="rr-kicker">The coast, the Intracoastal, the estates behind them</p>
			<p class="rr-mask__line">Where the market is measured in<br>water frontage, views &amp; privacy.</p>
		</div>
	</div>
</section>

<section class="rr-advisor">
	<div class="rr-container">
		<div class="rr-meta-row"><span>02 / 07 · The advisor</span><span>Luxury Listing Specialist</span></div>
		<div class="rr-advisor__grid">
			<div class="rr-advisor__head">
				<h2 class="rr-display" data-split>Rajkumar<br>Ramkerath, <em>P.A.</em></h2>
				<p class="rr-advisor__role">Residential &amp; Commercial Real Estate Advisor</p>
			</div>
			<figure class="rr-advisor__photo" data-clip>
				<div data-parallax><?php echo rr_img( 'rajkumar-standing-gold.jpg', $b['name'] . ', South Florida luxury real estate advisor', array( 'sizes' => '(max-width: 900px) 90vw, 34vw' ) ); // phpcs:ignore ?></div>
			</figure>
			<div class="rr-advisor__text">
				<p>His practice spans two worlds most agents keep separate: luxury residential property (waterfront estates, golf and gated communities, penthouses) and commercial real estate, including medical facilities, religious and institutional properties, investment property and the sale of operating businesses.</p>
				<p>Owners benefit from one advisor who understands both how buyers live and how investors underwrite.</p>
				<ul class="rr-figures">
					<li><span class="rr-figures__n" data-count="20">20</span><sup>+</sup><span class="rr-figures__l">Years in South Florida real estate</span></li>
					<li><span class="rr-figures__n" data-count="5">5</span><span class="rr-figures__l">Counties served, the Keys to St. Lucie</span></li>
					<li><span class="rr-figures__n" data-count="2">2</span><span class="rr-figures__l">Divisions: residential &amp; commercial</span></li>
					<li><span class="rr-figures__n" data-count="1">1</span><span class="rr-figures__l">Advisor, first conversation to closing</span></li>
				</ul>
				<p class="rr-advisor__links">
					<a class="rr-btn rr-btn--dark" href="<?php echo $url( '/about/' ); ?>">About Rajkumar <?php echo $arrow; // phpcs:ignore ?></a>
					<a class="rr-textlink" href="<?php echo $url( '/about/why-work-with-rajkumar/' ); ?>">Why work with Rajkumar</a>
				</p>
			</div>
		</div>
	</div>
</section>

<section class="rr-vals">
	<div class="rr-container">
		<div class="rr-meta-row"><span>03 / 07 · Valuation</span><span>Private · No obligation</span></div>
		<div class="rr-vals__head">
			<h2 class="rr-display" data-split>What is it <em>worth</em> today?</h2>
			<p>A private valuation prepared personally, never an automated estimate. Recent sales, current competition and the features that set your property apart.</p>
		</div>
		<ol class="rr-vals__list" data-rr-hoverlist>
			<?php
			$vals = array(
				array( 'golf-lake-community.jpg', 'Luxury home', 'Waterfront estates, golf & gated community homes, condominiums, penthouses.', '/home-valuation/' ),
				array( 'commercial-office-interior.jpg', 'Commercial property', 'Office, retail, industrial, multifamily, medical, religious & institutional.', '/commercial-valuation/' ),
				array( 'business-restaurant-interior.jpg', 'Operating business', 'Confidential guidance for owners selling a business, with or without the real estate.', '/business-valuation/' ),
			);
			foreach ( $vals as $i => $v ) :
				?>
				<li>
					<a href="<?php echo $url( $v[3] ); ?>" data-img="<?php echo esc_url( get_theme_file_uri( 'assets/img/' . $v[0] ) ); ?>">
						<span class="rr-vals__num">0<?php echo (int) $i + 1; ?></span>
						<span class="rr-vals__title"><?php echo esc_html( $v[1] ); ?></span>
						<span class="rr-vals__text"><?php echo esc_html( $v[2] ); ?></span>
						<span class="rr-vals__go">Request <?php echo $arrow; // phpcs:ignore ?></span>
					</a>
				</li>
			<?php endforeach; ?>
		</ol>
		<div class="rr-hoverimg" aria-hidden="true" data-rr-hoverimg><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="1" height="1"></div>
	</div>
</section>

<section class="rr-tour" data-rr-tour>
	<div class="rr-tour__pin">
		<div class="rr-container rr-tour__head">
			<div class="rr-meta-row rr-meta-row--light"><span>04 / 07 · Specialties</span><span data-rr-tour-count>Drag or scroll →</span></div>
			<h2 class="rr-display" data-split>Two divisions, <em>one advisor.</em></h2>
		</div>
		<div class="rr-tour__track" data-rr-tour-track>
			<?php
			$panels = array(
				array( 'video', 'coast-south-beach', 'Residential', 'Waterfront & Intracoastal', 'Ocean, bay and deep-water frontage, docks and boating access.', '/luxury-residential/waterfront-luxury-homes/' ),
				array( 'img', 'mediterranean-estate-street.jpg', 'Residential', 'Luxury estates', 'Estates and custom homes across Broward, Miami-Dade and Palm Beach.', '/luxury-residential/' ),
				array( 'video', 'golf-bay', 'Residential', 'Golf & country club', 'Homes on the fairway and inside private club communities.', '/luxury-residential/golf-course-communities/' ),
				array( 'img', 'aerial-lake-community.jpg', 'Residential', 'Gated communities', 'Guard-gated enclaves, lake communities and private neighborhoods.', '/luxury-residential/gated-luxury-communities/' ),
				array( 'video', 'city-night', 'Commercial', 'Commercial & investment', 'Office, retail, industrial, multifamily and land.', '/commercial-real-estate/' ),
				array( 'img', 'commercial-office-interior.jpg', 'Commercial', 'Medical & healthcare', 'Medical office, clinics and healthcare-use property.', '/medical-healthcare-real-estate/' ),
				array( 'type', 'Aa', 'Commercial', 'Religious & institutional', 'Houses of worship, schools and special-purpose property.', '/religious-institutional-real-estate/' ),
				array( 'img', 'business-restaurant-interior.jpg', 'Business', 'Business sales', 'Confidential sale of operating businesses, with or without real estate.', '/business-sales-acquisitions/' ),
			);
			foreach ( $panels as $i => $p ) :
				?>
				<a class="rr-panel" href="<?php echo $url( $p[5] ); ?>">
					<span class="rr-panel__media">
						<?php
						if ( 'video' === $p[0] ) {
							echo rr_video( $p[1], 'rr-panel__video' ); // phpcs:ignore
						} elseif ( 'img' === $p[0] ) {
							echo rr_img( $p[1], '', array( 'class' => 'rr-panel__img', 'sizes' => '(max-width: 760px) 80vw, 36vw' ) ); // phpcs:ignore
						} else {
							echo '<span class="rr-panel__type" aria-hidden="true"><img src="' . esc_url( get_theme_file_uri( 'assets/img/rr-monogram.svg' ) ) . '" alt="" width="120" height="135"></span>';
						}
						?>
					</span>
					<span class="rr-panel__meta"><span><?php echo esc_html( sprintf( '%02d', $i + 1 ) ); ?> / <?php echo esc_html( $p[2] ); ?></span><span><?php echo $arrow; // phpcs:ignore ?></span></span>
					<span class="rr-panel__title"><?php echo esc_html( $p[3] ); ?></span>
					<span class="rr-panel__text"><?php echo esc_html( $p[4] ); ?></span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<section class="rr-markets">
	<div class="rr-markets__bg"><?php echo rr_video( 'city-night', 'rr-markets__video' ); // phpcs:ignore ?></div>
	<div class="rr-container">
		<div class="rr-meta-row rr-meta-row--light"><span>05 / 07 · Markets</span><span>Local knowledge</span></div>
		<div class="rr-markets__grid">
			<div class="rr-markets__text">
				<h2 class="rr-display" data-split>Five counties. <em>Every one</em> its own market.</h2>
				<p>From the Intracoastal estates of Fort Lauderdale and the private enclaves of Miami-Dade to Palm Beach County’s golf communities and the growing Treasure Coast and the Florida Keys, every market has its own buyers, pricing and pace.</p>
				<a class="rr-btn rr-btn--light" href="<?php echo $url( '/markets/' ); ?>">Explore all markets <?php echo $arrow; // phpcs:ignore ?></a>
			</div>
			<ul class="rr-markets__list">
				<li><a href="<?php echo $url( '/markets/broward-county/' ); ?>"><span class="rr-markets__n">01</span><span class="rr-markets__name">Broward</span><small>Fort Lauderdale · Weston · Parkland · Lighthouse Point</small></a></li>
				<li><a href="<?php echo $url( '/markets/miami-dade-county/' ); ?>"><span class="rr-markets__n">02</span><span class="rr-markets__name">Miami-Dade</span><small>Coral Gables · Aventura · Bal Harbour · Pinecrest</small></a></li>
				<li><a href="<?php echo $url( '/markets/palm-beach-county/' ); ?>"><span class="rr-markets__n">03</span><span class="rr-markets__name">Palm Beach</span><small>Boca Raton · Delray Beach · Jupiter · Palm Beach</small></a></li>
				<li><a href="<?php echo $url( '/markets/st-lucie-county/' ); ?>"><span class="rr-markets__n">04</span><span class="rr-markets__name">St. Lucie</span><small>Port St. Lucie · Tradition · Hutchinson Island</small></a></li>
				<li><a href="<?php echo $url( '/markets/monroe-county/' ); ?>"><span class="rr-markets__n">05</span><span class="rr-markets__name">Monroe</span><small>Key Largo · Islamorada · Marathon · Key West</small></a></li>
			</ul>
		</div>
	</div>
</section>

<section class="rr-process">
	<div class="rr-container">
		<div class="rr-meta-row"><span>06 / 07 · Method</span><span>Valuation → closing</span></div>
		<div class="rr-process__grid">
			<div class="rr-process__head">
				<h2 class="rr-display" data-split>A clear plan, <em>from valuation to closing.</em></h2>
				<a class="rr-textlink" href="<?php echo $url( '/sell/' ); ?>">Seller services</a>
			</div>
			<ol class="rr-process__steps">
				<li data-fade><span class="rr-process__num">01</span><div><h3>Private consultation</h3><p>Your goals, timing and priorities, and what a sale means for your family or business.</p></div></li>
				<li data-fade><span class="rr-process__num">02</span><div><h3>Valuation &amp; pricing strategy</h3><p>Recent comparable sales, active competition and buyer demand turned into a defensible price.</p></div></li>
				<li data-fade><span class="rr-process__num">03</span><div><h3>Preparation &amp; premium marketing</h3><p>Presentation, professional media and targeted exposure to qualified local, national and international buyers.</p></div></li>
				<li data-fade><span class="rr-process__num">04</span><div><h3>Negotiation &amp; closing</h3><p>Offers weighed on price and terms, inspections and appraisal managed, and a smooth path to closing.</p></div></li>
			</ol>
		</div>
	</div>
</section>

<?php
$testimonials = function_exists( 'rr_get_testimonials' ) ? rr_get_testimonials( 3 ) : array();
if ( $testimonials ) :
	?>
	<section class="rr-testimonials">
		<div class="rr-container">
			<div class="rr-meta-row"><span>Client experiences</span><span>In their words</span></div>
			<div class="rr-testimonials__grid">
				<?php foreach ( $testimonials as $t ) : ?>
					<blockquote class="rr-quote">
						<div class="rr-quote__text"><?php echo wp_kses_post( wpautop( $t->post_content ) ); ?></div>
						<footer><cite><?php echo esc_html( get_the_title( $t ) ); ?></cite><?php $d = get_post_meta( $t->ID, 'rr_client_detail', true ); echo $d ? '<span>' . esc_html( $d ) . '</span>' : ''; ?></footer>
					</blockquote>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
<?php endif; ?>

<section class="rr-band">
	<div class="rr-container">
		<div class="rr-meta-row"><span>07 / 07 · Also</span><span>Buyers · Relocation · Partners</span></div>
		<div class="rr-band__grid">
			<a class="rr-band__item" href="<?php echo $url( '/search-properties/' ); ?>" data-fade>
				<span class="rr-band__title">Buyers &amp; investors</span>
				<span class="rr-band__text">Luxury homes, second homes and income property, including opportunities not yet widely advertised.</span>
				<span class="rr-band__go">Search properties <?php echo $arrow; // phpcs:ignore ?></span>
			</a>
			<a class="rr-band__item" href="<?php echo $url( '/relocation-international/' ); ?>" data-fade>
				<span class="rr-band__title">Relocation &amp; international</span>
				<span class="rr-band__text">Guidance for families, executives and international buyers moving to or investing in South Florida.</span>
				<span class="rr-band__go">Relocation services <?php echo $arrow; // phpcs:ignore ?></span>
			</a>
			<a class="rr-band__item" href="<?php echo $url( '/agent-referrals/' ); ?>" data-fade>
				<span class="rr-band__title">Agent referral partners</span>
				<span class="rr-band__text">Agents and brokers worldwide: refer clients buying or selling in South Florida with confidence.</span>
				<span class="rr-band__go">Become a partner <?php echo $arrow; // phpcs:ignore ?></span>
			</a>
		</div>
	</div>
</section>

<?php
rr_contact_section( 'home', 'Request your private home valuation.' );
get_footer();
