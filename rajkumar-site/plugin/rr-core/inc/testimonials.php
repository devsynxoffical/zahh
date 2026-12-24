<?php
/**
 * Testimonials. Only real client testimonials entered here are shown; the homepage section
 * stays hidden until at least one is published.
 */
defined( 'ABSPATH' ) || exit;

function rr_register_testimonial_cpt() {
	register_post_type( 'rr_testimonial', array(
		'labels'       => array(
			'name'          => 'Testimonials',
			'singular_name' => 'Testimonial',
			'add_new_item'  => 'Add Testimonial',
		),
		'public'       => false,
		'show_ui'      => true,
		'show_in_rest' => true,
		'menu_icon'    => 'dashicons-format-quote',
		'supports'     => array( 'title', 'editor', 'custom-fields', 'page-attributes' ),
	) );
	register_post_meta( 'rr_testimonial', 'rr_client_detail', array(
		'type'         => 'string',
		'single'       => true,
		'show_in_rest' => true,
	) );
}
add_action( 'init', 'rr_register_testimonial_cpt' );

function rr_get_testimonials( int $limit = 6 ): array {
	return get_posts( array(
		'post_type'      => 'rr_testimonial',
		'posts_per_page' => $limit,
		'orderby'        => 'menu_order date',
		'order'          => 'ASC',
	) );
}
