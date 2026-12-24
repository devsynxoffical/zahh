<?php
/**
 * Template Name: Division hub
 * Section landing page: introduction, then a card for every child page.
 */
get_header();
while ( have_posts() ) :
	the_post();
	$id = get_the_ID();
	rr_page_hero();
	?>
	<section class="rr-hub-intro">
		<div class="rr-container rr-container--narrow rr-prose">
			<?php the_content(); ?>
		</div>
	</section>
	<section class="rr-hub-cards">
		<div class="rr-container">
			<?php echo do_shortcode( '[rr_child_pages]' ); // phpcs:ignore ?>
		</div>
	</section>
	<?php
	rr_faq_section( $id );
	rr_contact_section();
endwhile;
get_footer();
