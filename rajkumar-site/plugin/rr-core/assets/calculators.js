/* RR financial calculators. Pure functions, recalculated on every input. */
(function () {
	'use strict';

	var usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
	var pct = function (n) { return (isFinite(n) ? n.toFixed(2) : 'n/a') + '%'; };
	var money = function (n) { return isFinite(n) ? usd.format(n) : 'n/a'; };

	// Monthly payment for a fully amortizing loan.
	function payment(principal, annualRate, years) {
		var n = years * 12;
		var r = annualRate / 100 / 12;
		if (principal <= 0 || n <= 0) { return 0; }
		if (r === 0) { return principal / n; }
		return principal * r / (1 - Math.pow(1 + r, -n));
	}

	var calcs = {
		mortgage: function (v) {
			var loan = v.price * (1 - v.down / 100);
			var pi = payment(loan, v.rate, v.term);
			var tax = v.price * v.taxrate / 100 / 12;
			var ins = v.insurance / 12;
			return [
				['Principal & interest', money(pi)],
				['Property tax', money(tax)],
				['Insurance', money(ins)],
				['HOA / condo fees', money(v.hoa)],
				['Estimated monthly total', money(pi + tax + ins + v.hoa), true],
				['Loan amount', money(loan)],
				['Cash down payment', money(v.price - loan)]
			];
		},
		affordability: function (v) {
			var monthlyIncome = v.income / 12;
			// Conventional guidelines: housing up to 28% of income, all debts up to 36%.
			var budget = Math.max(0, Math.min(monthlyIncome * 0.28, monthlyIncome * 0.36 - v.debts));
			var f = payment(1, v.rate, v.term);          // payment per $1 borrowed
			var t = v.costs / 100 / 12;                  // taxes & insurance per $1 of price
			var price = (budget + f * v.down) / (f + t);
			price = Math.max(price, v.down);
			return [
				['Estimated purchase price', money(price), true],
				['Loan amount', money(Math.max(0, price - v.down))],
				['Monthly housing budget', money(budget)],
				['Guideline used', '28% housing / 36% total debt']
			];
		},
		'seller-net': function (v) {
			var commission = v.price * (v.commission || 0) / 100;
			var docStamps = Math.ceil(v.price / 100) * v.county;   // Florida deed stamps per $100
			var closing = v.price * v.closing / 100;
			var net = v.price - v.mortgage - commission - docStamps - closing;
			return [
				['Sale price', money(v.price)],
				['Mortgage payoff', '− ' + money(v.mortgage)],
				['Brokerage compensation', '− ' + money(commission)],
				['Florida documentary stamp tax', '− ' + money(docStamps)],
				['Other closing costs', '− ' + money(closing)],
				['Estimated net proceeds', money(net), true]
			];
		},
		investment: function (v) {
			var egi = v.income * (1 - v.vacancy / 100);
			var noi = egi - v.expenses;
			var loan = v.price * (1 - v.down / 100);
			var debt = payment(loan, v.rate, v.term) * 12;
			var cash = v.price - loan;
			var flow = noi - debt;
			return [
				['Net operating income (NOI)', money(noi)],
				['Cap rate', pct(noi / v.price * 100), true],
				['Annual debt service', money(debt)],
				['Annual cash flow', money(flow)],
				['Cash-on-cash return', pct(cash > 0 ? flow / cash * 100 : NaN), true],
				['Debt service coverage (DSCR)', debt > 0 ? (noi / debt).toFixed(2) + '×' : 'n/a']
			];
		}
	};

	document.querySelectorAll('[data-rr-calc]').forEach(function (box) {
		var fn = calcs[box.getAttribute('data-rr-calc')];
		var out = box.querySelector('[data-rr-out]');
		if (!fn || !out) { return; }
		function run() {
			var v = {};
			box.querySelectorAll('[data-k]').forEach(function (el) { v[el.getAttribute('data-k')] = parseFloat(el.value) || 0; });
			out.innerHTML = '';
			fn(v).forEach(function (row) {
				var dt = document.createElement('dt');
				var dd = document.createElement('dd');
				dt.textContent = row[0];
				dd.textContent = row[1];
				if (row[2]) { dt.className = dd.className = 'is-key'; }
				out.appendChild(dt);
				out.appendChild(dd);
			});
		}
		box.addEventListener('input', run);
		box.addEventListener('change', run);
		run();
	});
})();
