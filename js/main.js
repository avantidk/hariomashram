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

  // ---- Donations: every Donate button opens the Razorpay.me page in a pop-up on the site ----
  var modal = $('#pay-modal'), frame = modal && modal.querySelector('iframe'), lastFocus = null;
  function openPay(amount) {
    if (!modal) return;
    var msg = amount ? modal.dataset.amt.replace('{amt}', Number(amount).toLocaleString('en-IN')) : modal.dataset.any;
    $('#pay-amt').textContent = msg;
    if (!frame.getAttribute('src')) { frame.addEventListener('load', function () { modal.classList.add('loaded'); }); frame.src = modal.dataset.src; }
    lastFocus = document.activeElement;
    modal.hidden = false; document.documentElement.classList.add('pay-open');
    modal.querySelector('[data-pay-close]').focus();
  }
  function closePay() {
    modal.hidden = true; document.documentElement.classList.remove('pay-open');
    if (lastFocus) lastFocus.focus();
  }
  window.HariomDonate = { start: function (d) { openPay(d && d.amount); } };
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-pay-close]')) closePay(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closePay(); });
  }
  // Amount buttons on the Donate page and campaign pages
  $$('[data-donate]').forEach(function (b) {
    b.addEventListener('click', function () {
      var msg = $('#donate-msg');
      var amount = Number(b.dataset.amount);
      if (b.hasAttribute('data-custom')) amount = Number($('#custom-amount').value);
      if (!amount || amount < 1) { if (msg) msg.textContent = msg.dataset.invalid; return; }
      if (msg) msg.textContent = '';
      openPay(amount);
    });
  });
  // Every "Donate" link (header, menu, footer, banners) opens the same pop-up; the link still works without JavaScript
  $$('a[href$="/donate/"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      e.preventDefault(); if (menu && menu.classList.contains('open')) setMenu(false); openPay();
    });
  });

  // Contact form: opens the visitor's email app with the message addressed to the ashram
  var f = $('#contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = f.name.value.trim(), contact = f.contact.value.trim(), text = f.message.value.trim();
    if (!name || !contact || !text) { $('#form-msg').textContent = f.dataset.fill; return; }
    var body = text + '\n\n— ' + name + '\n' + contact;
    location.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent(f.dataset.subject + ': ' + name) + '&body=' + encodeURIComponent(body);
    $('#form-msg').textContent = f.dataset.sent;
  });
})();
