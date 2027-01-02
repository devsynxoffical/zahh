<?php
/**
 * Market Intelligence article.
 */
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<header class="rr-page-hero">
		<div class="rr-container rr-page-hero__inner">
			<div class="rr-meta-row"><span>Insights</span><span class="rr-meta-row__right">South Florida &middot; 26.1224&deg; N</span></div>
			<p class="rr-kicker"><?php echo esc_html( get_the_date() ); ?> · Market intelligence</p>
			<h1 class="rr-page-hero__title" data-split><?php the_title(); ?></h1>
		</div>
		<?php if ( has_post_thumbnail() ) : ?>
			<div class="rr-page-hero__media" data-clip><div class="rr-page-hero__frame" data-parallax>
				<?php the_post_thumbnail( 'rr-hero', array( 'class' => 'rr-page-hero__img', 'loading' => 'eager', 'alt' => '' ) ); ?>
			</div></div>
		<?php endif; ?>
	</header>
	<div class="rr-container rr-container--narrow">
		<article class="rr-article rr-prose"><?php the_content(); ?></article>
	</div>
	<?php
	rr_contact_section( 'consultation' );
endwhile;
get_footer();
