<?php
get_header();
?>
<header class="rr-page-hero">
	<div class="rr-container rr-page-hero__inner">
		<p class="rr-kicker">Page not found</p>
		<h1 class="rr-page-hero__title">This page has moved or no longer exists.</h1>
		<p class="rr-page-hero__lead">Start from the homepage, request a valuation, or call directly.</p>
		<div class="rr-page-hero__actions">
			<a class="rr-btn rr-btn--gold" href="<?php echo esc_url( home_url( '/' ) ); ?>">Homepage</a>
			<a class="rr-btn rr-btn--ghost" href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>">Home Valuation</a>
		</div>
	</div>
</header>
<?php
get_footer();
