<?php
/**
 * Template Name: Valuation / seller landing
 * Conversion page: the valuation form sits beside the headline, above the fold.
 * The form type comes from the page's rr_cta field (home, commercial or business).
 */
get_header();
while ( have_posts() ) :
	the_post();
	$id       = get_the_ID();
	$type     = rr_cta_type( $id );
	$kicker   = get_post_meta( $id, 'rr_kicker', true );
	$subtitle = get_post_meta( $id, 'rr_subtitle', true ) ?: get_the_excerpt();
	$b        = rr_theme_business();
	?>
	<header class="rr-val-hero">
		<?php
		if ( has_post_thumbnail() ) {
			the_post_thumbnail( 'rr-hero', array( 'class' => 'rr-val-hero__img', 'loading' => 'eager', 'fetchpriority' => 'high', 'alt' => '' ) );
		}
		?>
		<div class="rr-container rr-val-hero__grid">
			<div class="rr-val-hero__text">
				<?php echo rr_breadcrumbs(); // phpcs:ignore ?>
				<?php if ( $kicker ) : ?>
					<p class="rr-kicker"><?php echo esc_html( $kicker ); ?></p>
				<?php endif; ?>
				<h1 class="rr-page-hero__title"><?php the_title(); ?></h1>
				<p class="rr-page-hero__lead"><?php echo esc_html( $subtitle ); ?></p>
				<ul class="rr-checklist rr-checklist--light">
					<li>Prepared personally — not an automated estimate</li>
					<li>Private, confidential and without obligation</li>
					<li>Delivered with a clear pricing and marketing strategy</li>
				</ul>
				<p class="rr-val-hero__call">Prefer to talk? <a href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a></p>
			</div>
			<div class="rr-val-hero__form" id="contact">
				<?php echo do_shortcode( '[rr_lead_form type="' . esc_attr( $type ) . '"]' ); // phpcs:ignore ?>
			</div>
		</div>
	</header>
	<section class="rr-hub-intro">
		<div class="rr-container rr-container--narrow rr-prose">
			<?php the_content(); ?>
		</div>
	</section>
	<?php
	rr_faq_section( $id );
	rr_related_pages( $id );
endwhile;
get_footer();
