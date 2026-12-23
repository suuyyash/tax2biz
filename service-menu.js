/* Tax2Biz — Service Menu Pages Interactive Logic
 * Strict per-field validation (via t2b-validator.js), Lead Form -> Taped OTP Modal
 * (Demo 123456) -> service-application.html, FAQ accordions, AND High-Intent
 * Floating Bottom CTA Bar + Quick Callback Modal injected on every service page.
 */
(function () {
  'use strict';
  const STORAGE_KEY = 'tax2biz_lead_session';
  const body = document.body;
  const slug = body.getAttribute('data-service-slug') || 'itr-2';
  const svcName = body.getAttribute('data-service-name') || 'Tax2Biz Service';
  const basePriceAttr = body.getAttribute('data-base-price') || '';
  const V = window.T2BValidate || null;

  function saveLead(patch) {
    let cur = {};
    try { cur = JSON.parse(localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) {}
    const next = Object.assign({}, cur, patch);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
    return next;
  }

  function goToApp(tier) {
    const t = tier === 'pro' ? 'pro' : 'base';
    if (slug === 'free-consultation') {
      window.location.href = 'free-consultation.html';
      return;
    }
    if (['pvt_ltd', 'llp', 'opc', 'partnership', 'proprietorship', 'company-registration'].includes(slug)) {
      saveLead({ serviceType: slug === 'company-registration' ? 'pvt_ltd' : slug, service: svcName });
      window.location.href = 'registration-details.html';
      return;
    }
    if (slug === 'msme') {
      saveLead({ serviceType: 'msme', service: svcName });
      window.location.href = 'msme-application.html';
      return;
    }
    if (slug === 'trademark') {
      window.location.href = 'trademark-search.html';
      return;
    }
    saveLead({ serviceSlug: slug, service: svcName, selectedTier: t });
    window.location.href = `service-application.html?service=${encodeURIComponent(slug)}&tier=${t}`;
  }

  // Plan buttons save tier and go straight into the 5-step application flow
  document.querySelectorAll('[data-start-tier]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      goToApp(this.getAttribute('data-start-tier'));
    });
  });

  // FAQ accordions
  document.querySelectorAll('.sm-faq-q').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.sm-faq');
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.sm-faq.is-open').forEach(el => {
        el.classList.remove('is-open');
        const q = el.querySelector('.sm-faq-q');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Format & live-clear helpers
  function bindLiveValidation(el, type) {
    if (!el || !V) return;
    if (type === 'phone') V.autoFormatPhone(el);
    el.addEventListener('blur', function () {
      const msg = V.check(type, this.value, true);
      V.setFieldError(this, msg);
    });
    el.addEventListener('input', function () {
      if (this.getAttribute('aria-invalid') === 'true') {
        V.setFieldError(this, V.check(type, this.value, true));
      }
    });
  }

  // Lead Form -> Taped OTP Modal
  const form = document.getElementById('sm-lead-form');
  const overlay = document.getElementById('sm-otp-overlay');
  const errBox = document.getElementById('sm-form-err');
  const otpErr = document.getElementById('sm-otp-err');
  const digits = overlay ? Array.from(overlay.querySelectorAll('.sm-otp-digit')) : [];
  let pendingTier = 'base';

  if (form && overlay) {
    const fName = document.getElementById('sm-name');
    const fEmail = document.getElementById('sm-email');
    const fPhone = document.getElementById('sm-phone');
    const fState = document.getElementById('sm-state');
    const fConsent = document.getElementById('sm-consent');

    bindLiveValidation(fName, 'name');
    bindLiveValidation(fEmail, 'email');
    bindLiveValidation(fPhone, 'phone');
    if (fState && V) {
      fState.addEventListener('change', () => V.setFieldError(fState, V.check('state', fState.value, true)));
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let firstBad = null;
      const checks = [
        [fName, 'name'],
        [fEmail, 'email'],
        [fPhone, 'phone'],
        [fState, 'state']
      ];
      checks.forEach(([el, type]) => {
        if (!el) return;
        const msg = V ? V.check(type, el.value, true) : (el.value.trim() ? '' : 'Required');
        if (V) V.setFieldError(el, msg);
        if (msg && !firstBad) firstBad = el;
      });
      if (fConsent && !fConsent.checked) {
        if (errBox) { errBox.textContent = 'Please accept callback & WhatsApp filing updates to proceed.'; errBox.hidden = false; }
        return;
      }
      if (errBox) errBox.hidden = true;
      if (firstBad) { firstBad.focus(); return; }

      const name = fName.value.trim();
      const email = fEmail.value.trim();
      const phone = V ? V.extractPhone10(fPhone.value) : fPhone.value.replace(/\D/g, '').slice(-10);
      const state = fState.value.trim();
      saveLead({ name, email, phone, state, serviceSlug: slug, service: svcName, selectedTier: pendingTier });
      document.getElementById('sm-otp-phone').textContent = '+91 ' + phone;
      if (otpErr) otpErr.hidden = true;
      digits.forEach(d => { d.value = ''; });
      overlay.classList.add('is-open');
      if (digits[0]) digits[0].focus();
    });

    digits.forEach((d, idx) => {
      d.addEventListener('input', function () {
        this.value = this.value.replace(/\D/g, '').slice(0, 1);
        if (this.value && digits[idx + 1]) digits[idx + 1].focus();
      });
      d.addEventListener('keydown', function (ev) {
        if (ev.key === 'Backspace' && !this.value && digits[idx - 1]) digits[idx - 1].focus();
      });
    });

    const autoBtn = document.getElementById('sm-otp-autofill');
    if (autoBtn) {
      autoBtn.addEventListener('click', function () {
        '123456'.split('').forEach((ch, i) => { if (digits[i]) digits[i].value = ch; });
        if (otpErr) otpErr.hidden = true;
      });
    }

    const closeBtn = document.getElementById('sm-otp-close');
    if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.remove('is-open'));
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('is-open'); });

    const verifyBtn = document.getElementById('sm-otp-verify');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', function () {
        const code = digits.map(d => d.value).join('');
        if (code.length !== 6) {
          if (otpErr) { otpErr.textContent = 'Please enter the 6-digit demo OTP (123456).'; otpErr.hidden = false; }
          return;
        }
        verifyBtn.disabled = true;
        verifyBtn.textContent = 'Verified! Opening application…';
        saveLead({ otpVerified: true, otpCode: code });
        setTimeout(() => goToApp(pendingTier), 320);
      });
    }
  }

  // ── High-Intent Floating Bottom CTA + Quick Form Modal ───────────
  if (!document.getElementById('sm-floating-cta')) {
    const heroPriceEl = document.querySelector('.sm-kit-price');
    const displayPrice = basePriceAttr || (heroPriceEl ? heroPriceEl.textContent.trim() : '');
    const isConsult = (slug === 'free-consultation');
    const isReg = ['pvt_ltd', 'llp', 'opc', 'partnership', 'proprietorship', 'company-registration', 'msme', 'trademark'].includes(slug);
    const ctaLabel = isConsult ? 'Book Free Call &rarr;' : (isReg ? 'Register Now &rarr;' : 'Start Filing &rarr;');
    const priceTag = isConsult
      ? `<span class="sm-fcta-price"><del style="opacity:.65;margin-right:3px;">₹499</del> ₹0 FREE</span>`
      : (displayPrice ? `<span class="sm-fcta-price">From ${displayPrice}</span>` : '');

    body.classList.add('sm-has-fcta');
    const bar = document.createElement('div');
    bar.id = 'sm-floating-cta';
    bar.className = 'sm-floating-cta';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Quick start action');
    bar.innerHTML = `
      <div class="sm-fcta-left">
        <div class="sm-fcta-title">${isConsult ? 'Free 15 Min CA/CS Call — Talk to an Expert' : svcName + ' — Start in 60 Secs'}</div>
        <div class="sm-fcta-sub">${priceTag}<span>Dedicated CA/CS &bull; 100% Online</span></div>
      </div>
      <div class="sm-fcta-actions">
        ${isConsult ? '<a href="itr-filing.html" class="sm-fcta-sec">File ITR</a>' : '<a href="free-consultation.html" class="sm-fcta-sec">Free 15 Min Consult</a>'}
        <button type="button" class="sm-fcta-btn" id="sm-fcta-open">${ctaLabel}</button>
      </div>`;
    body.appendChild(bar);

    // Quick Floating Lead Modal
    const qOverlay = document.createElement('div');
    qOverlay.id = 'sm-quick-overlay';
    qOverlay.className = 'sm-quick-overlay';
    qOverlay.setAttribute('role', 'dialog');
    qOverlay.setAttribute('aria-modal', 'true');
    qOverlay.innerHTML = `
      <div class="sm-form-card" style="width:100%;max-width:420px;">
        <span class="sm-tape" aria-hidden="true"></span>
        <button type="button" class="sm-otp-close" id="sm-quick-close" aria-label="Close">&times;</button>
        <span class="sm-form-badge">Quick Start &bull; ${displayPrice || 'Transparent Fee'}</span>
        <h2>${svcName}</h2>
        <p class="sm-form-sub">Enter details to unlock your 5-step application immediately.</p>
        <form id="sm-quick-form" novalidate>
          <div class="sm-field"><label for="sq-name">Full Name</label><input class="sm-input" id="sq-name" type="text" placeholder="Your full name" /></div>
          <div class="sm-field"><label for="sq-email">Email Address</label><input class="sm-input" id="sq-email" type="email" placeholder="you@company.com" /></div>
          <div class="sm-field"><label for="sq-phone">Mobile Number (+91)</label><div class="sm-phone-wrap"><span class="sm-phone-prefix">+91</span><input class="sm-input" id="sq-phone" type="tel" inputmode="numeric" maxlength="10" placeholder="9876543210" /></div></div>
          <button type="submit" class="sm-submit" style="margin-top:8px;">Continue to Application &rarr;</button>
        </form>
        <p class="sm-form-note">Or <a href="free-consultation.html" style="color:#14936a;font-weight:700;">book a Free 15 Min CA/CS Call (₹499 ₹0)</a></p>
      </div>`;
    body.appendChild(qOverlay);

    const openBtn = document.getElementById('sm-fcta-open');
    const qClose = document.getElementById('sm-quick-close');
    const qForm = document.getElementById('sm-quick-form');
    const sqName = document.getElementById('sq-name');
    const sqEmail = document.getElementById('sq-email');
    const sqPhone = document.getElementById('sq-phone');
    bindLiveValidation(sqName, 'name');
    bindLiveValidation(sqEmail, 'email');
    bindLiveValidation(sqPhone, 'phone');

    openBtn.addEventListener('click', () => {
      if (isConsult) { window.location.href = 'free-consultation.html'; return; }
      qOverlay.classList.add('is-open');
      if (sqName) sqName.focus();
    });
    qClose.addEventListener('click', () => qOverlay.classList.remove('is-open'));
    qOverlay.addEventListener('click', e => { if (e.target === qOverlay) qOverlay.classList.remove('is-open'); });

    qForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let bad = null;
      [[sqName, 'name'], [sqEmail, 'email'], [sqPhone, 'phone']].forEach(([el, type]) => {
        const msg = V ? V.check(type, el.value, true) : (el.value.trim() ? '' : 'Required');
        if (V) V.setFieldError(el, msg);
        if (msg && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      saveLead({
        name: sqName.value.trim(),
        email: sqEmail.value.trim(),
        phone: V ? V.extractPhone10(sqPhone.value) : sqPhone.value.replace(/\D/g, '').slice(-10),
        serviceSlug: slug,
        service: svcName,
        selectedTier: 'base'
      });
      goToApp('base');
    });

    // Show floating CTA right after hero form leaves midpoint of viewport
    const heroForm = document.getElementById('hero-inquiry');
    function updateBar() {
      const triggerY = heroForm ? Math.max(260, heroForm.offsetHeight * 0.52) : 280;
      bar.classList.toggle('is-visible', window.scrollY > triggerY);
    }
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }
})();
