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
  function checkout(amount, purpose, name) {
    var url = modal && modal.dataset.sbUrl, key = modal && modal.dataset.sbKey;
    if (!url || !key) return openPay(amount);
    var hi = document.documentElement.lang === 'hi';
    fetch(url + '/functions/v1/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + key },
      body: JSON.stringify({ amount: amount, purpose: purpose, name: name })
    }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) {
      loadCheckout(function (ok) {
        if (!ok) return openPay(amount);
        var rz = new window.Razorpay({
          key: o.key_id, order_id: o.order_id, amount: o.amount, currency: 'INR',
          name: 'Hariom Ashram Kadwapani | हरिओम आश्रम',
          config: { display: { language: hi ? 'hi' : 'en' } },
          description: hi ? 'दान' : 'Donation',
          prefill: name ? { name: name } : undefined,
          theme: { color: '#b45309' },
          handler: function (resp) {
            var q = '?a=' + encodeURIComponent(o.amount / 100) + '&p=' + encodeURIComponent(resp && resp.razorpay_payment_id || '') + (name ? '&n=' + encodeURIComponent(name) : '');
            location.href = (hi ? '/hi' : '') + '/thank-you/' + q;
          }
        });
        rz.open();
      });
    }).catch(function () { openPay(amount); });
  }
  window.HariomDonate = { start: function (d) { if (d && d.amount) checkout(d.amount, d.purpose); else askAmount(); } };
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
  // Header "Donate": small pop-up to enter the amount (and optional name), then Razorpay Checkout
  function askAmount() {
    var hi = document.documentElement.lang === 'hi', d = $('#amt-modal');
    if (!d) {
      d = document.createElement('div'); d.id = 'amt-modal'; d.className = 'amt-modal';
      d.innerHTML = '<div class="amt-box" role="dialog" aria-modal="true"><button type="button" class="amt-x" aria-label="Close">&times;</button>' +
        '<h3>' + (hi ? 'दान करें' : 'Make a donation') + '</h3>' +
        '<div class="amt-chips">' + [101, 501, 1100, 2100, 5100].map(function (v) { return '<button type="button" data-v="' + v + '">₹' + v.toLocaleString('en-IN') + '</button>'; }).join('') + '</div>' +
        '<label>' + (hi ? 'राशि (₹)' : 'Amount (₹)') + '<input id="am-amt" type="number" min="1" inputmode="numeric"></label>' +
        '<label>' + (hi ? 'आपका नाम (वैकल्पिक)' : 'Your name (optional)') + '<input id="am-name" type="text" maxlength="80" autocomplete="name"></label>' +
        '<p class="amt-err" role="status"></p>' +
        '<button type="button" class="btn btn-primary block amt-go">' + (hi ? 'आगे बढ़ें' : 'Proceed to pay') + '</button></div>';
      document.body.appendChild(d);
      var close = function () { d.hidden = true; };
      d.addEventListener('click', function (e) {
        if (e.target === d || e.target.closest('.amt-x')) return close();
        var c = e.target.closest('[data-v]'); if (c) { $('#am-amt').value = c.dataset.v; return; }
        if (e.target.closest('.amt-go')) {
          var a = Number($('#am-amt').value);
          if (!a || a < 1) { d.querySelector('.amt-err').textContent = hi ? 'कृपया सही राशि दर्ज करें।' : 'Please enter a valid amount.'; return; }
          close(); checkout(a, 'general', $('#am-name').value.trim());
        }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !d.hidden) close(); });
    }
    d.hidden = false; d.querySelector('.amt-err').textContent = ''; $('#am-amt').focus();
  }
  // Every "Donate" link (header, menu, footer, banners) opens the same pop-up; the link still works without JavaScript
  $$('a[href$="/donate/"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      e.preventDefault(); if (menu && menu.classList.contains('open')) setMenu(false); askAmount();
    });
  });

  // ---- Thank-you page: fills the receipt from the URL and wires the share buttons ----
  var ty = $('#ty');
  if (ty) {
    var P = new URLSearchParams(location.search), amt = Number(P.get('a')), pid = P.get('p') || '', nm = (P.get('n') || '').slice(0, 80);
    var loc = ty.dataset.loc, lead = $('#ty-lead');
    var amtTxt = amt > 0 ? amt.toLocaleString('en-IN') : '';
    lead.textContent = amt > 0 ? lead.dataset.with.replace('{amt}', amtTxt) : lead.dataset.without;
    if (nm) $('#ty-name').textContent = ', ' + nm;
    if (amt > 0 && pid) {
      var dt = new Date().toLocaleString(loc, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      $('#r-amt').textContent = '₹' + amtTxt; $('#r-date').textContent = dt; $('#r-id').textContent = pid;
      if (nm) $('#r-name').textContent = nm; else $('#r-name-row').hidden = true;
      $('#ty-receipt').hidden = false; $('#ty-share').hidden = false;
      var sh = $('#ty-share'), site = location.origin + (ty.dataset.lang === 'hi' ? '/hi' : '') + '/donate/';
      var text = sh.dataset.text.replace(/\\n/g, '\n').replace('{amt}', amtTxt).replace('{id}', pid).replace('{date}', dt) + '\n' + site;
      var msg = $('#ty-share-msg');
      sh.addEventListener('click', function (e) {
        var b = e.target.closest('[data-share]'); if (!b) return; var k = b.dataset.share;
        if (k === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
        else if (k === 'mail') location.href = 'mailto:?subject=' + encodeURIComponent(sh.dataset.subject) + '&body=' + encodeURIComponent(text);
        else if (k === 'print') window.print();
        else if (navigator.share) navigator.share({ title: sh.dataset.subject, text: text }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { msg.textContent = sh.dataset.copied; });
      });
    }
  }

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
