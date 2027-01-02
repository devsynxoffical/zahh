<?php
/**
 * Fallback and Market Intelligence article listing.
 */
get_header();
?>
<header class="rr-page-hero">
	<div class="rr-container rr-page-hero__inner">
		<div class="rr-meta-row"><span>Insights</span><span class="rr-meta-row__right">South Florida &middot; 26.1224&deg; N</span></div>
		<p class="rr-kicker">Market intelligence</p>
		<h1 class="rr-page-hero__title" data-split><?php echo is_home() ? esc_html( get_the_title( (int) get_option( 'page_for_posts' ) ) ?: 'Insights' ) : wp_kses_post( get_the_archive_title() ); ?></h1>
	</div>
</header>
<section class="rr-full">
	<div class="rr-container">
		<?php if ( have_posts() ) : ?>
			<div class="rr-cards">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<a class="rr-card" href="<?php the_permalink(); ?>">
						<?php
						if ( has_post_thumbnail() ) {
							the_post_thumbnail( 'rr-card', array( 'class' => 'rr-card__img' ) );
						}
						?>
						<span class="rr-card__body">
							<span class="rr-kicker"><?php echo esc_html( get_the_date() ); ?></span>
							<span class="rr-card__title"><?php the_title(); ?></span>
							<span class="rr-card__text"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 24 ) ); ?></span>
							<span class="rr-card__more">Read</span>
						</span>
					</a>
				<?php endwhile; ?>
			</div>
			<?php the_posts_pagination(); ?>
		<?php else : ?>
			<p>No articles yet.</p>
		<?php endif; ?>
	</div>
</section>
<?php
get_footer();
