<?php
/**
 * Template Name: About / profile
 * Portrait beside the biography, then credentials and the consultation form.
 */
get_header();
while ( have_posts() ) :
	the_post();
	$b = rr_theme_business();
	rr_page_hero( array( 'cta' => false ) );
	?>
	<section class="rr-about">
		<div class="rr-container rr-about__grid">
			<figure class="rr-about__photo">
				<?php echo rr_img( 'rajkumar-portrait-black-red.jpg', $b['name'] ); // phpcs:ignore ?>
				<figcaption>
					<span class="rr-about__name"><?php echo esc_html( $b['name'] ); ?></span>
					<span><?php echo esc_html( $b['title'] ); ?></span>
				</figcaption>
			</figure>
			<div class="rr-prose">
				<?php the_content(); ?>
			</div>
		</div>
	</section>
	<?php
	rr_faq_section( get_the_ID() );
	rr_contact_section( 'consultation' );
endwhile;
get_footer();
