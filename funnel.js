/**
 * Tax2Biz Onboarding & Checkout Funnel Engine
 * funnel.js
 * 
 * Handles:
 * 1. OTP Verification Modal (non-scrollable, non-closeable except Cancel)
 * 2. Plan Selection state & pricing logic
 * 3. Interactive Demo Payment processing
 * 4. Thank You & Assigned CA Dynamic Population
 */

(function () {
  'use strict';

  // State keys
  const STORAGE_KEY = 'tax2biz_lead_session';
  const DEMO_OTP = '123456';

  // Utility to get current lead state
  function getLeadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      name: 'Rahul Sharma',
      phone: '9876543210',
      email: 'rahul.sharma@example.com',
      state: 'Maharashtra',
      serviceType: 'pvt_ltd',
      service: 'Private Limited Company Registration',
      planId: 'plan_standard',
      planName: 'Incorporation Only',
      planPrice: 2499,
      originalPrice: 4999,
      isVerified: false
    };
  }

  function saveLeadData(data) {
    try {
      const current = getLeadData();
      const updated = { ...current, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    } catch (e) {
      return data;
    }
  }

  /* ============================================================
     1. OTP MODAL INITIALIZATION (Used on Service/Product pages)
     ============================================================ */
  window.Tax2BizFunnel = {
    openOtpModal: function (formData) {
      if (formData) {
        try {
          localStorage.removeItem(STORAGE_KEY);
          sessionStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
        saveLeadData(formData);
      }
      const modal = document.getElementById('t2b-otp-modal');
      if (!modal) return;

      const lead = getLeadData();
      const svcKey = resolveServiceKey(lead);
      const phoneDisplay = document.getElementById('t2b-otp-phone-display');
      if (phoneDisplay) {
        phoneDisplay.textContent = `+91 ${lead.phone || '98765 43210'}`;
      }

      const otpSubmitBtn = document.getElementById('t2b-otp-submit-btn');
      if (otpSubmitBtn) {
        otpSubmitBtn.disabled = false;
        otpSubmitBtn.style.background = '';
        if (svcKey === 'msme') {
          otpSubmitBtn.innerHTML = '<span>Verify &amp; Continue to Udyam Application</span><i class="ph-bold ph-arrow-right"></i>';
        }
      }

      // Lock body scroll
      document.body.classList.add('t2b-modal-open');
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');

      // Reset OTP inputs
      const inputs = modal.querySelectorAll('.t2b-otp-digit');
      inputs.forEach(input => {
        input.value = '';
        input.classList.remove('has-value');
      });
      const errorMsg = document.getElementById('t2b-otp-error');
      if (errorMsg) errorMsg.style.display = 'none';

      // Focus first input
      setTimeout(() => {
        if (inputs[0]) inputs[0].focus();
      }, 100);

      // Start Resend Timer
      startOtpTimer();
    },

    closeOtpModal: function () {
      const modal = document.getElementById('t2b-otp-modal');
      if (!modal) return;
      document.body.classList.remove('t2b-modal-open');
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');

      // Restore mini-stepper stage if returning to Basic stage on MSME page
      const certBasicActive = document.getElementById('cert-stage-basic')?.classList.contains('active');
      if (certBasicActive) {
        document.querySelectorAll('.cert-step-node').forEach(node => {
          const s = parseInt(node.getAttribute('data-global-stage'), 10);
          node.classList.remove('active', 'done');
          if (s === 1) node.classList.add('active');
        });
        document.querySelectorAll('.msme-step-chip').forEach((chip, idx) => {
          chip.classList.remove('active', 'done');
          if (idx === 0) chip.classList.add('active');
        });
      }
    },

    saveLeadData: saveLeadData,
    getLeadData: getLeadData
  };

  let otpTimerInterval = null;
  function startOtpTimer() {
    const countdownEl = document.getElementById('t2b-otp-countdown');
    const resendBtn = document.getElementById('t2b-otp-resend-btn');
    const timerText = document.getElementById('t2b-otp-timer-text');
    if (!countdownEl || !resendBtn) return;

    if (otpTimerInterval) clearInterval(otpTimerInterval);

    let timeLeft = 29;
    resendBtn.disabled = true;
    if (timerText) timerText.style.display = 'inline';

    otpTimerInterval = setInterval(() => {
      timeLeft--;
      countdownEl.textContent = `0:${timeLeft < 10 ? '0' : ''}${timeLeft}`;
      if (timeLeft <= 0) {
        clearInterval(otpTimerInterval);
        resendBtn.disabled = false;
        if (timerText) timerText.style.display = 'none';
      }
    }, 1000);
  }

  function initOtpModalInteractions() {
    const modal = document.getElementById('t2b-otp-modal');
    if (!modal) return;

    // Prevent backdrop clicks from closing the modal (strictly non-closeable by outside click)
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        e.stopPropagation();
        e.preventDefault();
        // Shake modal gently to indicate it cannot be dismissed by clicking outside
        const card = modal.querySelector('.t2b-otp-card');
        if (card) {
          card.style.transform = 'scale(1.02)';
          setTimeout(() => { card.style.transform = ''; }, 150);
        }
      }
    });

    // Prevent ESC key from closing
    document.addEventListener('keydown', function (e) {
      if (modal.classList.contains('active') && e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    // Small Cancel button: the only way to return to editing form
    const cancelBtn = document.getElementById('t2b-otp-cancel-btn');
    const editBtn = document.getElementById('t2b-otp-edit-phone');
    [cancelBtn, editBtn].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          window.Tax2BizFunnel.closeOtpModal();
          const phoneInput = document.getElementById('hero-phone') || document.getElementById('modal-phone');
          if (phoneInput) phoneInput.focus();
        });
      }
    });

    // Auto-fill demo button
    const autofillBtn = document.getElementById('t2b-autofill-otp');
    if (autofillBtn) {
      autofillBtn.addEventListener('click', function () {
        fillOtpDigits(DEMO_OTP);
      });
    }

    // Digit inputs handling (Auto-focus next, backspace, paste, and multi-digit autofill)
    const inputs = modal.querySelectorAll('.t2b-otp-digit');
    if (inputs[0]) {
      inputs[0].setAttribute('maxlength', '6');
    }
    inputs.forEach((input, index) => {
      input.addEventListener('input', function (e) {
        const val = this.value.replace(/\D/g, '');

        // Support pasting or OS SMS autofilling multiple digits into a single box
        if (val.length > 1) {
          const digits = val.slice(0, inputs.length - index).split('');
          digits.forEach((d, offset) => {
            const target = inputs[index + offset];
            if (target) {
              target.value = d;
              target.classList.add('has-value');
            }
          });
          const nextIdx = Math.min(inputs.length - 1, index + digits.length);
          if (inputs[nextIdx]) inputs[nextIdx].focus();
          checkAndTriggerOtpSubmit();
          return;
        }

        this.value = val ? val[0] : '';

        if (this.value) {
          this.classList.add('has-value');
          if (index < inputs.length - 1) {
            inputs[index + 1].focus();
          }
        } else {
          this.classList.remove('has-value');
        }

        // Auto submit if all 6 digits entered
        checkAndTriggerOtpSubmit();
      });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !this.value && index > 0) {
          inputs[index - 1].focus();
        }
      });

      input.addEventListener('paste', function (e) {
        e.preventDefault();
        const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
        if (pasteData) {
          fillOtpDigits(pasteData.slice(0, 6));
        }
      });
    });

    function fillOtpDigits(code) {
      const chars = code.split('');
      inputs.forEach((input, i) => {
        if (chars[i]) {
          input.value = chars[i];
          input.classList.add('has-value');
        } else {
          input.value = '';
          input.classList.remove('has-value');
        }
      });
      if (chars.length >= 6) {
        inputs[5].focus();
        checkAndTriggerOtpSubmit();
      } else if (inputs[chars.length]) {
        inputs[chars.length].focus();
      }
    }

    function checkAndTriggerOtpSubmit() {
      let code = '';
      inputs.forEach(inp => code += inp.value);
      if (code.length === 6) {
        handleOtpVerification(code);
      }
    }

    // Form submit button
    const otpForm = document.getElementById('t2b-otp-form');
    if (otpForm) {
      otpForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let code = '';
        inputs.forEach(inp => code += inp.value);
        if (code.length < 6) {
          const errorMsg = document.getElementById('t2b-otp-error');
          if (errorMsg) {
            errorMsg.textContent = 'Please enter all 6 digits to verify.';
            errorMsg.style.display = 'block';
          }
          return;
        }
        handleOtpVerification(code);
      });
    }

    function handleOtpVerification(code) {
      const submitBtn = document.getElementById('t2b-otp-submit-btn');
      const errorMsg = document.getElementById('t2b-otp-error');
      if (errorMsg) errorMsg.style.display = 'none';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="srv-spinner" aria-hidden="true"></span> Verifying Code...';
      }

      setTimeout(() => {
        // Accept demo OTP or any 6-digit number in test mode
        saveLeadData({ isVerified: true, verifiedOtp: code });

        if (submitBtn) {
          submitBtn.innerHTML = '<i class="ph-bold ph-check-circle"></i> Phone Verified! Redirecting...';
          submitBtn.style.background = '#059669';
        }

        setTimeout(() => {
          const updatedLead = getLeadData();
          const svcKey = resolveServiceKey(updatedLead);
          if (svcKey === 'msme') {
            window.location.href = 'msme-application.html?service=msme';
          } else {
            window.location.href = 'registration-details.html?service=' + encodeURIComponent(svcKey);
          }
        }, 500);
      }, 700);
    }
  }

  /* ============================================================
     2. PLAN SELECTION PAGE LOGIC (registration-plan-select.html)
     ============================================================ */
  const SERVICE_CONFIGS = {
    pvt_ltd: {
      key: 'pvt_ltd',
      serviceTitle: 'Private Limited Company Registration',
      planPageTitle: 'Choose Your Registration Plan | Tax2Biz India',
      planHeading: 'Select Your Incorporation Plan',
      planSubheading: '7–10 days delivery guarantee with dedicated Senior CA assigned upon booking.',
      checkoutPageTitle: 'Secure Checkout | Tax2Biz India',
      refundGuarantee: '7–10 Days Delivery or 100% Refund Guarantee',
      thankyouSub: 'Your Private Limited Company incorporation is officially underway.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> to initiate your RUN name approval.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20Pvt%20Ltd%20registration%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: Discovery Call (Next 15 Mins)</strong><small>Your CA discusses 2-3 company name options &amp; collects KYC over WhatsApp.</small>',
        '<strong>Step 3: Class-3 DSC Video KYC</strong><small>Fast 2-minute paperless mobile OTP &amp; video verification for Directors.</small>',
        '<strong>Step 4: SPICe+ &amp; MOA/AOA Filing</strong><small>Name reservation &amp; incorporation docket submission with MCA ROC.</small>',
        '<strong>Step 5: Certificate of Incorporation Delivered</strong><small>Delivery of COI, PAN, TAN &amp; zero-balance current bank account.</small>'
      ],
      invDescStd: 'Complete RUN Name Approval, SPICe+ INC-32 filing, e-MOA &amp; e-AOA drafting, 2x Class-3 DSC, 2x Director DIN, PAN &amp; TAN allocation, zero-balance current bank account.',
      invDescComp: 'Complete Pvt Ltd Incorporation + 1st-Year Statutory Compliance (ADT-1, INC-20A, AOC-4, MGT-7, ITR-6, Statutory Audit) &amp; Senior CA Advisory.',
      std: {
        id: 'plan_standard',
        name: 'Registration Only',
        price: 2499,
        origPrice: 4999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 2x Class-3 DSC</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 2x Director DIN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> RUN Name Approval</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> SPICe+ INC-32 Filing</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> e-MOA &amp; e-AOA</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> COI (CIN Number)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Company PAN &amp; TAN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank A/c</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 7–10D Guarantee</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'Private Limited Company Incorporation Fast-Track Package',
        r1: '₹1,779.66', r2: '₹338.14', sub: '₹2,117.80', igst: '₹381.20', total: '₹2,499.00',
        words: 'Indian Rupees Two Thousand Four Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'Incorporation + 1st Year Compliance',
        cardName: 'Registration + Compliance',
        offerBadge: '⭐ Recommended · Save ₹5,000',
        price: 14999,
        origPrice: 19999,
        toggleLabel: 'View Deliverables (16)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in Registration Only Plan</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> INC-20A (Commencement)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> ADT-1 (Auditor Appt.)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Statutory Audit + AOC-4</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Annual Return (MGT-7)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Company Income Tax (ITR-6)</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 1-Year ROC Filing Shield</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'Private Limited Incorporation + 1-Year ROC &amp; Statutory Compliance',
        r1: '₹10,762.71', r2: '₹1,948.31', sub: '₹12,711.02', igst: '₹2,287.98', total: '₹14,999.00',
        words: 'Indian Rupees Fourteen Thousand Nine Hundred Ninety-Nine Only'
      }
    },
    llp: {
      key: 'llp',
      serviceTitle: 'LLP Registration',
      planPageTitle: 'Choose Your LLP Registration Plan | Tax2Biz India',
      planHeading: 'Select Your LLP Plan',
      planSubheading: '7–10 days LLP delivery guarantee with dedicated Senior CA assigned upon booking.',
      checkoutPageTitle: 'Secure LLP Checkout | Tax2Biz India',
      refundGuarantee: '7–10 Days MCA FiLLiP Filing or 100% Fee Refund Guarantee',
      thankyouSub: 'Your Limited Liability Partnership (LLP) registration is officially initiated on MCA V3.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> to initiate your RUN-LLP name approval.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20LLP%20registration%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: RUN-LLP Name Call (Next 15 Mins)</strong><small>Your CA reviews proposed LLP names and files RUN-LLP on MCA.</small>',
        '<strong>Step 3: Class-3 DSC Video KYC</strong><small>Fast 2-minute paperless mobile OTP &amp; video verification for Designated Partners.</small>',
        '<strong>Step 4: FiLLiP Filing &amp; LLP Agreement (Form 3)</strong><small>Drafting LLP Agreement, subscriber sheet &amp; submitting FiLLiP docket with ROC.</small>',
        '<strong>Step 5: Certificate of Incorporation (LLPIN) Delivered</strong><small>Delivery of COI, LLP PAN, TAN &amp; zero-balance current bank account.</small>'
      ],
      invDescStd: 'RUN-LLP Name Approval &amp; FiLLiP form filing, LLP Agreement (Form 3) drafting, 2x Class-3 DSC, 2x Partner DPIN, PAN &amp; TAN allocation, zero-balance current bank account.',
      invDescComp: 'LLP Incorporation (RUN-LLP &amp; FiLLiP) + Form 3 filing, 1st-Year Form 11, Form 8 &amp; ITR-5 return with dedicated Senior CA advisory.',
      std: {
        id: 'plan_standard',
        name: 'LLP Registration Only',
        price: 1999,
        origPrice: 3999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 2x Class-3 DSC</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 2x Partner DPIN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> RUN-LLP Name Approval</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> FiLLiP Form Filing</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> LLP Agreement Draft</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> COI (LLPIN Number)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> LLP PAN &amp; TAN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank A/c</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 7–10D Guarantee</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'Limited Liability Partnership (LLP) Fast-Track Package',
        r1: '₹1,355.93', r2: '₹338.14', sub: '₹1,694.07', igst: '₹304.93', total: '₹1,999.00',
        words: 'Indian Rupees One Thousand Nine Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'LLP + 1st Year Compliance',
        cardName: 'LLP + Compliance',
        offerBadge: '⭐ Recommended · Save ₹4,000',
        price: 7999,
        origPrice: 11999,
        toggleLabel: 'View Deliverables (14)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in LLP Registration Plan</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Form 3 (LLP Agreement Filing)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Form 11 (Annual Return)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Form 8 (Accounts &amp; Solvency)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> LLP Income Tax (ITR-5)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Partner Capital Ratio Setup</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 1-Year ROC Filing Shield</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'LLP Registration + 1-Year ROC &amp; Tax Compliance (Form 3, 8, 11 &amp; ITR-5)',
        r1: '₹5,762.71', r2: '₹1,016.10', sub: '₹6,778.81', igst: '₹1,220.19', total: '₹7,999.00',
        words: 'Indian Rupees Seven Thousand Nine Hundred Ninety-Nine Only'
      }
    },
    opc: {
      key: 'opc',
      serviceTitle: 'One Person Company (OPC) Registration',
      planPageTitle: 'Choose Your OPC Registration Plan | Tax2Biz India',
      planHeading: 'Select Your OPC Incorporation Plan',
      planSubheading: '7–10 days OPC delivery guarantee with dedicated Senior CA assigned upon booking.',
      checkoutPageTitle: 'Secure OPC Checkout | Tax2Biz India',
      refundGuarantee: '7–10 Days MCA SPICe+ (OPC) Filing or 100% Fee Refund Guarantee',
      thankyouSub: 'Your One Person Company (OPC) incorporation docket is officially initiated on MCA V3.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> to initiate your OPC name approval &amp; Form INC-3 nominee setup.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20OPC%20registration%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: OPC Name &amp; Nominee Call (Next 15 Mins)</strong><small>Your CA validates 2–3 "(OPC) Private Limited" names and Nominee KYC for Form INC-3.</small>',
        '<strong>Step 3: Class-3 DSC Video KYC</strong><small>Fast 2-minute paperless mobile OTP &amp; video verification for the Sole Director.</small>',
        '<strong>Step 4: SPICe+, INC-3 &amp; e-MOA Filing</strong><small>Submitting SPICe+ INC-32, Form INC-3 Nominee Consent &amp; MOA/AOA on MCA V3.</small>',
        '<strong>Step 5: Certificate of Incorporation (OPC) Delivered</strong><small>Delivery of COI, DIN, OPC PAN, TAN &amp; zero-balance corporate bank account.</small>'
      ],
      invDescStd: 'RUN OPC Name Approval, SPICe+ INC-32 &amp; Form INC-3 Nominee filing, e-MOA &amp; e-AOA drafting, 1x Class-3 DSC, 1x Director DIN, PAN &amp; TAN allocation, current bank account.',
      invDescComp: 'Complete OPC Incorporation (SPICe+ &amp; INC-3) + 1st-Year ROC &amp; Tax Compliance (INC-20A, ADT-1, AOC-4, MGT-7A, Statutory Audit, ITR-6) &amp; Senior CA Advisory.',
      std: {
        id: 'plan_standard',
        name: 'OPC Registration Only',
        price: 2499,
        origPrice: 4999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 1x Class-3 DSC &amp; DIN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> RUN (OPC) Name Approval</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Form INC-3 (Nominee)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> SPICe+ INC-32 Filing</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> OPC e-MOA &amp; e-AOA</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> COI (OPC CIN Number)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Company PAN &amp; TAN</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank A/c</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 7–10D Guarantee</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'One Person Company (OPC) Incorporation Fast-Track Package',
        r1: '₹1,779.66', r2: '₹338.14', sub: '₹2,117.80', igst: '₹381.20', total: '₹2,499.00',
        words: 'Indian Rupees Two Thousand Four Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'OPC + 1st Year Compliance',
        cardName: 'OPC + Compliance',
        offerBadge: '⭐ Recommended · Save ₹5,000',
        price: 12999,
        origPrice: 17999,
        toggleLabel: 'View Deliverables (15)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in OPC Registration Plan</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> INC-20A (Commencement)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> ADT-1 (Auditor Appt.)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Statutory Audit + AOC-4</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Annual Return (MGT-7A)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Company Income Tax (ITR-6)</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 1-Year ROC Filing Shield</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'One Person Company (OPC) Incorporation + 1-Year ROC &amp; ITR-6 Compliance',
        r1: '₹9,491.53', r2: '₹1,524.57', sub: '₹11,016.10', igst: '₹1,982.90', total: '₹12,999.00',
        words: 'Indian Rupees Twelve Thousand Nine Hundred Ninety-Nine Only'
      }
    },
    partnership: {
      key: 'partnership',
      serviceTitle: 'Partnership Firm Registration',
      planPageTitle: 'Choose Your Partnership Firm Plan | Tax2Biz India',
      planHeading: 'Select Your Partnership Plan',
      planSubheading: '5–7 days setup guarantee under the Indian Partnership Act, 1932 with Senior CA assigned.',
      priceSub: '+ State ROF / stamp duty at actuals',
      checkoutPageTitle: 'Secure Partnership Checkout | Tax2Biz India',
      refundGuarantee: '5–7 Days Deed Drafting &amp; Filing or 100% Fee Refund Guarantee',
      thankyouSub: 'Your Partnership Firm registration &amp; deed drafting docket is officially initiated.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> to finalize partner profit-sharing &amp; capital ratios for your Partnership Deed.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20Partnership%20Firm%20registration%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: Partner Terms Call (Next 15 Mins)</strong><small>Your CA captures capital contribution, Sec 40(b) partner salary &amp; profit-sharing ratios.</small>',
        '<strong>Step 3: Legal Partnership Deed Drafting</strong><small>Advocate-drafted Partnership Deed prepared with stamp duty guidance for execution.</small>',
        '<strong>Step 4: Form 49A Firm PAN &amp; ROF Docket</strong><small>Applying for Firm PAN, TAN &amp; preparing Registrar of Firms (ROF Form 1) filing package.</small>',
        '<strong>Step 5: Deed, PAN &amp; Bank Setup Delivered</strong><small>Signed Deed, Firm PAN, Udyam MSME &amp; current bank account activation docket delivered.</small>'
      ],
      invDescStd: 'Advocate-drafted Partnership Deed, stamp paper value advisory, Firm PAN (Form 49A) &amp; TAN application, Udyam MSME registration, ROF Form 1 guidance &amp; current bank account support.',
      invDescComp: 'Partnership Deed &amp; Firm PAN Setup + GST REG-01 Registration, ROF Form 1 Filing Assistance, 1st-Year ITR-5 Filing &amp; Sec 40(b) Tax Advisory.',
      std: {
        id: 'plan_standard',
        name: 'Partnership Setup Only',
        price: 1999,
        origPrice: 3999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Custom Partnership Deed</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Stamp Duty Advisory</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Firm PAN (Form 49A)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Firm TAN Application</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Udyam MSME Certificate</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> ROF Form 1 Checklist</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank A/c Kit</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> 5–7D Guarantee</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'Partnership Firm Deed, Firm PAN &amp; Setup Package',
        r1: '₹1,355.93', r2: '₹338.14', sub: '₹1,694.07', igst: '₹304.93', total: '₹1,999.00',
        words: 'Indian Rupees One Thousand Nine Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'Partnership + GST & ITR',
        cardName: 'Partnership + GST & ITR',
        offerBadge: '⭐ Recommended · Save ₹4,000',
        price: 6999,
        origPrice: 10999,
        toggleLabel: 'View Deliverables (12)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in Partnership Setup Plan</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> ROF Form 1 Filing Support</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> GST Registration (REG-01)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 1st Year ITR-5 Filing</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Sec 40(b) Remuneration Plan</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> Sec 69 Legal Compliance</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'Partnership Firm Setup + GST Registration &amp; 1-Year ITR-5 Compliance',
        r1: '₹5,084.75', r2: '₹846.61', sub: '₹5,931.36', igst: '₹1,067.64', total: '₹6,999.00',
        words: 'Indian Rupees Six Thousand Nine Hundred Ninety-Nine Only'
      }
    },
    proprietorship: {
      key: 'proprietorship',
      serviceTitle: 'Sole Proprietorship Setup',
      planPageTitle: 'Choose Your Proprietorship Plan | Tax2Biz India',
      planHeading: 'Select Your Proprietorship Plan',
      planSubheading: '2–3 days fast-track RBI 2-proof bank KYC & tax setup with Senior CA assigned.',
      priceSub: 'Zero Govt. Fees · 100% Transparent',
      checkoutPageTitle: 'Secure Proprietorship Checkout | Tax2Biz India',
      refundGuarantee: '2–3 Days Udyam &amp; GST Filing or 100% Fee Refund Guarantee',
      thankyouSub: 'Your Sole Proprietorship business setup (RBI 2-proof bank KYC) is officially initiated.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> to collect Aadhaar OTP for instant Udyam MSME &amp; GST verification.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20Sole%20Proprietorship%20setup%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: Discovery &amp; KYC Call (Next 15 Mins)</strong><small>Your CA confirms trade name, NIC business activity code &amp; Aadhaar-PAN link status.</small>',
        '<strong>Step 3: Instant Udyam MSME Filing</strong><small>Filing Udyam Registration Certificate with NIC codes as Proof #1 for your current account.</small>',
        '<strong>Step 4: GST REG-01 / Bank Proof #2</strong><small>Filing GST Registration (REG-01) or Shop Act guidance to satisfy RBI dual-proof KYC norms.</small>',
        '<strong>Step 5: Bank KYC Kit Delivered (2–3 Days)</strong><small>Delivery of Udyam Certificate, GSTIN/Bank Letter &amp; Zero-Balance Current Account kit.</small>'
      ],
      invDescStd: 'Udyam MSME Registration Certificate with NIC codes, CA Business Verification &amp; Current Bank Account KYC Letter, Trade Name Setup &amp; CA Tax Consultation.',
      invDescComp: 'Proprietorship Starter (Udyam + Bank Kit) + GST Registration (REG-01), CA-Assisted ITR-3/ITR-4 Presumptive Tax (Sec 44AD/44ADA) Filing &amp; 1-Year Advisory.',
      std: {
        id: 'plan_standard',
        name: 'Proprietorship Starter',
        price: 999,
        origPrice: 1999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Udyam MSME Certificate</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> NIC Business Code Setup</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Trade Name Alignment</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> RBI Bank KYC Checklist</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank A/c Support</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> Zero Govt. Fees</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-clock"></i> 2–3 Days Delivery</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'Sole Proprietorship Starter Setup (Udyam MSME &amp; Bank KYC Kit)',
        r1: '₹677.12', r2: '₹169.49', sub: '₹846.61', igst: '₹152.39', total: '₹999.00',
        words: 'Indian Rupees Nine Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'Proprietorship + GST & Tax',
        cardName: 'Proprietorship + GST & Tax',
        offerBadge: '⭐ Recommended · Save ₹3,000',
        price: 4999,
        origPrice: 7999,
        toggleLabel: 'View Deliverables (10)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in Starter Plan (Udyam)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> GST Registration (REG-01)</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> RBI 2-Proof Bank KYC Ready</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Annual ITR-3 / ITR-4 Filing</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Sec 44AD / 44ADA Planning</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> Advance Tax Guidance</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'Sole Proprietorship Complete (Udyam + GST REG-01 + ITR-3/4 Tax Package)',
        r1: '₹3,559.32', r2: '₹677.12', sub: '₹4,236.44', igst: '₹762.56', total: '₹4,999.00',
        words: 'Indian Rupees Four Thousand Nine Hundred Ninety-Nine Only'
      }
    },
    msme: {
      key: 'msme',
      serviceTitle: 'Udyam MSME Registration',
      planPageTitle: 'Choose Your MSME Registration Plan | Tax2Biz India',
      planHeading: 'Select Your Udyam MSME Plan',
      planSubheading: 'Government-recognized Udyam Registration Certificate with official NIC code mapping & CA scrutiny.',
      priceSub: 'Zero Govt Portal Fees · ₹999 Professional Facilitation',
      checkoutPageTitle: 'Secure MSME Checkout | Tax2Biz India',
      refundGuarantee: 'Same-Day Application Filing or 100% Fee Refund Guarantee',
      thankyouSub: 'Your Udyam MSME Registration application is officially initiated on the National MSME Portal.',
      calloutMsg: (phone) => `<strong>Keep your phone close!</strong> CA Ananya will call on <strong id="success-urgent-phone">+91 ${phone}</strong> in the next <strong>15 minutes</strong> for Aadhaar OTP validation &amp; 5-digit NIC classification confirmation.`,
      waText: 'Hello%20CA%20Ananya,%20I%20have%20completed%20my%20MSME%20Udyam%20registration%20on%20Tax2Biz',
      steps: [
        null,
        '<strong>Step 2: CA Scrutiny &amp; Classification Call (Next 15 Mins)</strong><small>Senior CA confirms enterprise constitution, turnover range &amp; primary manufacturing/services activity.</small>',
        '<strong>Step 3: 5-Digit NIC Code Mapping</strong><small>Accurate National Industrial Classification (NIC) mapping to maximize government subsidy &amp; PSL benefits.</small>',
        '<strong>Step 4: Government Udyam Portal Submission</strong><small>Aadhaar OTP authentication &amp; error-free filing on the official Ministry of MSME portal.</small>',
        '<strong>Step 5: Official Udyam Certificate Delivered with QR Code</strong><small>Lifetime-valid Government of India Udyam Certificate with verifiable digital QR code &amp; bank kit.</small>'
      ],
      invDescStd: 'Government of India Udyam MSME Registration, 5-digit NIC Activity Code Mapping, CBDT/GSTN Data Reconciliation, CA Verification &amp; Lifetime Certificate Delivery with QR Code.',
      invDescComp: 'Udyam MSME Registration + GeM Portal Seller Registration, MSME Samadhaan Delayed Payment Recovery Setup &amp; 1-Year Priority CA Advisory.',
      std: {
        id: 'plan_standard',
        name: 'Udyam Registration Only',
        price: 999,
        origPrice: 1999,
        chips: `
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Official Udyam Certificate</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 5-Digit NIC Code Mapping</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Aadhaar OTP Verification</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Verifiable QR Code</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> Current Bank KYC Kit</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> Zero Govt Portal Fee</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-clock"></i> Same-Day Filing</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> Free Senior CA Consult</span>
        `,
        invTitle: 'Udyam MSME Registration Fast-Track Package (Ministry of MSME)',
        r1: '₹677.12', r2: '₹169.49', sub: '₹846.61', igst: '₹152.39', total: '₹999.00',
        words: 'Indian Rupees Nine Hundred Ninety-Nine Only'
      },
      comp: {
        id: 'plan_compliance',
        name: 'Udyam + GeM & MSME Samadhaan',
        cardName: 'Udyam + GeM & Samadhaan',
        priceSub: 'Zero Govt Portal Fees · Complete Suite',
        offerBadge: '⭐ Recommended · Save ₹2,500',
        price: 2499,
        origPrice: 4999,
        toggleLabel: 'View Deliverables (12)',
        chips: `
          <span class="t2b-chip highlight"><i class="ph-bold ph-check"></i> All in Udyam Registration Plan</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> GeM Portal Seller Onboarding</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> MSME Samadhaan Setup</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 45-Day Delayed Payment Shield</span>
          <span class="t2b-chip"><i class="ph-bold ph-check"></i> 50% Trademark Fee Subsidy Help</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-shield-check"></i> Priority Sector Lending Kit</span>
          <span class="t2b-chip highlight"><i class="ph-bold ph-user-check"></i> 1-Year CA On-Call Advisory</span>
        `,
        invTitle: 'Udyam MSME Complete Suite (GeM Onboarding + MSME Samadhaan Protection)',
        r1: '₹1,779.66', r2: '₹338.14', sub: '₹2,117.80', igst: '₹381.20', total: '₹2,499.00',
        words: 'Indian Rupees Two Thousand Four Hundred Ninety-Nine Only'
      }
    }
  };

  function resolveServiceKey(lead) {
    try {
      const qs = (new URLSearchParams(window.location.search).get('service') || '').toLowerCase();
      if (SERVICE_CONFIGS[qs]) return qs;
    } catch (e) {}
    if (lead && lead.serviceType && SERVICE_CONFIGS[lead.serviceType]) {
      return lead.serviceType;
    }
    const label = ((lead && lead.service) || '').toLowerCase();
    if (label.includes('one person') || label.includes('opc')) return 'opc';
    if (label.includes('partnership')) return 'partnership';
    if (label.includes('proprietorship')) return 'proprietorship';
    if (label.includes('msme') || label.includes('udyam')) return 'msme';
    if (label.includes('llp')) return 'llp';
    return 'pvt_ltd';
  }

  function initPlanSelectionPage() {
    const plansWrap = document.querySelector('.t2b-plans-selection-section');
    if (!plansWrap) return;

    const lead = getLeadData();
    const svcKey = resolveServiceKey(lead);
    if (svcKey === 'msme') {
      window.location.replace('payment-checkout.html?service=msme');
      return;
    }
    const cfg = SERVICE_CONFIGS[svcKey];

    // Populate Applicant Info Card
    const nameEl = document.getElementById('lead-name-display');
    const phoneEl = document.getElementById('lead-phone-display');
    const emailEl = document.getElementById('lead-email-display');
    const stateEl = document.getElementById('lead-state-display');

    const editDetailsLink = document.getElementById('edit-details-link');
    if (nameEl) nameEl.textContent = lead.companyName ? `${lead.companyName} · ${lead.name || 'Rahul Sharma'}` : (lead.name || 'Rahul Sharma');
    if (phoneEl) phoneEl.textContent = `+91 ${lead.phone || '98765 43210'}`;
    if (emailEl) emailEl.textContent = lead.email || 'rahul.sharma@example.com';
    if (stateEl) stateEl.textContent = lead.state || 'Maharashtra';
    if (editDetailsLink) editDetailsLink.href = 'registration-details.html?service=' + encodeURIComponent(svcKey) + '&step=company';

    const planCards = document.querySelectorAll('.t2b-plan-card');
    const pageTitleEl = document.querySelector('.t2b-page-title');
    const pageSubEl = document.querySelector('.t2b-page-subtitle');

    document.title = cfg.planPageTitle;
    if (pageTitleEl) pageTitleEl.textContent = cfg.planHeading;
    if (pageSubEl) pageSubEl.textContent = cfg.planSubheading;

    const stdPriceSub = (cfg.std && cfg.std.priceSub) || cfg.priceSub || '+ Govt MCA fees at actuals';
    const compPriceSub = (cfg.comp && cfg.comp.priceSub) || cfg.priceSub || '+ Govt MCA fees at actuals';

    const stdCard = document.querySelector('.t2b-plan-card[data-plan-id="plan_standard"]');
    if (stdCard) {
      const ps = stdCard.querySelector('.t2b-price-sub');
      if (ps) ps.textContent = stdPriceSub;
      stdCard.setAttribute('data-plan-name', cfg.std.name);
      stdCard.setAttribute('data-plan-price', String(cfg.std.price));
      stdCard.setAttribute('data-original-price', String(cfg.std.origPrice));
      const cName = stdCard.querySelector('.t2b-plan-card-name');
      const pNum = stdCard.querySelector('.t2b-price-num');
      const pWas = stdCard.querySelector('.t2b-price-was');
      const chipsWrap = stdCard.querySelector('.t2b-deliverables-chips');
      if (cName) cName.textContent = cfg.std.name;
      if (pNum) pNum.textContent = `₹${cfg.std.price.toLocaleString('en-IN')}`;
      if (pWas) pWas.textContent = `₹${cfg.std.origPrice.toLocaleString('en-IN')}`;
      if (chipsWrap) chipsWrap.innerHTML = cfg.std.chips;
    }

    const compCard = document.querySelector('.t2b-plan-card[data-plan-id="plan_compliance"]');
    if (compCard) {
      const ps = compCard.querySelector('.t2b-price-sub');
      if (ps) ps.textContent = compPriceSub;
      compCard.setAttribute('data-plan-name', cfg.comp.name);
      compCard.setAttribute('data-plan-price', String(cfg.comp.price));
      compCard.setAttribute('data-original-price', String(cfg.comp.origPrice));
      const offerBadge = compCard.querySelector('.t2b-badge-offer');
      const cName = compCard.querySelector('.t2b-plan-card-name');
      const pNum = compCard.querySelector('.t2b-price-num');
      const pWas = compCard.querySelector('.t2b-price-was');
      const toggleSpan = compCard.querySelector('.t2b-deliverables-toggle span');
      const chipsWrap = compCard.querySelector('.t2b-deliverables-chips');
      if (offerBadge) offerBadge.textContent = cfg.comp.offerBadge;
      if (cName) cName.textContent = cfg.comp.cardName || cfg.comp.name;
      if (pNum) pNum.textContent = `₹${cfg.comp.price.toLocaleString('en-IN')}`;
      if (pWas) pWas.textContent = `₹${cfg.comp.origPrice.toLocaleString('en-IN')}`;
      if (toggleSpan) toggleSpan.textContent = cfg.comp.toggleLabel;
      if (chipsWrap) chipsWrap.innerHTML = cfg.comp.chips;
    }

    // Plan Cards Selection
    const summaryPlanName = document.getElementById('t2b-summary-plan-name');
    const summaryPlanPrice = document.getElementById('t2b-summary-plan-price');
    const summaryOfferBadge = document.getElementById('t2b-summary-offer-badge');
    const proceedBtn = document.getElementById('t2b-proceed-to-pay-btn');

    const matchesSameService = !lead.serviceType || lead.serviceType === svcKey;
    const isCompSelected = matchesSameService && lead.planId === 'plan_compliance';
    const initialPlanCfg = isCompSelected ? cfg.comp : cfg.std;

    let currentPlan = {
      serviceType: svcKey,
      service: cfg.serviceTitle,
      planId: initialPlanCfg.id,
      planName: initialPlanCfg.name,
      planPrice: initialPlanCfg.price,
      originalPrice: initialPlanCfg.origPrice
    };

    function updatePlanSelection(card) {
      planCards.forEach(c => {
        c.classList.remove('selected');
        const btn = c.querySelector('.t2b-card-select-btn');
        if (btn) btn.textContent = 'Select Plan';
      });
      card.classList.add('selected');

      const planId = card.getAttribute('data-plan-id');
      const planName = card.getAttribute('data-plan-name');
      const planPrice = parseInt(card.getAttribute('data-plan-price'), 10);
      const originalPrice = parseInt(card.getAttribute('data-original-price'), 10);
      const savings = Math.max(0, originalPrice - planPrice);

      const selBtn = card.querySelector('.t2b-card-select-btn');
      if (selBtn) selBtn.textContent = 'Selected Plan ✓';

      currentPlan = { serviceType: svcKey, service: cfg.serviceTitle, planId: planId, planName: planName, planPrice: planPrice, originalPrice: originalPrice };
      saveLeadData({
        serviceType: svcKey,
        service: cfg.serviceTitle,
        planId: planId,
        planName: planName,
        planPrice: planPrice,
        originalPrice: originalPrice
      });

      if (summaryPlanName) summaryPlanName.textContent = planName;
      if (summaryPlanPrice) summaryPlanPrice.textContent = `₹${planPrice.toLocaleString('en-IN')}`;
      if (summaryOfferBadge) {
        if (planId === 'plan_compliance') {
          summaryOfferBadge.textContent = `RECOMMENDED · Save ₹${savings.toLocaleString('en-IN')}`;
          summaryOfferBadge.classList.add('gold');
        } else {
          summaryOfferBadge.textContent = `50% OFF · Save ₹${savings.toLocaleString('en-IN')}`;
          summaryOfferBadge.classList.remove('gold');
        }
      }
    }

    // Initialize default or persisted card selection immediately
    const initialCard = document.querySelector(`.t2b-plan-card[data-plan-id="${currentPlan.planId}"]`) || planCards[0];
    if (initialCard) {
      updatePlanSelection(initialCard);
    }

    // Deliverables dropdown toggle
    document.querySelectorAll('.t2b-deliverables-toggle').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const card = this.closest('.t2b-plan-card');
        const dropdown = card.querySelector('.t2b-deliverables-dropdown');
        if (!dropdown) return;

        const isOpen = dropdown.classList.contains('open');
        if (isOpen) {
          dropdown.classList.remove('open');
          this.classList.remove('active');
          this.setAttribute('aria-expanded', 'false');
          const span = this.querySelector('span');
          if (span) span.textContent = span.textContent.replace('Hide', 'View');
        } else {
          dropdown.classList.add('open');
          this.classList.add('active');
          this.setAttribute('aria-expanded', 'true');
          const span = this.querySelector('span');
          if (span) span.textContent = span.textContent.replace('View', 'Hide');
        }
      });
    });

    planCards.forEach(card => {
      card.addEventListener('click', function () {
        updatePlanSelection(this);
      });
    });

    if (proceedBtn) {
      proceedBtn.addEventListener('click', function () {
        saveLeadData(currentPlan);
        const targetKey = resolveServiceKey(getLeadData());
        window.location.href = 'payment-checkout.html?service=' + encodeURIComponent(targetKey);
      });
    }
  }

  /* ============================================================
     3. DEMO PAYMENT CHECKOUT LOGIC (payment-checkout.html)
     ============================================================ */
  function initCheckoutPaymentPage() {
    const checkoutWrap = document.querySelector('.t2b-checkout-wrap');
    if (!checkoutWrap) return;

    const lead = getLeadData();
    const svcKey = resolveServiceKey(lead);
    const cfg = SERVICE_CONFIGS[svcKey];

    // Adapt 4-step progress bar labels for MSME flow
    if (svcKey === 'msme') {
      const stepLabels = document.querySelectorAll('.t2b-stepper .t2b-step-label');
      if (stepLabels.length >= 4) {
        stepLabels[0].textContent = 'Basic & OTP Verified';
        stepLabels[1].textContent = 'Certificate Draft Approved';
        stepLabels[2].textContent = 'Payment (₹999)';
        stepLabels[3].textContent = 'Udyam Certificate & CA';
      }
    }

    // Populate summary
    const summaryPlanName = document.getElementById('checkout-plan-name');
    const summaryOrgPrice = document.getElementById('checkout-orig-price');
    const summaryDiscAmount = document.getElementById('checkout-disc-amount');
    const summaryTotalAmount = document.getElementById('checkout-total-amount');
    const payBtnAmount = document.getElementById('checkout-pay-btn-amount');
    const clientNameDisplay = document.getElementById('checkout-client-name');
    const clientPhoneDisplay = document.getElementById('checkout-client-phone');

    const matchesSameService = !lead.serviceType || lead.serviceType === svcKey;
    const isCompPlan = (svcKey !== 'msme') && matchesSameService && lead.planId === 'plan_compliance';
    const activePlanCfg = isCompPlan ? cfg.comp : cfg.std;
    const price = (matchesSameService && lead.planPrice) ? lead.planPrice : activePlanCfg.price;
    const origPrice = (matchesSameService && lead.originalPrice) ? lead.originalPrice : activePlanCfg.origPrice;
    const discount = Math.max(0, origPrice - price);
    const serviceTitle = cfg.serviceTitle;
    const resolvedPlanName = (matchesSameService && lead.planName) ? lead.planName : activePlanCfg.name;
    const lowerPlan = resolvedPlanName.toLowerCase();
    const planLabel = (lowerPlan.includes('llp') || lowerPlan.includes('private') || lowerPlan.includes('opc') || lowerPlan.includes('partnership') || lowerPlan.includes('proprietorship') || lowerPlan.includes('udyam'))
      ? resolvedPlanName
      : `${serviceTitle} — ${resolvedPlanName}`;

    if (summaryPlanName) summaryPlanName.textContent = planLabel;
    if (summaryOrgPrice) summaryOrgPrice.textContent = `₹${origPrice.toLocaleString('en-IN')}`;
    if (summaryDiscAmount) summaryDiscAmount.textContent = `-₹${discount.toLocaleString('en-IN')}`;
    if (summaryTotalAmount) summaryTotalAmount.textContent = `₹${price.toLocaleString('en-IN')}`;
    if (payBtnAmount) payBtnAmount.textContent = `₹${price.toLocaleString('en-IN')}`;
    if (clientNameDisplay) clientNameDisplay.textContent = lead.name || 'Rahul Sharma';
    if (clientPhoneDisplay) {
      clientPhoneDisplay.textContent = `+91 ${lead.phone || '98765 43210'}`;
      if (svcKey === 'msme' && lead.businessName && !document.getElementById('checkout-client-business')) {
        const bizLine = document.createElement('div');
        bizLine.id = 'checkout-client-business';
        bizLine.style.cssText = 'font-size: 0.8rem; color: #059669; font-weight: 600; margin-top: 4px;';
        const modeTxt = lead.udyamMode ? `${lead.udyamMode} • ` : '';
        const tierTxt = lead.msmeTier ? ` • ${lead.msmeTier}` : '';
        const gstTxt = lead.gstStatus ? ` • ${lead.gstStatus}` : '';
        bizLine.textContent = `${modeTxt}${lead.businessName}${lead.activity ? ' • ' + lead.activity : ''}${tierTxt}${gstTxt}`;
        clientPhoneDisplay.insertAdjacentElement('afterend', bizLine);
      } else if (lead.companyName && !document.getElementById('checkout-client-business')) {
        const compLine = document.createElement('div');
        compLine.id = 'checkout-client-business';
        compLine.style.cssText = 'font-size: 0.82rem; color: #0f7d59; font-weight: 600; margin-top: 4px;';
        const parts = [lead.companyName];
        if (lead.natureOfBusiness) parts.push(lead.natureOfBusiness);
        if (lead.initialCapital) parts.push(lead.initialCapital);
        compLine.textContent = parts.join(' • ');
        clientPhoneDisplay.insertAdjacentElement('afterend', compLine);
      }
    }

    document.title = cfg.checkoutPageTitle;
    const refundNote = document.getElementById('checkout-refund-guarantee');
    if (refundNote) {
      refundNote.innerHTML = cfg.refundGuarantee;
    }

    const deliverySpeedEl = document.getElementById('checkout-delivery-speed');
    if (deliverySpeedEl) {
      if (svcKey === 'msme') {
        deliverySpeedEl.innerHTML = '<i class="ph-bold ph-lightning"></i> Same-Day Application Filing &amp; Verification';
      } else if (svcKey === 'proprietorship') {
        deliverySpeedEl.innerHTML = '<i class="ph-bold ph-lightning"></i> 2–3 Days Fast-Track Delivery';
      } else if (svcKey === 'partnership') {
        deliverySpeedEl.innerHTML = '<i class="ph-bold ph-lightning"></i> 5–7 Days Deed Drafting &amp; Filing';
      } else {
        deliverySpeedEl.innerHTML = '<i class="ph-bold ph-lightning"></i> 7–10 Days Guaranteed Delivery';
      }
    }

    const taxableEl = document.getElementById('checkout-taxable-val');
    const igstEl = document.getElementById('checkout-igst-val');
    if (taxableEl && activePlanCfg.sub) taxableEl.textContent = activePlanCfg.sub;
    if (igstEl && activePlanCfg.igst) igstEl.textContent = activePlanCfg.igst;

    // Tabs switching
    const tabs = document.querySelectorAll('.t2b-pay-tab');
    const panels = document.querySelectorAll('.t2b-tab-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });

    // UPI App buttons
    const appBtns = document.querySelectorAll('.t2b-upi-app-btn');
    appBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        appBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
      });
    });

    // Process Demo Payment
    const payBtn = document.getElementById('checkout-pay-now-btn');
    if (payBtn) {
      payBtn.addEventListener('click', function () {
        if (this.disabled) return;
        this.disabled = true;

        const originalText = this.innerHTML;
        this.innerHTML = '<span class="srv-spinner" aria-hidden="true"></span> Processing Secure Demo Payment...';

        setTimeout(() => {
          this.innerHTML = '<span class="srv-spinner" aria-hidden="true"></span> Authorizing with Banking Gateway...';
          setTimeout(() => {
            this.innerHTML = '<i class="ph-bold ph-check-circle"></i> Payment Approved! Generating CA Docket...';
            this.style.background = '#059669';

            const orderId = `TXB-INCORP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
            saveLeadData({
              orderId: orderId,
              paymentStatus: 'PAID',
              paidAmount: price,
              paidAt: new Date().toISOString()
            });

            // Also post to backend leads endpoint if available
            fetch('/api/leads', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: lead.name,
                phone: lead.phone,
                email: lead.email,
                state: lead.state,
                service: serviceTitle,
                package: lead.planName,
                amount: price,
                paymentStatus: 'PAID',
                orderId: orderId,
                source: 'checkout_demo_flow'
              })
            }).catch(() => {});

            setTimeout(() => {
              const targetKey = resolveServiceKey(getLeadData());
              window.location.href = 'registration-success.html?service=' + encodeURIComponent(targetKey);
            }, 800);
          }, 900);
        }, 1000);
      });
    }
  }

  /* ============================================================
     4. THANK YOU & ASSIGNED CA PAGE (registration-success.html)
     ============================================================ */
  function blastConfetti() {
    const canvas = document.getElementById('t2b-confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#10B981', '#059669', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];
    const pieces = [];
    const count = 100;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 300,
        y: canvas.height * 0.35 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 22,
        vy: (Math.random() - 0.75) * 20 - 4,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 14,
        opacity: 1,
        shape: Math.random() > 0.4 ? 'rect' : 'circle'
      });
    }

    let animationFrame;
    const startTime = Date.now();

    function update() {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activePieces = 0;
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38; // gravity
        p.vx *= 0.985; // drag
        p.rotation += p.rSpeed;
        if (elapsed > 2200) {
          p.opacity -= 0.016;
        }

        if (p.opacity > 0 && p.y < canvas.height + 60) {
          activePieces++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });

      if (activePieces > 0 && elapsed < 5000) {
        animationFrame = requestAnimationFrame(update);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    }

    update();

    window.addEventListener('resize', function () {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    });
  }

  function initSuccessThankYouPage() {
    const successWrap = document.querySelector('.t2b-thankyou-wrap, .t2b-success-wrap');
    if (!successWrap) return;

    // Trigger Festive Confetti Celebration Explosion
    try {
      blastConfetti();
    } catch (e) {}

    const lead = getLeadData();
    const svcKey = resolveServiceKey(lead);
    const cfg = SERVICE_CONFIGS[svcKey];

    // Populate order & client info
    const orderIdEl = document.getElementById('success-order-id');
    const customerNameEl = document.getElementById('success-customer-name');
    const customerPhoneEl = document.getElementById('success-customer-phone');
    const urgentPhoneEl = document.getElementById('success-urgent-phone');
    const planNameEl = document.getElementById('success-plan-name');
    const amountPaidEl = document.getElementById('success-amount-paid');

    const matchesSameService = !lead.serviceType || lead.serviceType === svcKey;
    const isCompPlan = (svcKey !== 'msme') && ((matchesSameService && lead.planId === 'plan_compliance') || (matchesSameService && lead.planPrice === cfg.comp.price));
    const activePlanCfg = isCompPlan ? cfg.comp : cfg.std;

    const orderId = lead.orderId || `TXB-INCORP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const clientName = lead.name || 'Rahul Sharma';
    const clientPhone = lead.phone || '98765 43210';
    const clientEmail = lead.email || 'rahul.sharma@example.com';
    const clientState = lead.state || 'Maharashtra';
    const planName = (matchesSameService && lead.planName) ? lead.planName : activePlanCfg.name;
    const price = (matchesSameService && lead.planPrice) ? lead.planPrice : activePlanCfg.price;
    const origPrice = (matchesSameService && lead.originalPrice) ? lead.originalPrice : activePlanCfg.origPrice;
    const savings = Math.max(0, origPrice - price);

    const subEl = document.querySelector('.t2b-thankyou-subtitle');
    if (subEl) {
      const baseThankYou = (cfg.thankyouSub || '').replace(/\.$/, '');
      const tierSuffix = (svcKey === 'msme' && lead.msmeTier) ? ` (${lead.msmeTier})` : '';
      const bizNameRaw = (svcKey === 'msme' ? lead.businessName : lead.companyName) || '';
      if (svcKey !== 'msme' && bizNameRaw) {
        subEl.innerHTML = `Incorporation of <strong>${bizNameRaw}</strong> is underway.<br />Order <strong id="success-order-id">${orderId}</strong> &bull; Paid <strong id="success-amount-paid">₹${price.toLocaleString('en-IN')}</strong>`;
      } else {
        const bizSummary = bizNameRaw ? ` for <strong>${bizNameRaw}${tierSuffix}</strong>` : '';
        subEl.innerHTML = `${baseThankYou}${bizSummary}.<br />Order <strong id="success-order-id">${orderId}</strong> &bull; Amount Paid <strong id="success-amount-paid">₹${price.toLocaleString('en-IN')}</strong>`;
      }
    }
    const titleEl = document.querySelector('.t2b-thankyou-title');
    if (titleEl && clientName) {
      const firstName = String(clientName).trim().split(/\s+/)[0];
      titleEl.textContent = `You’re all set, ${firstName}!`;
    }

    // Dynamic Track Header Label
    const trackLabel = document.querySelector('.t2b-track-label');
    if (trackLabel) {
      if (svcKey === 'msme') {
        trackLabel.innerHTML = 'Next Steps &bull; Same-Day Udyam Filing &amp; Certificate Issuance';
      } else if (svcKey === 'proprietorship') {
        trackLabel.innerHTML = 'Next Steps &bull; 2–3 Days Fast-Track Setup';
      } else if (svcKey === 'partnership') {
        trackLabel.innerHTML = 'Next Steps &bull; 5–7 Days Deed Drafting &amp; Filing';
      }
    }

    // Dynamic Desk Badge
    const deskBadge = document.querySelector('.t2b-funnel-support span, .t2b-thankyou-badge span:last-child');
    if (deskBadge) {
      if (svcKey === 'msme') {
        deskBadge.textContent = 'Official Ministry of MSME Fast-Track Desk';
      } else if (svcKey === 'partnership') {
        deskBadge.textContent = 'Official Registrar of Firms (ROF) Fast-Track Desk';
      } else if (svcKey === 'proprietorship') {
        deskBadge.textContent = 'Official MSME & Bank KYC Fast-Track Desk';
      }
    }

    // Dynamic Step 1 Description
    const step1Desc = document.querySelector('.t2b-track-step:first-child .t2b-track-desc small');
    if (step1Desc) {
      if (svcKey === 'msme') {
        step1Desc.textContent = 'Payment processed. Udyam registration docket initiated on National MSME Portal.';
      } else if (svcKey === 'partnership') {
        step1Desc.textContent = 'Payment processed. Partnership deed docket initiated.';
      } else if (svcKey === 'proprietorship') {
        step1Desc.textContent = 'Payment processed. Proprietorship setup docket initiated.';
      }
    }

    const calloutP = document.querySelector('.t2b-ca-callout-bubble p');
    if (calloutP) {
      calloutP.innerHTML = cfg.calloutMsg(clientPhone);
    }
    const perkEl = document.getElementById('t2b-ca-perk-pill');
    if (perkEl) {
      perkEl.innerHTML = svcKey === 'msme'
        ? '<i class="ph-bold ph-sparkle" aria-hidden="true"></i><span><strong>1 Year Free CA Consultation</strong> included with your MSME Certificate (CA in Your Pocket).</span>'
        : '<i class="ph-bold ph-sparkle" aria-hidden="true"></i><span><strong>1 Year Free CA Consultation</strong> included with your registration.</span>';
    }
    const waBtn = document.querySelector('.t2b-contact-btn.whatsapp');
    if (waBtn) {
      waBtn.href = `https://wa.me/919820184521?text=${cfg.waText}`;
    }
    const stepDescs = document.querySelectorAll('.t2b-track-step .t2b-track-desc');
    for (let idx = 1; idx <= 4; idx++) {
      if (stepDescs[idx] && cfg.steps[idx]) {
        stepDescs[idx].innerHTML = cfg.steps[idx];
      }
    }

    const orderIdElFresh = document.getElementById('success-order-id');
    const urgentPhoneElFresh = document.getElementById('success-urgent-phone');
    const amountPaidElFresh = document.getElementById('success-amount-paid');
    if (orderIdElFresh) orderIdElFresh.textContent = orderId;
    if (customerNameEl) customerNameEl.textContent = clientName;
    if (customerPhoneEl) customerPhoneEl.textContent = `+91 ${clientPhone}`;
    if (urgentPhoneElFresh) urgentPhoneElFresh.textContent = `+91 ${clientPhone}`;
    if (planNameEl) planNameEl.textContent = planName;
    if (amountPaidElFresh) amountPaidElFresh.textContent = `₹${price.toLocaleString('en-IN')}`;

    const step1AmountEl = document.getElementById('success-step1-amount');
    if (step1AmountEl) step1AmountEl.textContent = `₹${price.toLocaleString('en-IN')}`;

    const docketPriceEl = document.getElementById('success-docket-price');
    if (docketPriceEl) {
      if (savings > 0) {
        docketPriceEl.textContent = `₹${price.toLocaleString('en-IN')} (Special Offer · Save ₹${savings.toLocaleString('en-IN')})`;
      } else {
        docketPriceEl.textContent = `₹${price.toLocaleString('en-IN')}`;
      }
    }

    // Populate Multi-Channel Dispatch Notice
    const dispatchEmail = document.getElementById('success-dispatch-email');
    const dispatchPhone = document.getElementById('success-dispatch-phone');
    const dispatchWa = document.getElementById('success-dispatch-wa');

    if (dispatchEmail) dispatchEmail.textContent = clientEmail;
    if (dispatchPhone) dispatchPhone.textContent = `+91 ${clientPhone}`;
    if (dispatchWa) dispatchWa.textContent = `+91 ${clientPhone}`;

    // Populate Printable GST Tax Invoice
    const invNumEl = document.getElementById('inv-num');
    const invDateEl = document.getElementById('inv-date');
    const invPlaceEl = document.getElementById('inv-place');
    const invClientName = document.getElementById('inv-client-name');
    const invClientPhone = document.getElementById('inv-client-phone');
    const invClientEmail = document.getElementById('inv-client-email');
    const invClientState = document.getElementById('inv-client-state');
    const invTxnId = document.getElementById('inv-txn-id');

    const invItem1Title = document.getElementById('inv-item-1-title');
    const invItem1Rate = document.getElementById('inv-item-1-rate');
    const invItem1Taxable = document.getElementById('inv-item-1-taxable');
    const invItem2Rate = document.getElementById('inv-item-2-rate');
    const invItem2Taxable = document.getElementById('inv-item-2-taxable');
    const invSubtotal = document.getElementById('inv-subtotal');
    const invIgst = document.getElementById('inv-igst');
    const invGrandTotal = document.getElementById('inv-grand-total');
    const invAmountWords = document.getElementById('inv-amount-words');

    const now = new Date();
    const formattedDate = `${now.getDate()} ${now.toLocaleString('default', { month: 'short' })} ${now.getFullYear()}`;

    const GST_STATE_CODES = {
      'Andhra Pradesh': '37', 'Assam': '18', 'Bihar': '10', 'Chandigarh': '04',
      'Chhattisgarh': '22', 'Delhi': '07', 'Goa': '30', 'Gujarat': '24',
      'Haryana': '06', 'Himachal Pradesh': '02', 'Jharkhand': '20', 'Karnataka': '29',
      'Kerala': '32', 'Madhya Pradesh': '23', 'Maharashtra': '27', 'Odisha': '21',
      'Punjab': '03', 'Rajasthan': '08', 'Tamil Nadu': '33', 'Telangana': '36',
      'Uttar Pradesh': '09', 'Uttarakhand': '05', 'West Bengal': '19'
    };
    const stateCode = GST_STATE_CODES[clientState] || '27';

    if (invNumEl) invNumEl.textContent = orderId.replace('TXB-INCORP', 'TXB-INV');
    if (invDateEl) invDateEl.textContent = formattedDate;
    if (invPlaceEl) invPlaceEl.textContent = `${clientState} (State Code: ${stateCode})`;
    if (invClientName) invClientName.textContent = clientName;
    if (invClientPhone) invClientPhone.textContent = `+91 ${clientPhone}`;
    if (invClientEmail) invClientEmail.textContent = clientEmail;
    if (invClientState) invClientState.textContent = `${clientState} (State Code: ${stateCode})`;
    if (invTxnId) invTxnId.textContent = `TXN_${Math.floor(100000000000 + Math.random() * 900000000000)}`;

    const invItem1Desc = document.querySelector('.t2b-inv-item-desc');
    if (invItem1Desc) {
      invItem1Desc.innerHTML = isCompPlan ? cfg.invDescComp : cfg.invDescStd;
    }

    if (invItem1Title) invItem1Title.innerHTML = activePlanCfg.invTitle;
    if (invItem1Rate) invItem1Rate.textContent = activePlanCfg.r1;
    if (invItem1Taxable) invItem1Taxable.textContent = activePlanCfg.r1;
    if (invItem2Rate) invItem2Rate.textContent = activePlanCfg.r2;
    if (invItem2Taxable) invItem2Taxable.textContent = activePlanCfg.r2;
    if (invSubtotal) invSubtotal.textContent = activePlanCfg.sub;
    if (invIgst) invIgst.textContent = activePlanCfg.igst;
    if (invGrandTotal) invGrandTotal.textContent = activePlanCfg.total;
    if (invAmountWords) invAmountWords.textContent = activePlanCfg.words;

    // Service-specific invoice notes & footer
    const invNotes = document.querySelectorAll('.t2b-inv-terms ol li');
    if (invNotes && invNotes.length >= 3) {
      if (svcKey === 'msme') {
        invNotes[1].textContent = 'Includes same-day application filing guarantee or 100% Tax2Biz professional fee refund.';
        invNotes[2].textContent = 'Government Portal Fee at udyamregistration.gov.in is ₹0 (Zero). Fee charged is for Tax2Biz professional facilitation & CA advisory.';
      } else if (svcKey === 'proprietorship') {
        invNotes[1].textContent = 'Includes 2–3 days fast-track delivery guarantee or 100% Tax2Biz professional fee refund.';
        invNotes[2].textContent = 'Government registration fees are ₹0. Fee charged is for Tax2Biz professional facilitation & CA advisory.';
      } else if (svcKey === 'partnership') {
        invNotes[1].textContent = 'Includes 5–7 days deed drafting & filing guarantee or 100% Tax2Biz professional fee refund.';
        invNotes[2].textContent = 'State ROF & stamp duty fees are remitted at actuals. Professional drafting fee covered under invoice.';
      } else {
        invNotes[2].textContent = 'MCA and ROC statutory government stamp fees are remitted at actuals.';
      }
    }

    const invFooterAuth = document.querySelector('.t2b-inv-footer div:last-child');
    if (invFooterAuth && svcKey === 'msme') {
      invFooterAuth.innerHTML = 'Authorized e-Filing Intermediary &bull; support@tax2biz.in';
    }

    // Modal Interaction Handlers
    const invoiceModal = document.getElementById('t2b-invoice-modal');
    const openInvoiceBtn = document.getElementById('t2b-open-invoice-btn');
    const closeInvoiceBtn = document.getElementById('t2b-close-invoice-btn');
    const printActionBtn = document.getElementById('t2b-print-invoice-action');

    function openModal() {
      if (!invoiceModal) return;
      invoiceModal.classList.add('active');
      invoiceModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('t2b-modal-open');
    }

    function closeModal() {
      if (!invoiceModal) return;
      invoiceModal.classList.remove('active');
      invoiceModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('t2b-modal-open');
    }

    if (openInvoiceBtn) {
      openInvoiceBtn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    }

    if (closeInvoiceBtn) {
      closeInvoiceBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closeModal();
      });
    }

    if (invoiceModal) {
      invoiceModal.addEventListener('click', function (e) {
        if (e.target === invoiceModal) {
          closeModal();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (invoiceModal && invoiceModal.classList.contains('active') && e.key === 'Escape') {
        closeModal();
      }
    });

    if (printActionBtn) {
      printActionBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.print();
      });
    }
  }

  // Auto-run on DOMContentLoaded based on current page
  document.addEventListener('DOMContentLoaded', function () {
    initOtpModalInteractions();
    initPlanSelectionPage();
    initCheckoutPaymentPage();
    initSuccessThankYouPage();
  });

})();
