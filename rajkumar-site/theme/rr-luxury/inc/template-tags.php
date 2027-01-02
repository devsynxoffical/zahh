<?php
/**
 * Template helpers.
 */
defined( 'ABSPATH' ) || exit;

/**
 * Theme image with fixed dimensions (prevents layout shift) and lazy loading by default.
 */
function rr_img( string $file, string $alt, array $attrs = array() ): string {
	static $sizes = array();
	$path = get_theme_file_path( 'assets/img/' . $file );
	if ( ! isset( $sizes[ $file ] ) ) {
		$sizes[ $file ] = file_exists( $path ) ? (array) getimagesize( $path ) : array( 0, 0 );
	}
	$attrs = array_merge( array(
		'src'      => get_theme_file_uri( 'assets/img/' . $file ),
		'alt'      => $alt,
		'width'    => $sizes[ $file ][0] ?? '',
		'height'   => $sizes[ $file ][1] ?? '',
		'loading'  => 'lazy',
		'decoding' => 'async',
	), $attrs );
	$html = '<img';
	foreach ( $attrs as $k => $v ) {
		if ( '' === $v || false === $v ) {
			continue;
		}
		$html .= ' ' . $k . '="' . ( 'src' === $k ? esc_url( $v ) : esc_attr( $v ) ) . '"';
	}
	return $html . '>';
}

function rr_tel( string $phone ): string {
	return 'tel:+1' . preg_replace( '/[^0-9]/', '', $phone );
}

/**
 * Small inline icons (stroke = currentColor).
 */
function rr_icon( string $name ): string {
	$paths = array(
		'phone'  => '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
		'mail'   => '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
		'arrow'  => '<path d="M5 12h14M13 6l6 6-6 6"/>',
		'home'   => '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
		'office' => '<rect x="4" y="3" width="16" height="18"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
		'brief'  => '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V4h6v3M3 12h18"/>',
		'wave'   => '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><circle cx="12" cy="7" r="3"/>',
		'golf'   => '<path d="M12 18V3l6 3-6 3"/><ellipse cx="12" cy="19" rx="7" ry="2"/>',
		'cross'  => '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 7v10M7 12h10"/>',
		'column' => '<path d="M3 21h18M4 9h16M12 3 3 8h18zM6 9v10M10 9v10M14 9v10M18 9v10"/>',
		'chart'  => '<path d="M3 21h18M6 17v-5M11 17V8M16 17v-8M21 6l-5 3-5-4-5 4"/>',
		'globe'  => '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
		'key'    => '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
		'quote'  => '<path d="M9 7H5v6h4l-2 4M19 7h-4v6h4l-2 4"/>',
	);
	if ( ! isset( $paths[ $name ] ) ) {
		return '';
	}
	return '<svg class="rr-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $paths[ $name ] . '</svg>';
}

/**
 * Whether the current page shows a full-bleed image hero.
 */
function rr_has_image_hero(): bool {
	return is_page() && ! is_front_page() && has_post_thumbnail( get_queried_object_id() );
}

/**
 * Breadcrumb trail for pages (the matching BreadcrumbList schema is output by RR Core).
 */
function rr_breadcrumbs(): string {
	if ( ! is_page() || is_front_page() ) {
		return '';
	}
	$id    = get_queried_object_id();
	$items = array( '<a href="' . esc_url( home_url( '/' ) ) . '">Home</a>' );
	foreach ( array_reverse( get_post_ancestors( $id ) ) as $a ) {
		$items[] = '<a href="' . esc_url( get_permalink( $a ) ) . '">' . esc_html( get_the_title( $a ) ) . '</a>';
	}
	$items[] = '<span aria-current="page">' . esc_html( get_the_title( $id ) ) . '</span>';
	return '<nav class="rr-breadcrumbs" aria-label="Breadcrumb">' . implode( '<span class="rr-breadcrumbs__sep" aria-hidden="true">/</span>', $items ) . '</nav>';
}

/**
 * Ambient background video in up to 4K. main.js picks one source to fit the screen and connection:
 * AV1 4K where supported, H.264 4K on other large/high-density screens, 1080p or 720p elsewhere.
 * Files live in assets/video as {name}-2160-av1.mp4, {name}-2160.mp4, {name}-1080.mp4, {name}-720.mp4
 * and {name}-poster.jpg. Videos are muted, silent and decorative, so they are hidden from screen readers.
 */
function rr_video( string $name, string $class = '', bool $eager = false ): string {
	$base = get_theme_file_uri( 'assets/video/' . $name );
	if ( ! file_exists( get_theme_file_path( 'assets/video/' . $name . '-1080.mp4' ) ) ) {
		return '';
	}
	return sprintf(
		'<video class="rr-video %1$s" data-rr-video data-av1="%2$s-2160-av1.mp4" data-uhd="%2$s-2160.mp4" data-hd="%2$s-1080.mp4" data-sd="%2$s-720.mp4"%3$s poster="%2$s-poster.jpg" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>',
		esc_attr( $class ),
		esc_url( $base ),
		$eager ? ' data-eager' : ''
	);
}

