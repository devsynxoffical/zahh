<?php
/**
 * Site header: wordmark, local meta, phone and a full-screen menu.
 */
$b = rr_theme_business();
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="<?php echo esc_url( get_theme_file_uri( 'assets/img/rr-monogram.svg' ) ); ?>" type="image/svg+xml">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="rr-skip" href="#main">Skip to content</a>

<header class="rr-header" data-rr-header>
	<div class="rr-header__bar">
		<a class="rr-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home" aria-label="<?php echo esc_attr( $b['name'] ); ?> — home">
			<img class="rr-logo__mark" src="<?php echo esc_url( get_theme_file_uri( 'assets/img/rr-monogram.svg' ) ); ?>" alt="" width="30" height="34">
			<span class="rr-logo__text">
				<span class="rr-logo__name">Rajkumar Ramkerath, P.A.</span>
				<span class="rr-logo__sub">Luxury Homes &amp; Business</span>
			</span>
		</a>
		<p class="rr-header__meta" aria-hidden="true">
			<span>Fort Lauderdale — Miami — Palm Beach</span>
			<span>Florida <span data-rr-clock>—</span></span>
		</p>
		<nav class="rr-header__quick" aria-label="Quick links">
			<a href="<?php echo esc_url( home_url( '/sell/' ) ); ?>">Sell</a>
			<a href="<?php echo esc_url( home_url( '/luxury-residential/' ) ); ?>">Residential</a>
			<a href="<?php echo esc_url( home_url( '/commercial-real-estate/' ) ); ?>">Commercial</a>
			<a href="<?php echo esc_url( home_url( '/markets/' ) ); ?>">Markets</a>
		</nav>
		<div class="rr-header__actions">
			<a class="rr-header__phone" href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a>
			<a class="rr-pill rr-header__cta" href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>">Valuation</a>
			<button class="rr-menu-btn" type="button" aria-expanded="false" aria-controls="rr-nav" data-rr-burger>
				<span class="rr-menu-btn__label">Menu</span>
				<span class="rr-menu-btn__dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
			</button>
		</div>
	</div>
	<div class="rr-nav" id="rr-nav" aria-label="Main" role="dialog" aria-modal="true" hidden>
		<div class="rr-nav__inner">
			<nav class="rr-nav__main" aria-label="Main">
				<?php rr_nav( 'primary', 'rr-nav__list' ); ?>
			</nav>
			<aside class="rr-nav__aside">
				<p class="rr-kicker">Private valuation</p>
				<ul class="rr-nav__vals">
					<li><a href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>">Luxury home</a></li>
					<li><a href="<?php echo esc_url( home_url( '/commercial-valuation/' ) ); ?>">Commercial property</a></li>
					<li><a href="<?php echo esc_url( home_url( '/business-valuation/' ) ); ?>">Operating business</a></li>
				</ul>
				<p class="rr-kicker">Direct</p>
				<p class="rr-nav__contact">
					<a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a><br>
					<a href="mailto:<?php echo esc_attr( $b['email'] ); ?>"><?php echo esc_html( $b['email'] ); ?></a>
				</p>
				<p class="rr-nav__broker">Brokered by <?php echo esc_html( $b['brokerage'] ); ?></p>
			</aside>
		</div>
	</div>
</header>
<main id="main" class="rr-main">
