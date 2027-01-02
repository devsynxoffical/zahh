<?php
/**
 * Site footer with brokerage disclosure, Equal Housing statement and links.
 */
$b      = rr_theme_business();
$social = array(
	'Facebook'  => rr_theme_opt( 'social_facebook' ),
	'Instagram' => rr_theme_opt( 'social_instagram' ),
	'LinkedIn'  => rr_theme_opt( 'social_linkedin' ),
	'YouTube'   => rr_theme_opt( 'social_youtube' ),
);
?>
</main>
<footer class="rr-footer">
	<div class="rr-container rr-footer__cta">
		<p class="rr-kicker">Private &amp; confidential</p>
		<p class="rr-footer__big" data-split>Let’s talk about what<br>you have built.</p>
		<p class="rr-footer__cta-links">
			<a class="rr-btn rr-btn--light" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Private consultation <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
			<a class="rr-textlink rr-textlink--light" href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a>
		</p>
	</div>
	<div class="rr-container rr-footer__top">
		<div class="rr-footer__brand">
			<?php echo rr_img( 'rr-shield-logo.jpg', $b['name'] . ', ' . $b['brand'], array( 'class' => 'rr-footer__shield', 'width' => 96, 'height' => 96 ) ); // phpcs:ignore ?>
			<p class="rr-footer__name"><?php echo esc_html( $b['name'] ); ?></p>
			<p class="rr-footer__title"><?php echo esc_html( $b['title'] ); ?></p>
			<p class="rr-footer__promise">Sell your luxury property or business with confidence.</p>
		</div>
		<div class="rr-footer__col">
			<h2 class="rr-footer__h">Sellers</h2>
			<ul>
				<li><a href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>">Home Valuation</a></li>
				<li><a href="<?php echo esc_url( home_url( '/commercial-valuation/' ) ); ?>">Commercial Valuation</a></li>
				<li><a href="<?php echo esc_url( home_url( '/business-valuation/' ) ); ?>">Business Valuation</a></li>
				<li><a href="<?php echo esc_url( home_url( '/sell/' ) ); ?>">Seller Services</a></li>
				<li><a href="<?php echo esc_url( home_url( '/financial-calculators/' ) ); ?>">Financial Calculators</a></li>
			</ul>
		</div>
		<div class="rr-footer__col">
			<h2 class="rr-footer__h">Markets</h2>
			<?php if ( has_nav_menu( 'markets' ) ) : ?>
				<?php wp_nav_menu( array( 'theme_location' => 'markets', 'container' => false, 'depth' => 1 ) ); ?>
			<?php else : ?>
				<ul>
					<li><a href="<?php echo esc_url( home_url( '/markets/broward-county/' ) ); ?>">Broward County</a></li>
					<li><a href="<?php echo esc_url( home_url( '/markets/miami-dade-county/' ) ); ?>">Miami-Dade County</a></li>
					<li><a href="<?php echo esc_url( home_url( '/markets/palm-beach-county/' ) ); ?>">Palm Beach County</a></li>
					<li><a href="<?php echo esc_url( home_url( '/markets/st-lucie-county/' ) ); ?>">St. Lucie County</a></li>
					<li><a href="<?php echo esc_url( home_url( '/markets/monroe-county/' ) ); ?>">Monroe County</a></li>
				</ul>
			<?php endif; ?>
		</div>
		<div class="rr-footer__col">
			<h2 class="rr-footer__h">Contact</h2>
			<ul>
				<li><a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a></li>
				<li><a href="mailto:<?php echo esc_attr( $b['email'] ); ?>"><?php echo esc_html( $b['email'] ); ?></a></li>
				<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Private Consultation</a></li>
				<li><a href="<?php echo esc_url( home_url( '/agent-referrals/' ) ); ?>">Agent Referrals</a></li>
			</ul>
			<?php if ( array_filter( $social ) ) : ?>
				<p class="rr-footer__social">
					<?php foreach ( array_filter( $social ) as $label => $url ) : ?>
						<a href="<?php echo esc_url( $url ); ?>" rel="noopener" target="_blank"><?php echo esc_html( $label ); ?></a>
					<?php endforeach; ?>
				</p>
			<?php endif; ?>
		</div>
	</div>
	<p class="rr-footer__word" aria-hidden="true">Ramkerath</p>
	<div class="rr-footer__legal">
		<div class="rr-container rr-footer__legal-inner">
			<div class="rr-footer__broker">
				<?php echo rr_img( 'beachfront-realty-logo.jpg', $b['brokerage'], array( 'class' => 'rr-footer__broker-logo', 'width' => 64, 'height' => 64 ) ); // phpcs:ignore ?>
				<p>
					<strong>Brokered by <?php echo esc_html( $b['brokerage'] ); ?></strong><?php echo $b['broker_addr'] ? '<br>' . esc_html( $b['broker_addr'] ) : ''; ?><br>
					<?php echo esc_html( $b['name'] ); ?>, licensed Florida real estate professional<?php echo $b['license'] ? ' · License ' . esc_html( $b['license'] ) : ''; ?>.
				</p>
			</div>
			<p class="rr-footer__disclaimer">
				<span class="rr-eho" aria-hidden="true">
					<svg viewBox="0 0 32 32" width="28" height="28"><path d="M16 3 2 13h4v15h20V13h4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 17h10M11 21h10" stroke="currentColor" stroke-width="2"/></svg>
				</span>
				Equal Housing Opportunity. Information is deemed reliable but not guaranteed and should be independently verified. Property values, market data and calculator results are estimates, not appraisals. Listing information is provided by participating brokers and is subject to prior sale, change or withdrawal.
			</p>
			<p class="rr-footer__copy">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( $b['name'] ); ?>. All rights reserved. <a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy</a> · <a href="<?php echo esc_url( home_url( '/accessibility/' ) ); ?>">Accessibility</a></p>
		</div>
	</div>
</footer>
<div class="rr-mobile-bar">
	<a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>">Call</a>
	<a href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>" class="rr-mobile-bar__primary">Home Valuation</a>
</div>
<?php wp_footer(); ?>
</body>
</html>
