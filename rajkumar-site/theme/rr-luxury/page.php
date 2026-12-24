<?php
/**
 * Default page template: specialty, market and community pages.
 * Article with a sticky consultation card, then FAQs, related pages and the lead form.
 */
get_header();
while ( have_posts() ) :
	the_post();
	$id       = get_the_ID();
	$children = get_pages( array( 'parent' => $id, 'sort_column' => 'menu_order,post_title', 'number' => 12 ) );
	$b        = rr_theme_business();
	rr_page_hero();
	?>
	<div class="rr-container rr-layout">
		<article class="rr-article rr-prose">
			<?php the_content(); ?>
		</article>
		<aside class="rr-aside" aria-label="Contact Rajkumar">
			<div class="rr-aside__card">
				<?php echo rr_img( 'rajkumar-headshot-gold.jpg', $b['name'], array( 'class' => 'rr-aside__photo', 'width' => 120, 'height' => 120 ) ); // phpcs:ignore ?>
				<p class="rr-aside__name"><?php echo esc_html( $b['name'] ); ?></p>
				<p class="rr-aside__role">Luxury Listing Specialist</p>
				<a class="rr-btn rr-btn--gold rr-btn--block" href="#contact"><?php echo esc_html( rr_cta_label( $id ) ); ?></a>
				<a class="rr-btn rr-btn--outline rr-btn--block" href="<?php echo esc_attr( rr_tel( $b['phone'] ) ); ?>"><?php echo esc_html( $b['phone'] ); ?></a>
				<p class="rr-aside__broker">Brokered by <?php echo esc_html( $b['brokerage'] ); ?></p>
			</div>
			<?php if ( $children ) : ?>
				<nav class="rr-aside__nav" aria-label="In this section">
					<p class="rr-kicker">In this section</p>
					<ul>
						<?php foreach ( $children as $c ) : ?>
							<li><a href="<?php echo esc_url( get_permalink( $c ) ); ?>"><?php echo esc_html( get_the_title( $c ) ); ?></a></li>
						<?php endforeach; ?>
					</ul>
				</nav>
			<?php endif; ?>
		</aside>
	</div>
	<?php
	rr_faq_section( $id );
	rr_related_pages( $id );
	rr_contact_section();
endwhile;
get_footer();
