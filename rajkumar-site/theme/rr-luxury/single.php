<?php
/**
 * Market Intelligence article.
 */
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<header class="rr-page-hero<?php echo has_post_thumbnail() ? ' rr-page-hero--image' : ''; ?>">
		<?php
		if ( has_post_thumbnail() ) {
			the_post_thumbnail( 'rr-hero', array( 'class' => 'rr-page-hero__img', 'loading' => 'eager', 'alt' => '' ) );
		}
		?>
		<div class="rr-container rr-page-hero__inner">
			<p class="rr-kicker"><?php echo esc_html( get_the_date() ); ?> · Market intelligence</p>
			<h1 class="rr-page-hero__title"><?php the_title(); ?></h1>
		</div>
	</header>
	<div class="rr-container rr-container--narrow">
		<article class="rr-article rr-prose"><?php the_content(); ?></article>
	</div>
	<?php
	rr_contact_section( 'consultation' );
endwhile;
get_footer();