/**
 * Which ambient video suits a page, from the section of the site it belongs to.
 */
function rr_page_video( int $id ): string {
	$slugs = array_map( function ( $p ) {
		return get_post_field( 'post_name', $p );
	}, array_merge( array( $id ), get_post_ancestors( $id ) ) );
	$map = array(
		'golf-course-communities'             => 'golf-bay',
		'waterfront-luxury-homes'             => 'coast-south-beach',
		'luxury-residential'                  => 'coast-south-beach',
		'commercial-real-estate'              => 'city-night',
		'medical-healthcare-real-estate'      => 'city-night',
		'religious-institutional-real-estate' => 'city-night',
		'business-sales-acquisitions'         => 'city-night',
		'markets'                             => 'hero-miami-sunset',
		'relocation-international'            => 'coast-south-beach',
		'sell'                                => 'hero-miami-sunset',
	);
	foreach ( $slugs as $s ) {
		if ( isset( $map[ $s ] ) ) {
			return $map[ $s ];
		}
	}
	return '';
}

/**
 * Page hero: mono meta row, large serif title, lead; then a full-bleed image or 4K video that
 * opens up as the visitor scrolls. Title, kicker and subtitle come from the page.
 */
function rr_page_hero( array $args = array() ) {
	$id       = get_queried_object_id();
	$kicker   = $args['kicker'] ?? get_post_meta( $id, 'rr_kicker', true );
	$subtitle = $args['subtitle'] ?? ( get_post_meta( $id, 'rr_subtitle', true ) ?: get_post_field( 'post_excerpt', $id ) );
	$cta      = $args['cta'] ?? true;
	$video    = $args['video'] ?? rr_page_video( (int) $id );
	$image    = has_post_thumbnail( $id );
	$b        = rr_theme_business();
	?>
	<header class="rr-page-hero">
		<div class="rr-container rr-page-hero__inner">
			<div class="rr-meta-row">
				<?php echo rr_breadcrumbs(); // phpcs:ignore ?>
				<span class="rr-meta-row__right">South Florida <span aria-hidden="true">·</span> 26.1224° N</span>
			</div>
			<div class="rr-page-hero__grid">
				<div>
					<?php if ( $kicker ) : ?>
						<p class="rr-kicker"><?php echo esc_html( $kicker ); ?></p>
					<?php endif; ?>
					<h1 class="rr-page-hero__title" data-split><?php echo esc_html( get_the_title( $id ) ); ?></h1>
				</div>
				<div class="rr-page-hero__side">
					<?php if ( $subtitle ) : ?>
						<p class="rr-page-hero__lead" data-fade><?php echo esc_html( $subtitle ); ?></p>
					<?php endif; ?>
					<?php if ( $cta ) : ?>
						<div class="rr-page-hero__actions" data-fade>
							<a class="rr-btn rr-btn--dark" href="#contact"><?php echo esc_html( rr_cta_label( $id ) ); ?> <?php echo rr_icon( 'arrow' ); // phpcs:ignore ?></a>
							<a class="rr-textlink" href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a>
						</div>
					<?php endif; ?>
				</div>
			</div>
		</div>
		<?php if ( $image || $video ) : ?>
			<div class="rr-page-hero__media" data-clip>
				<div class="rr-page-hero__frame" data-parallax>
					<?php
					if ( $image ) {
						echo get_the_post_thumbnail( $id, 'rr-hero', array( 'class' => 'rr-page-hero__img', 'loading' => 'eager', 'fetchpriority' => 'high', 'alt' => '' ) );
					}
					if ( $video ) {
						echo rr_video( $video, 'rr-page-hero__video', true ); // phpcs:ignore
					}
					?>
				</div>
			</div>
		<?php endif; ?>
	</header>
	<?php
}

/**
 * Which lead form a page leads to (rr_cta field, else inferred from its section of the site).
 */
function rr_cta_type( int $id ): string {
	$type = (string) get_post_meta( $id, 'rr_cta', true );
	if ( $type ) {
		return $type;
	}
	$slugs = array_map( function ( $p ) {
		return get_post_field( 'post_name', $p );
	}, array_merge( array( $id ), get_post_ancestors( $id ) ) );
	$map   = array(
		'commercial-real-estate'               => 'commercial',
		'medical-healthcare-real-estate'       => 'commercial',
		'religious-institutional-real-estate'  => 'commercial',
		'business-sales-acquisitions'          => 'business',
		'agent-referrals'                      => 'referral',
		'relocation-international'            => 'buyer',
	);
	foreach ( $slugs as $s ) {
		if ( isset( $map[ $s ] ) ) {
			return $map[ $s ];
		}
	}
	return 'home';
}

