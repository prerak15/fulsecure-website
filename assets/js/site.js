(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('site-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- Mega menus ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.nav-item'));
  function closeAll(except) {
    items.forEach(function (it) {
      if (it === except) return;
      it.classList.remove('open');
      var b = it.querySelector(':scope > button');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  items.forEach(function (it) {
    var btn = it.querySelector(':scope > button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !it.classList.contains('open');
      closeAll(it);
      it.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.nav-item.open > button');
    closeAll();
    if (open) open.focus();
  });

  /* ---------- 360° dial: needle follows the hovered or focused need ---------- */
  var needle = document.querySelector('.dial-needle');
  if (needle) {
    var labels = document.querySelectorAll('.dial-label');
    var point = function (el) {
      labels.forEach(function (l) { l.classList.toggle('active', l === el); });
      needle.style.transform = 'rotate(' + el.getAttribute('data-angle') + 'deg)';
    };
    labels.forEach(function (l) {
      l.addEventListener('mouseenter', function () { point(l); });
      l.addEventListener('focus', function () { point(l); });
    });
  }

  /* ---------- Forms ---------- */
  var endpoint = (document.querySelector('meta[name="form-endpoint"]') || {}).content || '';
  var wa = (document.querySelector('meta[name="whatsapp"]') || {}).content || '';

  function validate(form) {
    var first = null;
    form.querySelectorAll('input, select, textarea').forEach(function (f) {
      if (f.type === 'checkbox') {
        var okBox = !f.required || f.checked;
        f.closest('.consent') && f.closest('.consent').classList.toggle('invalid', !okBox);
        if (!okBox && !first) first = f;
        return;
      }
      var v = f.value.trim();
      var ok = true;
      if (f.required && !v) ok = false;
      if (ok && v && f.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (ok && v && f.hasAttribute('data-mobile')) ok = /^[6-9]\d{9}$/.test(v.replace(/\D/g, ''));
      if (ok && v && f.hasAttribute('data-pan')) ok = /^[A-Z]{5}\d{4}[A-Z]$/i.test(v);
      if (ok && v && f.hasAttribute('data-pin')) ok = /^\d{6}$/.test(v);
      f.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !first) first = f;
    });
    return first;
  }

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.querySelectorAll('input, select, textarea').forEach(function (f) {
      ['input', 'change'].forEach(function (ev) {
        f.addEventListener(ev, function () {
          if (f.getAttribute('aria-invalid') === 'true') f.setAttribute('aria-invalid', 'false');
          if (f.type === 'checkbox' && f.closest('.consent')) f.closest('.consent').classList.remove('invalid');
        });
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = validate(form);
      var status = form.querySelector('.form-status');
      if (bad) {
        status.textContent = 'Some details need fixing before we can send this.';
        bad.focus();
        return;
      }
      var data = {};
      new FormData(form).forEach(function (v, k) { if (String(v).trim()) data[k] = String(v).trim(); });
      data['Form'] = form.getAttribute('data-form');
      data['Page'] = location.pathname;

      var panel = form.parentElement;
      var done = panel.querySelector('.form-done');
      var btn = form.querySelector('button[type="submit"]');

      function finish(msg) {
        form.hidden = true;
        if (msg) done.querySelector('[data-done-msg]').textContent = msg;
        done.hidden = false;
        done.focus();
      }

      if (endpoint) {
        btn.disabled = true;
        status.textContent = 'Sending…';
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        }).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          finish();
        }).catch(function () {
          btn.disabled = false;
          status.textContent = 'This could not be sent. Check your connection and try again, or call us on 78378 30174.';
        });
        return;
      }

      // No endpoint configured: hand the details to WhatsApp so the enquiry still reaches the team.
      var lines = Object.keys(data).filter(function (k) { return k !== 'Consent'; }).map(function (k) { return k + ': ' + data[k]; });
      var text = 'New ' + data['Form'] + ' from the FulSecure website\n\n' + lines.join('\n');
      window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      finish('WhatsApp has opened with your details filled in. Press send there to share them with our team.');
    });
  });

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
