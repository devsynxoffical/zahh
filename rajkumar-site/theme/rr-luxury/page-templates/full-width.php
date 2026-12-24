<?php
/**
 * Template Name: Full width
 * For tools and wide content: property search, calculators, booking.
 */
get_header();
while ( have_posts() ) :
	the_post();
	rr_page_hero( array( 'cta' => false ) );
	?>
	<section class="rr-full">
		<div class="rr-container rr-prose rr-prose--wide">
			<?php the_content(); ?>
		</div>
	</section>
	<?php
	rr_faq_section( get_the_ID() );
	rr_contact_section();
endwhile;
get_footer();
