/* RR Luxury 2.0 — motion and behaviour.
 * Lenis smooth scrolling + GSAP ScrollTrigger/SplitText. Everything degrades to a fully visible,
 * static page when JavaScript is off or the visitor prefers reduced motion.
 */
(function () {
	'use strict';

	var doc = document.documentElement;
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
	var motion = hasGsap && !reduce;
	doc.classList.add('js', motion ? 'js-motion' : 'no-motion');

	var header = document.querySelector('[data-rr-header]');
	var burger = document.querySelector('[data-rr-burger]');
	var nav = document.getElementById('rr-nav');
	var lenis = null;

	/* ---------------------------------------------------------------- Clock */
	var clock = document.querySelector('[data-rr-clock]');
	if (clock && window.Intl) {
		var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false });
		var tick = function () { clock.textContent = fmt.format(new Date()) + ' ET'; };
		tick();
		setInterval(tick, 30000);
	}

	/* ------------------------------------------------------------ Smooth scroll */
	if (motion && typeof window.Lenis !== 'undefined') {
		lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
		lenis.on('scroll', window.ScrollTrigger.update);
		window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
		window.gsap.ticker.lagSmoothing(0);
		document.querySelectorAll('a[href^="#"]').forEach(function (a) {
			a.addEventListener('click', function (e) {
				var id = a.getAttribute('href');
				if (id.length < 2) { return; }
				var target = document.querySelector(id);
				if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
			});
		});
	}

	/* ------------------------------------------------------- Header behaviour */
	var lastY = 0;
	function onScroll(y) {
		if (!header) { return; }
		header.classList.toggle('is-solid', y > 60);
		header.classList.toggle('is-hidden', y > 400 && y > lastY + 2);
		if (y < lastY - 2) { header.classList.remove('is-hidden'); }
		lastY = y;
	}
	if (lenis) { lenis.on('scroll', function (e) { onScroll(e.scroll); }); } else { window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true }); }
	onScroll(window.scrollY);

	function setMenu(open) {
		if (!burger || !header || !nav) { return; }
		burger.setAttribute('aria-expanded', String(open));
		burger.querySelector('.rr-menu-btn__label').textContent = open ? 'Close' : 'Menu';
		header.classList.toggle('is-open', open);
		document.body.classList.toggle('rr-menu-open', open);
		if (open) { nav.hidden = false; header.classList.remove('is-hidden'); }
		if (lenis) { open ? lenis.stop() : lenis.start(); } else { document.body.style.overflow = open ? 'hidden' : ''; }
		if (open) { var first = nav.querySelector('a'); if (first) { setTimeout(function () { first.focus({ preventScroll: true }); }, 400); } }
	}
	if (burger) {
		burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); burger.focus(); }
		});
		nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
	}

	/* ---------------------------------------------------------- 4K video loader
	 * One source per video, chosen for the screen and connection:
	 * AV1 2160p → H.264 2160p → 1080p → 720p. Videos load when near the viewport
	 * and pause when out of view.
	 */
	var probe = document.createElement('video');
	var av1 = !!(probe.canPlayType && probe.canPlayType('video/mp4; codecs="av01.0.12M.10"'));
	var conn = navigator.connection || {};
	var slow = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
	function pickSource(v) {
		var rect = v.getBoundingClientRect();
		var px = Math.max(rect.width, window.innerWidth * 0.6) * Math.min(window.devicePixelRatio || 1, 2);
		if (slow) { return v.dataset.sd; }
		if (px > 2000 && !(conn.effectiveType === '3g')) { return av1 ? v.dataset.av1 : v.dataset.uhd; }
		if (px > 1000) { return v.dataset.hd; }
		return v.dataset.sd;
	}
	function loadVideo(v) {
		if (v.dataset.loaded) { return; }
		v.dataset.loaded = '1';
		v.src = pickSource(v);
		v.muted = true;
		v.addEventListener('loadeddata', function () { v.classList.add('is-ready'); }, { once: true });
		if (!reduce) { var p = v.play(); if (p && p.catch) { p.catch(function () {}); } }
	}
	var videos = document.querySelectorAll('[data-rr-video]');
	if ('IntersectionObserver' in window) {
		var vio = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				var v = entry.target;
				if (entry.isIntersecting) {
					loadVideo(v);
					if (!reduce && v.paused) { var p = v.play(); if (p && p.catch) { p.catch(function () {}); } }
				} else if (v.dataset.loaded && !v.paused) {
					v.pause();
				}
			});
		}, { rootMargin: '300px 0px' });
		videos.forEach(function (v) { if (v.hasAttribute('data-eager')) { loadVideo(v); } vio.observe(v); });
	} else {
		videos.forEach(loadVideo);
	}

	/* ---------------------------------------------------------- Hover image list */
	var hoverImg = document.querySelector('[data-rr-hoverimg]');
	var hoverList = document.querySelector('[data-rr-hoverlist]');
	if (hoverImg && hoverList && window.matchMedia('(hover: hover) and (min-width: 901px)').matches) {
		var img = hoverImg.querySelector('img');
		var hx = 0, hy = 0, cx = 0, cy = 0, running = false;
		var move = function () {
			cx += (hx - cx) * 0.14; cy += (hy - cy) * 0.14;
			hoverImg.style.left = cx + 'px'; hoverImg.style.top = cy + 'px';
			if (running) { requestAnimationFrame(move); }
		};
		hoverList.querySelectorAll('a[data-img]').forEach(function (a) {
			a.addEventListener('mouseenter', function (e) {
				img.src = a.dataset.img;
				hx = cx = e.clientX; hy = cy = e.clientY;
				hoverImg.classList.add('is-on');
				if (!running) { running = true; requestAnimationFrame(move); }
			});
			a.addEventListener('mousemove', function (e) { hx = e.clientX; hy = e.clientY; });
			a.addEventListener('mouseleave', function () { hoverImg.classList.remove('is-on'); running = false; });
		});
	}

	if (!motion) { return; }

	/* ================================================================ Motion */
	var gsap = window.gsap;
	var ST = window.ScrollTrigger;
	gsap.registerPlugin(ST);
	if (window.SplitText) { gsap.registerPlugin(window.SplitText); }
	var ease = 'expo.out';
	var mm = gsap.matchMedia();

	function splitLines(el) {
		if (!window.SplitText) { return null; }
		return new window.SplitText(el, { type: 'lines', linesClass: 'rr-line', mask: 'lines', autoSplit: true });
	}

	document.fonts.ready.then(function () {
		/* Homepage hero entrance */
		var heroTitle = document.querySelector('[data-hero-title]');
		var heroWord = document.querySelector('[data-hero-word]');
		if (heroTitle) {
			var tl = gsap.timeline({ defaults: { ease: ease } });
			var s = splitLines(heroTitle);
			if (s) { tl.from(s.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.2); }
			if (heroWord) {
				var chars = window.SplitText ? new window.SplitText(heroWord, { type: 'chars' }).chars : [heroWord];
				gsap.set(heroWord, { overflow: 'hidden' });
				tl.from(chars, { yPercent: 100, duration: 1.6, stagger: 0.045 }, 0.1);
			}
			tl.from('[data-hero-fade]', { opacity: 0, y: 20, duration: 1.2, stagger: 0.1 }, 0.7);
			tl.from('.rr-hero__video', { scale: 1.12, duration: 2.4 }, 0);

			gsap.to('.rr-hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.rr-hero', start: 'top top', end: 'bottom top', scrub: true } });
			if (heroWord) { gsap.to(heroWord, { yPercent: -30, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.rr-hero', start: 'top top', end: 'bottom top', scrub: true } }); }
		}

		/* Split headings: lines rise into place */
		document.querySelectorAll('[data-split]').forEach(function (el) {
			if (el.hasAttribute('data-hero-title')) { return; }
			var s = splitLines(el);
			if (!s) { return; }
			gsap.from(s.lines, { yPercent: 105, duration: 1.3, ease: ease, stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
		});

		/* Fading blocks */
		gsap.utils.toArray('[data-fade]').forEach(function (el) {
			gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: ease, startAt: { y: 24 }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
		});

		/* Statement: words brighten as you read */
		document.querySelectorAll('[data-words]').forEach(function (el) {
			if (!window.SplitText) { return; }
			var s = new window.SplitText(el, { type: 'words' });
			gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
			gsap.from(el.querySelectorAll('.rr-pill-img'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: ease, stagger: 0.15, scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
		});

		/* Image / video reveals: clip opens, then gentle parallax */
		gsap.utils.toArray('[data-clip]').forEach(function (el) {
			gsap.fromTo(el, { clipPath: 'inset(12% 6% 12% 6% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true } });
		});
		gsap.utils.toArray('[data-parallax]').forEach(function (el) {
			var inner = el.querySelector('img, video') || el;
			gsap.fromTo(inner, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
		});

		/* Counters */
		gsap.utils.toArray('[data-count]').forEach(function (el) {
			var end = parseInt(el.dataset.count, 10) || 0;
			var o = { v: 0 };
			gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: function () { el.textContent = Math.round(o.v); } });
		});

		/* Masked word: video shows through "FLORIDA", then the word grows past the edges */
		var mask = document.querySelector('[data-rr-mask]');
		if (mask) {
			var cover = mask.querySelector('.rr-mask__cover');
			var caption = mask.querySelector('.rr-mask__caption');
			var mtl = gsap.timeline({ scrollTrigger: { trigger: mask, start: 'top top', end: '+=180%', scrub: 1, pin: true, anticipatePin: 1 } });
			mtl.fromTo(cover, { scale: 1 }, { scale: 38, ease: 'power2.in', duration: 1 })
				.to(cover, { opacity: 0, duration: 0.15 }, 0.88)
				.to(caption, { opacity: 1, duration: 0.2 }, 0.9)
				.to(mask.querySelector('.rr-mask__stage'), { '--shade': 1, duration: 0.2 }, 0.88);
		}

		/* Specialties: pinned horizontal tour on desktop, swipe on touch */
		var tour = document.querySelector('[data-rr-tour]');
		if (tour) {
			var track = tour.querySelector('[data-rr-tour-track]');
			mm.add('(min-width: 901px) and (hover: hover)', function () {
				var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
				gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: tour, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
			});
			mm.add('(max-width: 900px), (hover: none)', function () {
				tour.classList.add('is-native');
				return function () { tour.classList.remove('is-native'); };
			});
		}

		/* Markets background drift */
		if (document.querySelector('.rr-markets__bg')) {
			gsap.fromTo('.rr-markets__bg', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.rr-markets', start: 'top bottom', end: 'bottom top', scrub: true } });
		}

		/* Cards and list rows */
		ST.batch('.rr-card, .rr-vals__list li, .rr-markets__list li, .rr-related__list li, .rr-faq__item, .rr-figures li', {
			start: 'top 92%',
			once: true,
			onEnter: function (els) { gsap.from(els, { opacity: 0, y: 36, duration: 1.1, ease: ease, stagger: 0.08 }); }
		});

		/* Footer wordmark */
		var fw = document.querySelector('.rr-footer__word');
		if (fw) { gsap.from(fw, { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: fw, start: 'top bottom', end: 'bottom bottom', scrub: true } }); }

		ST.refresh();
	});

	window.addEventListener('load', function () { ST.refresh(); });
})();
