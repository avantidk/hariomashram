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
  // With a chosen amount: open Razorpay Checkout directly (order created by a Supabase Edge Function).
  // Without an amount, or if anything fails: fall back to the Razorpay.me pop-up above.
  function loadCheckout(cb) {
    if (window.Razorpay) return cb(true);
    var s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = function () { cb(true); }; s.onerror = function () { cb(false); }; document.head.appendChild(s);
  }
  function checkout(amount, purpose) {
    var url = modal && modal.dataset.sbUrl, key = modal && modal.dataset.sbKey;
    if (!url || !key) return openPay(amount);
    var hi = document.documentElement.lang === 'hi';
    fetch(url + '/functions/v1/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key },
      body: JSON.stringify({ amount: amount, purpose: purpose })
    }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) {
      loadCheckout(function (ok) {
        if (!ok) return openPay(amount);
        var rz = new window.Razorpay({
          key: o.key_id, order_id: o.order_id, amount: o.amount, currency: 'INR',
          name: hi ? 'हरिओम आश्रम कड़वापानी' : 'Hariom Ashram Kadwapani',
          description: hi ? 'दान' : 'Donation',
          theme: { color: '#b45309' },
          handler: function () {
            var m = $('#donate-msg');
            if (m) m.textContent = hi ? 'धन्यवाद! आपका दान प्राप्त हुआ।' : 'Thank you! Your donation was received.';
            else alert(hi ? 'धन्यवाद! आपका दान प्राप्त हुआ।' : 'Thank you! Your donation was received.');
          }
        });
        rz.open();
      });
    }).catch(function () { openPay(amount); });
  }
  window.HariomDonate = { start: function (d) { if (d && d.amount) checkout(d.amount, d.purpose); else openPay(); } };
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
      checkout(amount, b.dataset.purpose);
    });
  });
  // Every "Donate" link (header, menu, footer, banners) opens the same pop-up; the link still works without JavaScript
  $$('a[href$="/donate/"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      var inp = $('#custom-amount'), amt = inp ? Number(inp.value) : 0, cb = $('[data-donate][data-custom]');
      if (!inp) return; // no amount picker on this page: go to the Donate page to choose one
      e.preventDefault(); if (menu && menu.classList.contains('open')) setMenu(false);
      if (amt >= 1) checkout(amt, cb && cb.dataset.purpose);
      else { inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); inp.focus(); }
    });
  });

  // Contact form: opens the visitor's email app with the message addressed to the ashram
  var f = $('#contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = f.name.value.trim(), contact = f.contact.value.trim(), text = f.message.value.trim();
    if (!name || !contact || !text) { $('#form-msg').textContent = f.dataset.fill; return; }
    var body = text + '\n\n— ' + name + '\n' + contact;
    var url = modal && modal.dataset.sbUrl, key = modal && modal.dataset.sbKey;
    if (url && key) {
      fetch(url + '/rest/v1/contact_messages', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key, Prefer: 'return=minimal' }, body: JSON.stringify({ name: name, contact: contact, message: text }) })
        .then(function (r) { if (!r.ok) throw 0; $('#form-msg').textContent = f.dataset.sent; f.reset(); })
        .catch(function () { location.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent(f.dataset.subject + ': ' + name) + '&body=' + encodeURIComponent(body); $('#form-msg').textContent = f.dataset.sent; });
      return;
    }
    location.href = 'mailto:' + f.dataset.email + '?subject=' + encodeURIComponent(f.dataset.subject + ': ' + name) + '&body=' + encodeURIComponent(body);
    $('#form-msg').textContent = f.dataset.sent;
  });
})();