function rr_cta_label( int $id ): string {
	$labels = array(
		'home'         => 'Request a Home Valuation',
		'commercial'   => 'Request a Commercial Valuation',
		'business'     => 'Request a Business Valuation',
		'consultation' => 'Request a Private Consultation',
		'buyer'        => 'Start Your Property Search',
		'referral'     => 'Send a Client Referral',
	);
	return $labels[ rr_cta_type( $id ) ] ?? $labels['consultation'];
}

/**
 * Closing lead-capture section used on every inner page.
 */
function rr_contact_section( string $type = '', string $heading = '' ) {
	$id   = get_queried_object_id();
	$type = $type ? $type : rr_cta_type( (int) $id );
	$b    = rr_theme_business();
	$copy = array(
		'home'         => array( 'Know what your home is worth in today’s market.', 'A private, no-obligation valuation prepared personally by Rajkumar, based on recent sales, current competition and your property’s unique features.' ),
		'commercial'   => array( 'Understand the value of your commercial property.', 'Confidential guidance for owners of office, retail, industrial, multifamily, medical, religious and institutional property.' ),
		'business'     => array( 'Considering selling your business?', 'Discreet, confidential guidance on value, timing and the right buyers — with or without the real estate.' ),
		'consultation' => array( 'Let’s talk about your real estate goals.', 'Book a private consultation by phone, video or in person.' ),
		'buyer'        => array( 'Find the right South Florida property.', 'Tell me what you are looking for and receive matching homes, estates and investment opportunities.' ),
		'referral'     => array( 'Refer your client with confidence.', 'Your clients receive personal, professional representation and you receive prompt updates throughout the transaction.' ),
	);
	$c    = $copy[ $type ] ?? $copy['consultation'];
	?>
	<section class="rr-contact" id="contact">
		<div class="rr-container rr-contact__grid">
			<div class="rr-contact__intro">
				<p class="rr-kicker">Private &amp; confidential</p>
				<h2 class="rr-h2" data-split><?php echo esc_html( $heading ? $heading : $c[0] ); ?></h2>
				<p class="rr-contact__lead"><?php echo esc_html( $c[1] ); ?></p>
				<div class="rr-contact__agent">
					<?php echo rr_img( 'rajkumar-headshot-gold.jpg', $b['name'], array( 'class' => 'rr-contact__photo', 'width' => 96, 'height' => 96 ) ); // phpcs:ignore ?>
					<div>
						<p class="rr-contact__name"><?php echo esc_html( $b['name'] ); ?></p>
						<p class="rr-contact__role">Luxury Listing Specialist</p>
						<p><a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a></p>
					</div>
				</div>
			</div>
			<div class="rr-contact__form">
				<?php echo do_shortcode( '[rr_lead_form type="' . esc_attr( $type ) . '"]' ); // phpcs:ignore ?>
			</div>
		</div>
	</section>
	<?php
}

/**
 * FAQ block from the page's rr_faq field (FAQPage schema is output by RR Core).
 */
function rr_faq_section( int $id ) {
	if ( ! function_exists( 'rr_get_faq' ) ) {
		return;
	}
	$faq = rr_get_faq( $id );
	if ( ! $faq ) {
		return;
	}
	echo '<section class="rr-faq"><div class="rr-container rr-faq__grid"><div class="rr-faq__head"><p class="rr-kicker">Questions &amp; answers</p><h2 class="rr-h2" data-split>Frequently asked questions</h2></div><div class="rr-faq__list">';
	foreach ( $faq as $item ) {
		echo '<details class="rr-faq__item"><summary>' . esc_html( $item['q'] ) . '</summary><p>' . esc_html( $item['a'] ) . '</p></details>';
	}
	echo '</div></div></section>';
}

/**
 * Sibling pages, for internal linking at the end of each page.
 */
function rr_related_pages( int $id, int $limit = 6 ) {
	$parent = (int) wp_get_post_parent_id( $id );
	if ( ! $parent ) {
		return;
	}
	$pages = get_pages( array(
		'parent'      => $parent,
		'exclude'     => array( $id ),
		'sort_column' => 'menu_order,post_title',
		'number'      => $limit,
	) );
	if ( ! $pages ) {
		return;
	}
	echo '<section class="rr-related"><div class="rr-container"><p class="rr-kicker">Continue exploring</p><h2 class="rr-h2" data-split>' . esc_html( get_the_title( $parent ) ) . '</h2><ul class="rr-related__list">';
	foreach ( $pages as $p ) {
		echo '<li><a href="' . esc_url( get_permalink( $p ) ) . '">' . esc_html( get_the_title( $p ) ) . rr_icon( 'arrow' ) . '</a></li>'; // phpcs:ignore
	}
	echo '</ul></div></section>';
}
