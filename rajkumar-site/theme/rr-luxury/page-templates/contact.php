<?php
/**
 * Template Name: Contact & consultation
 */
get_header();
while ( have_posts() ) :
	the_post();
	rr_page_hero( array( 'cta' => false ) );
	?>
	<section class="rr-contact-page">
		<div class="rr-container rr-contact-page__grid">
			<div class="rr-prose">
				<?php the_content(); ?>
				<?php echo do_shortcode( '[rr_contact_details]' ); // phpcs:ignore ?>
			</div>
			<div class="rr-contact-page__form" id="contact">
				<?php echo do_shortcode( '[rr_booking]' ); // phpcs:ignore ?>
			</div>
		</div>
	</section>
	<?php
endwhile;
get_footer();
