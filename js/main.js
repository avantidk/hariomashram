(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  // ---- English / Hindi: each language has its own URL (/path/ and /hi/path/); remember the visitor's choice ----
  $$('[data-lang-toggle]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('lang', a.getAttribute('data-lang-toggle')); } catch (e) {} });
  });

  var btn = $('.menu-btn'), menu = $('#menu');
  function setMenu(open) { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); }
  if (btn) {
    btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) setMenu(false); });
  }
  // Header shadow once the page is scrolled
  var header = $('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Mobile submenu: collapsed by default, tap the arrow to expand
  $$('.dd-toggle').forEach(function (t) {
    t.addEventListener('click', function () {
      var open = t.parentNode.classList.toggle('open');
      t.setAttribute('aria-expanded', open);
    });
  });

  // Amount chips on campaign pages
  $$('[data-chip]').forEach(function (c) {
    c.addEventListener('click', function () {
      var input = $('#custom-amount');
      $$('[data-chip]').forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      if (c.dataset.chip === 'other') { input.value = ''; input.focus(); } else { input.value = c.dataset.chip; }
    });
  });

  // Donation hook: wire Razorpay Checkout + Supabase here later.
  // Replace window.HariomDonate.start with a function that opens Razorpay and records the payment.
  window.HariomDonate = window.HariomDonate || {
    start: function (d) { var m = $('#donate-msg'); if (m) m.textContent = m.dataset.soon + ' (₹' + d.amount + ')'; }
  };
  $$('[data-donate]').forEach(function (b) {
    b.addEventListener('click', function () {
      var amount = Number(b.dataset.amount);
      if (b.hasAttribute('data-custom')) amount = Number($('#custom-amount').value);
      if (!amount || amount < 1) { $('#donate-msg').textContent = $('#donate-msg').dataset.invalid; return; }
      window.HariomDonate.start({ amount: amount, purpose: b.dataset.purpose });
    });
  });

  // Contact form hook: wire a Supabase insert here later.
  var f = $('#contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = f.name.value.trim() && f.contact.value.trim() && f.message.value.trim();
    $('#form-msg').textContent = ok ? f.dataset.soon : f.dataset.fill;
  });
})();
