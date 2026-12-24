<?php
/**
 * Site header: utility bar with phone and brokerage, logo, main navigation.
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
	<div class="rr-utility">
		<div class="rr-container rr-utility__inner">
			<p class="rr-utility__tag">Luxury Listing Specialist <span aria-hidden="true">·</span> Residential &amp; Commercial</p>
			<p class="rr-utility__links">
				<a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo rr_icon( 'phone' ); // phpcs:ignore ?><?php echo esc_html( $b['phone'] ); ?></a>
				<a href="mailto:<?php echo esc_attr( $b['email'] ); ?>" class="rr-utility__email"><?php echo rr_icon( 'mail' ); // phpcs:ignore ?><?php echo esc_html( $b['email'] ); ?></a>
				<span class="rr-utility__broker">Brokered by <?php echo esc_html( $b['brokerage'] ); ?></span>
			</p>
		</div>
	</div>
	<div class="rr-container rr-header__bar">
		<a class="rr-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home" aria-label="<?php echo esc_attr( $b['name'] ); ?> — home">
			<img class="rr-logo__mark" src="<?php echo esc_url( get_theme_file_uri( 'assets/img/rr-monogram.svg' ) ); ?>" alt="" width="40" height="45">
			<span class="rr-logo__text">
				<span class="rr-logo__name">Rajkumar Ramkerath, P.A.</span>
				<span class="rr-logo__sub"><?php echo esc_html( $b['brand'] ); ?></span>
			</span>
		</a>
		<button class="rr-burger" type="button" aria-expanded="false" aria-controls="rr-nav" data-rr-burger>
			<span class="rr-burger__lines" aria-hidden="true"></span><span class="screen-reader-text">Menu</span>
		</button>
		<nav class="rr-nav" id="rr-nav" aria-label="Main">
			<?php rr_nav( 'primary', 'rr-nav__list' ); ?>
			<a class="rr-btn rr-btn--gold rr-nav__cta" href="<?php echo esc_url( home_url( '/home-valuation/' ) ); ?>">Home Valuation</a>
		</nav>
	</div>
</header>
<main id="main" class="rr-main">
