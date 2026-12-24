/* RR Luxury: header state, mobile menu, gentle reveal on scroll. */
(function () {
	'use strict';
	document.documentElement.classList.add('js');

	var header = document.querySelector('[data-rr-header]');
	var burger = document.querySelector('[data-rr-burger]');

	function onScroll() {
		if (header) { header.classList.toggle('is-solid', window.scrollY > 40); }
	}
	onScroll();
	window.addEventListener('scroll', onScroll, { passive: true });

	if (burger && header) {
		burger.addEventListener('click', function () {
			var open = burger.getAttribute('aria-expanded') !== 'true';
			burger.setAttribute('aria-expanded', String(open));
			header.classList.toggle('is-open', open);
			document.body.style.overflow = open ? 'hidden' : '';
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && header.classList.contains('is-open')) { burger.click(); burger.focus(); }
		});
		header.querySelectorAll('.rr-nav a').forEach(function (a) {
			a.addEventListener('click', function () {
				if (header.classList.contains('is-open') && a.getAttribute('href').indexOf('#') !== -1) { burger.click(); }
			});
		});
	}

	// Reveal sections as they enter the viewport.
	var targets = document.querySelectorAll('.rr-section-head, .rr-intro__grid > *, .rr-valcard, .rr-division, .rr-process__steps li, .rr-markets__list li, .rr-band__item, .rr-card, .rr-quote');
	if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
			});
		}, { rootMargin: '0px 0px -8% 0px' });
		targets.forEach(function (el, i) {
			el.setAttribute('data-reveal', '');
			el.style.transitionDelay = (i % 4) * 80 + 'ms';
			io.observe(el);
		});
	}
})();
