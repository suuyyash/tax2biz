/* Tax2Biz — Shared Strict Field Validation Utility (window.T2BValidate)
 * Validates Name, Email, Indian Mobile, DOB (calendar + 18–100 yrs),
 * PAN, Aadhaar, PIN Code, and GSTIN with clear per-field inline errors.
 */
(function () {
  'use strict';

  function cleanStr(v) { return String(v || '').trim(); }

  const validators = {
    name: function (val) {
      const s = cleanStr(val);
      if (s.length < 2) return 'Please enter your full name (at least 2 characters).';
      if (!/^[A-Za-z][A-Za-z\s.'-]{1,79}$/.test(s)) return 'Enter a valid name using letters and spaces only.';
      return '';
    },
    email: function (val) {
      const s = cleanStr(val).toLowerCase();
      if (!s) return 'Email address is required.';
      if (!/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/.test(s)) return 'Enter a valid email address (e.g. name@domain.com).';
      if (/\.\./.test(s)) return 'Email cannot contain consecutive dots.';
      return '';
    },
    phone: function (val) {
      const digits = cleanStr(val).replace(/\D/g, '');
      const ten = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
      if (ten.length !== 10) return 'Enter a valid 10-digit Indian mobile number.';
      if (!/^[6-9]\d{9}$/.test(ten)) return 'Indian mobile numbers must start with 6, 7, 8, or 9.';
      if (/^(\d)\1{9}$/.test(ten)) return 'Please enter a real active mobile number.';
      return '';
    },
    dob: function (val) {
      const s = cleanStr(val);
      if (!s) return 'Date of birth is required.';
      let d, m, y;
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
        const parts = s.split('-').map(Number);
        y = parts[0]; m = parts[1]; d = parts[2];
      } else if (/^\d{2}[\/\-]\d{2}[\/\-]\d{4}$/.test(s)) {
        const parts = s.split(/[\/\-]/).map(Number);
        d = parts[0]; m = parts[1]; y = parts[2];
      } else {
        return 'Enter date of birth as DD/MM/YYYY (e.g. 15/08/1994).';
      }
      if (m < 1 || m > 12 || d < 1 || d > 31) return 'Enter a valid calendar date.';
      const dt = new Date(y, m - 1, d);
      if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
        return 'This calendar date does not exist. Check day & month.';
      }
      const now = new Date();
      let age = now.getFullYear() - y;
      const moDiff = now.getMonth() - (m - 1);
      if (moDiff < 0 || (moDiff === 0 && now.getDate() < d)) age--;
      if (dt > now) return 'Date of birth cannot be in the future.';
      if (age < 18) return 'Applicant must be at least 18 years old.';
      if (age > 100) return 'Please double-check the birth year (age exceeds 100).';
      return '';
    },
    pan: function (val) {
      const s = cleanStr(val).toUpperCase();
      if (!s) return 'PAN card number is required.';
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(s)) return 'Enter valid 10-character PAN (e.g. ABCPK1234F).';
      if (!'PCHABGJLFT'.includes(s[3])) return 'Invalid PAN holder type (4th letter must be P, C, H, F, etc.).';
      return '';
    },
    aadhaar: function (val) {
      const digits = cleanStr(val).replace(/\D/g, '');
      if (digits.length !== 12) return 'Enter a valid 12-digit Aadhaar number.';
      if (/^[01]/.test(digits)) return 'Aadhaar number cannot start with 0 or 1.';
      if (/^(\d)\1{11}$/.test(digits)) return 'Please enter a valid Aadhaar number.';
      return '';
    },
    pin: function (val) {
      const s = cleanStr(val).replace(/\D/g, '');
      if (!/^[1-9][0-9]{5}$/.test(s)) return 'Enter a valid 6-digit Indian PIN code.';
      return '';
    },
    gstin: function (val, required) {
      const s = cleanStr(val).toUpperCase();
      if (!s) return required ? 'GSTIN is required.' : '';
      if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(s)) return 'Enter a valid 15-character GSTIN.';
      return '';
    },
    state: function (val) {
      const s = cleanStr(val);
      if (!s || /select/i.test(s)) return 'Please select your State / UT.';
      return '';
    }
  };

  function setFieldError(inputEl, msg) {
    if (!inputEl) return;
    const wrap = inputEl.closest('.sm-field, .pn-field-wrap, .fc-field, .form-group') || inputEl.parentElement;
    if (!wrap) return;
    let errEl = wrap.querySelector('.t2b-inline-err');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 't2b-inline-err';
      errEl.setAttribute('role', 'alert');
      errEl.style.cssText = 'display:block;font-size:11.8px;font-weight:600;color:#c53030;margin-top:4px;line-height:1.35;';
      wrap.appendChild(errEl);
    }
    if (msg) {
      errEl.textContent = msg;
      errEl.hidden = false;
      inputEl.style.borderColor = '#dc2626';
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      errEl.textContent = '';
      errEl.hidden = true;
      inputEl.style.borderColor = '';
      inputEl.removeAttribute('aria-invalid');
    }
  }

  function autoFormatDob(el) {
    if (!el || el.type === 'date') return;
    el.addEventListener('input', function () {
      let d = this.value.replace(/\D/g, '').slice(0, 8);
      if (d.length > 4) d = d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4);
      else if (d.length > 2) d = d.slice(0, 2) + '/' + d.slice(2);
      this.value = d;
    });
  }

  function autoFormatPhone(el) {
    if (!el) return;
    el.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  window.T2BValidate = {
    check: function (type, val, required) {
      if (!validators[type]) return required && !cleanStr(val) ? 'This field is required.' : '';
      return validators[type](val, required);
    },
    setFieldError: setFieldError,
    autoFormatDob: autoFormatDob,
    autoFormatPhone: autoFormatPhone,
    extractPhone10: function (val) {
      const d = cleanStr(val).replace(/\D/g, '');
      return d.length === 12 && d.startsWith('91') ? d.slice(2) : d.slice(-10);
    }
  };
})();
