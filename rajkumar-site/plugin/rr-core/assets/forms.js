/* RR lead forms: cache-safe timestamp, inline validation and submit without a page reload. */
(function () {
	'use strict';
	var forms = document.querySelectorAll('.rr-form');
	if (!forms.length) { return; }

	forms.forEach(function (form) {
		var ts = form.querySelector('[data-rr-ts]');
		if (ts) { ts.value = String(Date.now()); }

		form.addEventListener('submit', function (e) {
			if (!window.fetch || !window.FormData) { return; }
			e.preventDefault();
			var notice = form.querySelector('.rr-form__notice');
			var button = form.querySelector('.rr-form__submit');

			var firstInvalid = null;
			form.querySelectorAll('[required]').forEach(function (el) {
				var bad = el.type === 'checkbox' ? !el.checked : !el.value.trim();
				if (!bad && el.type === 'email') { bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()); }
				el.closest('.rr-field, .rr-form__consent').classList.toggle('is-invalid', bad);
				el.setAttribute('aria-invalid', bad ? 'true' : 'false');
				if (bad && !firstInvalid) { firstInvalid = el; }
			});
			if (firstInvalid) {
				show(notice, 'Please complete the highlighted fields.', true);
				firstInvalid.focus();
				return;
			}

			button.disabled = true;
			var label = button.textContent;
			button.textContent = 'Sending…';

			fetch(form.action, {
				method: 'POST',
				body: new FormData(form),
				headers: { 'X-Requested-With': 'fetch' },
				credentials: 'same-origin'
			}).then(function (r) { return r.json(); }).then(function (res) {
				if (res && res.ok) {
					form.querySelectorAll('.rr-form__grid, .rr-form__consent, .rr-form__submit, .rr-form__privacy').forEach(function (el) { el.hidden = true; });
					show(notice, res.message, false);
					if (window.gtag) { window.gtag('event', 'generate_lead', { form_type: form.querySelector('[name="rr_type"]').value }); }
					if (window.dataLayer) { window.dataLayer.push({ event: 'rr_lead', form_type: form.querySelector('[name="rr_type"]').value }); }
				} else {
					show(notice, (res && res.message) || 'Something went wrong. Please call instead.', true);
				}
			}).catch(function () {
				show(notice, 'Something went wrong. Please call instead.', true);
			}).finally(function () {
				button.disabled = false;
				button.textContent = label;
			});
		});
	});

	function show(el, msg, isError) {
		if (!el) { return; }
		el.hidden = false;
		el.textContent = msg;
		el.classList.toggle('is-error', !!isError);
	}
})();
