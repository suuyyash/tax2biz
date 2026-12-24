/**
 * Tax2Biz — Complete 28-Service Catalog & Custom 5-Step Flow Schemas
 * Grounded in phase1_website_service_pricing_catalogue.pdf & current Indian
 * Income Tax / MCA / LLP / GST / DPIIT statutory rules (FY 2025-26 / AY 2026-27).
 */
window.T2B_SERVICE_CATALOG = {
  /* ── ITR-1 (SAHAJ) ──────────────────────────────────────────────────── */
  'itr-1': {
    file: 'self-itr-filing.html',
    category: 'Tax & Audit',
    name: 'ITR-1 Filing (Sahaj)',
    shortName: 'ITR-1',
    desk: 'Authorized E-Return Intermediary Desk',
    turnaround: '24 Hours',
    govtFeeNote: 'Official Income Tax portal fee is ₹0. Self-assessment tax/interest, if due, is separate.',
    basePlan: { name: 'Guided Self-File ITR-1', price: 0, orig: 499, desc: 'Fast DIY filing for salaried individuals with single Form 16.', items: ['Auto-read Form 16 & prefill', 'Old vs New regime comparison', 'Instant AIS / 26AS check', 'Direct ITR-V e-verification'] },
    proPlan: { name: 'CA-Assisted ITR-1 (Full Service)', price: 499, orig: 999, desc: 'Dedicated CA checks deductions, maximizes refund & files for you.', items: ['Assigned personal Chartered Accountant', 'HRA, 80C, 80D & home loan review', 'Multiple Form 16 & bank interest', '1-year free basic notice help'] },
    s1Title: 'Salary & Income Profile',
    s1Sub: 'Confirm you meet simple ITR-1 (Sahaj) eligibility so your return files with zero defects.',
    s1Fields: [
      { id: 'ay', label: 'Assessment Year', type: 'select', options: ['AY 2026-27 (FY 2025-26)', 'AY 2025-26 (FY 2024-25)', 'AY 2024-25 (ITR-U Updated Return)'] },
      { id: 'incomeSrc', label: 'Income Sources', type: 'select', options: ['Salary + Bank Interest Only', 'Multiple Form 16 (Job Switch)', 'Pension + One House Property', 'Salary + Home Loan Interest Loss'] },
      { id: 'regime', label: 'Preferred Tax Regime', type: 'select', options: ['Not Sure — Compare Old vs New', 'New Tax Regime (Sec 115BAC)', 'Old Tax Regime (With Deductions)'] },
      { id: 'totalIncome', label: 'Total Annual Income Band', type: 'select', options: ['Up to ₹7 Lakh', '₹7 Lakh – ₹12 Lakh', '₹12 Lakh – ₹25 Lakh', '₹25 Lakh – ₹50 Lakh (ITR-1 Cap)'] }
    ],
    s2Title: 'Taxpayer Identity & Verification',
    s2Sub: 'Encrypted details strictly used to match PAN, AIS/26AS and file ITR-1.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'dob', label: 'Date of Birth (as per PAN)', type: 'dob', placeholder: 'DD/MM/YYYY', required: true },
      { id: 'capGains', label: 'Any Stock / MF Capital Gains?', type: 'select', options: ['No (Eligible for ITR-1)', 'Yes — Switch Me to ITR-2 Check'] },
      { id: 'aadhaarLinked', label: 'Aadhaar Linked With PAN?', type: 'select', options: ['Yes — Mobile OTP Active', 'Not Sure — Please Check'] }
    ]
  },
  /* ── BATCH 1: TAX & AUDIT (9 SERVICES) ─────────────────────────────── */
  'itr-2': {
    file: 'itr-2-filing.html',
    category: 'Tax & Audit',
    name: 'ITR-2 Filing',
    shortName: 'ITR-2',
    desk: 'Authorized E-Return Intermediary Desk',
    turnaround: '24–48 Hours',
    govtFeeNote: 'Official Income Tax portal fee is ₹0. Self-paid tax/interest, if due, is separate.',
    basePlan: { name: 'Self-File ITR-2 (Guided)', price: 799, orig: 1499, desc: 'For listed shares, mutual funds & multiple house properties.', items: ['Capital gains schedule review', 'AIS / 26AS & Form 16 check', 'Old vs New regime comparison', 'Instant ITR-V filing receipt'] },
    proPlan: { name: 'CA-Assisted ITR-2 (Full Service)', price: 1999, orig: 3499, desc: 'Dedicated CA handles capital gains, foreign assets & RSUs.', items: ['Assigned personal Chartered Accountant', 'Stocks, MFs, property & dividend reporting', 'Schedule FA / DTAA review (if applicable)', '1-year free basic notice assistance'] },
    s1Title: 'Income & Filing Profile',
    s1Sub: 'Tell us your income sources so your CA assigns the right ITR-2 schedules.',
    s1Fields: [
      { id: 'ay', label: 'Assessment Year', type: 'select', options: ['AY 2026-27 (FY 2025-26)', 'AY 2025-26 (FY 2024-25)', 'AY 2024-25 (Updated Return ITR-U)'] },
      { id: 'gains', label: 'Primary Income Sources', type: 'select', options: ['Salary + Equity / Mutual Fund Gains', 'Multiple House Properties / Rental Income', 'Property Sale Capital Gains (Sec 54)', 'NRI / Foreign Assets / RSUs / ESOPs'] },
      { id: 'brokers', label: 'Number of Brokers / Statements', type: 'select', options: ['1 Broker / Demat Account', '2–3 Brokers / Statements', '4+ Brokers / Foreign Holdings'] },
      { id: 'regime', label: 'Preferred Tax Regime', type: 'select', options: ['Not Sure — Compare Old vs New', 'New Tax Regime (Sec 115BAC)', 'Old Tax Regime (Deductions)'] }
    ],
    s2Title: 'Taxpayer Identity & Preferences',
    s2Sub: 'Encrypted details used strictly to match AIS/26AS and pre-check your return.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'dob', label: 'Date of Birth (as per PAN)', type: 'dob', placeholder: 'DD/MM/YYYY', required: true },
      { id: 'residential', label: 'Residential Status', type: 'select', options: ['Resident & Ordinarily Resident (ROR)', 'Resident but Not Ordinarily Resident (RNOR)', 'Non-Resident Indian (NRI)'] },
      { id: 'foreignAssets', label: 'Any Foreign Assets / Bank Accounts?', type: 'select', options: ['No', 'Yes — US Stocks / RSUs / ESOPs', 'Yes — Foreign Bank / Property'] }
    ]
  },
  'itr-3': {
    file: 'itr-3-filing.html',
    category: 'Tax & Audit',
    name: 'ITR-3 Filing',
    shortName: 'ITR-3',
    desk: 'Authorized E-Return Intermediary Desk',
    turnaround: '2–3 Working Days',
    govtFeeNote: 'Non-audit cases. If Section 44AB audit applies, upgrade to Tax Audit + ITR-3.',
    basePlan: { name: 'Business / F&O Return (Non-Audit)', price: 1499, orig: 2999, desc: 'Self-assisted filing for clean books or single broker F&O.', items: ['F&O / Intraday turnover calculation', 'Loss carry-forward (up to 8 years)', 'AIS / 26AS reconciliation', 'Balance sheet & P&L entry'] },
    proPlan: { name: 'CA-Assisted ITR-3 (Full Service)', price: 3499, orig: 5999, desc: 'Senior CA handles F&O, crypto, business books & deductions.', items: ['Assigned personal Chartered Accountant', 'Multi-broker P&L & crypto VDA schedule', 'Expense optimization & depreciation', '1-year basic notice response help'] },
    s1Title: 'Business & Trading Activity',
    s1Sub: 'Confirm turnover and trading volume so we assign a specialist trader/business CA.',
    s1Fields: [
      { id: 'ay', label: 'Assessment Year', type: 'select', options: ['AY 2026-27 (FY 2025-26)', 'AY 2025-26 (FY 2024-25)', 'AY 2024-25 (ITR-U)'] },
      { id: 'activity', label: 'Primary Business / Trading Income', type: 'select', options: ['F&O / Intraday Equity Trading', 'Proprietorship Business (With Books)', 'Freelance / Professional (>₹75L or Books)', 'Crypto / Virtual Digital Assets (VDA)'] },
      { id: 'turnover', label: 'Annual Turnover / Gross Receipts', type: 'select', options: ['Under ₹50 Lakh', '₹50 Lakh – ₹1 Crore', '₹1 Crore – ₹3 Crore (Digital)', '₹3 Crore – ₹10 Crore (Audit Check)'] },
      { id: 'booksReady', label: 'Accounting Records Ready?', type: 'select', options: ['Yes — Broker P&L / Tally Ready', 'Partially — Bank Statements Available', 'Need Bookkeeping Assistance Too'] }
    ],
    s2Title: 'Taxpayer KYC & Filing Details',
    s2Sub: 'Used only for official Income Tax e-Filing & loss carry-forward verification.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'bizName', label: 'Business / Trade Name (if any)', type: 'text', placeholder: 'e.g. Individual Trader / Studio' },
      { id: 'losses', label: 'Prior-Year Carry Forward Losses?', type: 'select', options: ['No', 'Yes — F&O / Business Loss', 'Yes — Short/Long Term Capital Loss'] },
      { id: 'auditFlag', label: 'Section 44AB Tax Audit Required?', type: 'select', options: ['No (Non-Audit Case)', 'Not Sure — Please Check Eligibility', 'Yes — Need Tax Audit Quote'] }
    ]
  },
  'itr-4': {
    file: 'itr-4-filing.html',
    category: 'Tax & Audit',
    name: 'ITR-4 Filing (Sugam)',
    shortName: 'ITR-4',
    desk: 'Authorized E-Return Intermediary Desk',
    turnaround: '24–48 Hours',
    govtFeeNote: 'Eligible only when total income ≤ ₹50 Lakh under Sec 44AD / 44ADA / 44AE.',
    basePlan: { name: 'Guided Self-File ITR-4', price: 599, orig: 1199, desc: 'Quick presumptive tax filing for small shops & freelancers.', items: ['Sec 44AD / 44ADA eligibility check', 'Digital (6%) vs Cash (8%) split', 'Old vs New regime comparison', 'Instant ITR-V acknowledgement'] },
    proPlan: { name: 'CA-Assisted ITR-4 (Full Service)', price: 1499, orig: 2499, desc: 'Chartered Accountant reviews receipts, deductions & files for you.', items: ['Assigned personal CA', 'Sec 44AD (₹3 Cr) / 44ADA (₹75L) check', 'AIS / 26AS & GST turnover match', '1-year basic notice help'] },
    s1Title: 'Presumptive Income Profile',
    s1Sub: 'Share your presumptive category and receipts to confirm ITR-4 eligibility.',
    s1Fields: [
      { id: 'section', label: 'Presumptive Tax Section', type: 'select', options: ['Section 44AD — Small Business (≤₹3 Cr)', 'Section 44ADA — Professional (≤₹75L)', 'Section 44AE — Goods Transport (≤10 Vehicles)'] },
      { id: 'entity', label: 'Taxpayer Type', type: 'select', options: ['Resident Individual / Freelancer', 'Hindu Undivided Family (HUF)', 'Partnership Firm (Non-LLP)'] },
      { id: 'receipts', label: 'Annual Gross Receipts / Turnover', type: 'select', options: ['Under ₹20 Lakh', '₹20 Lakh – ₹50 Lakh', '₹50 Lakh – ₹75 Lakh', '₹75 Lakh – ₹3 Crore'] },
      { id: 'cashPct', label: 'Cash Receipts Percentage', type: 'select', options: ['≤ 5% (Mostly Digital / Bank)', 'More than 5% Cash'] }
    ],
    s2Title: 'Taxpayer KYC & Eligibility Check',
    s2Sub: 'Confirm you meet all Sugam ITR-4 eligibility conditions.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'bizName', label: 'Business / Practice Name', type: 'text', placeholder: 'e.g. Desai Design Studio', required: true },
      { id: 'directorCheck', label: 'Director in a Company / Unlisted Shares?', type: 'select', options: ['No (Eligible for ITR-4)', 'Yes (Requires ITR-3 Instead)'] },
      { id: 'gstin', label: 'GSTIN (if registered)', type: 'gstin', placeholder: 'Optional 15-digit GSTIN' }
    ]
  },
  'itr-5-6': {
    file: 'itr-5-6-filing.html',
    category: 'Tax & Audit',
    name: 'ITR-5 / ITR-6 Filing',
    shortName: 'ITR-5/6',
    desk: 'Corporate Tax Filing Desk',
    turnaround: '3–5 Working Days',
    govtFeeNote: 'Assumes ready financials. Statutory audit & bookkeeping quoted separately if needed.',
    basePlan: { name: 'ITR-5 (LLP / Partnership Firm)', price: 3999, orig: 6999, desc: 'Complete income tax filing for non-audit LLPs & Firms.', items: ['Partner remuneration Sec 40(b) check', 'AMT / MAT credit verification', 'Balance Sheet & P&L schedule entry', 'E-filing with DSC & ITR-V'] },
    proPlan: { name: 'ITR-6 (Private Ltd / OPC Company)', price: 5999, orig: 9999, desc: 'Complete corporate tax filing on audited financials.', items: ['Sec 115BAA (22%) vs Normal tax check', 'MAT computation & deferred tax review', 'Depreciation as per IT Act', 'E-filing with Director DSC & ITR-V'] },
    s1Title: 'Entity & Financial Overview',
    s1Sub: 'Tell us your entity type and financial readiness for ITR-5 or ITR-6.',
    s1Fields: [
      { id: 'formType', label: 'Applicable ITR Form', type: 'select', options: ['ITR-6 — Private Limited Company / OPC', 'ITR-5 — Limited Liability Partnership (LLP)', 'ITR-5 — Partnership Firm / AOP / BOI'] },
      { id: 'ay', label: 'Assessment Year', type: 'select', options: ['AY 2026-27 (FY 2025-26)', 'AY 2025-26 (FY 2024-25)', 'Belated / Revised Return'] },
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['Nil / Zero Activity', 'Under ₹40 Lakh', '₹40 Lakh – ₹1 Crore', '₹1 Crore – ₹10 Crore'] },
      { id: 'auditStatus', label: 'Financial Statements Status', type: 'select', options: ['Audited / Finalized Balance Sheet Ready', 'Books Ready — Needs Tax Computation', 'Need Finalisation & Audit Too'] }
    ],
    s2Title: 'Entity KYC & Authorised Signatory',
    s2Sub: 'Used strictly for corporate e-Filing portal matching and DSC verification.',
    s2Fields: [
      { id: 'pan', label: 'Entity PAN Card Number', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'entityName', label: 'Registered Entity Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'CIN / LLPIN (if applicable)', type: 'text', placeholder: 'e.g. U62011KA2024PTC...' },
      { id: 'dscReady', label: 'Authorised Signatory DSC Available?', type: 'select', options: ['Yes — Valid Class-3 DSC Ready', 'No — Need New / Renewal DSC'] }
    ]
  },
  'tax-audit': {
    file: 'tax-audit.html',
    category: 'Tax & Audit',
    name: 'Tax Audit (Section 44AB)',
    shortName: 'Tax Audit',
    desk: 'Chartered Accountant Audit Desk',
    turnaround: '7–14 Working Days',
    govtFeeNote: 'Starter indication. Final audit fee is scoped after turnover, clause & ledger review.',
    basePlan: { name: 'Tax Audit Retainer / Scoping', price: 19999, orig: 29999, desc: 'Form 3CA/3CB & 3CD audit for straightforward lower-volume books.', items: ['Independent CA engagement & review', '44-clause Form 3CD verification', 'TDS, GST & loan compliance checks', 'Portal upload with UDIN'] },
    proPlan: { name: 'Tax Audit + ITR Filing Bundle', price: 24999, orig: 36999, desc: 'End-to-end Tax Audit plus ITR-3 / ITR-5 / ITR-6 filing.', items: ['Everything in Tax Audit plan', 'Complete Income Tax Return filing', '43B(h) MSME creditor ageing check', 'Management observation note'] },
    s1Title: 'Tax Audit Scope & Turnover',
    s1Sub: 'Provide basic figures so an independent CA partner can confirm your exact quote.',
    s1Fields: [
      { id: 'entityType', label: 'Entity / Taxpayer Type', type: 'select', options: ['Proprietorship / Individual / F&O Trader', 'Partnership Firm', 'LLP', 'Private Limited Company / OPC'] },
      { id: 'turnover', label: 'Annual Turnover / Gross Receipts', type: 'select', options: ['₹1 Cr – ₹3 Cr', '₹3 Cr – ₹10 Cr', '₹10 Cr – ₹25 Cr', 'Above ₹25 Cr'] },
      { id: 'trigger', label: 'Reason for Tax Audit', type: 'select', options: ['Turnover > ₹1 Cr (Cash > 5%) or > ₹10 Cr', 'Professional Receipts > ₹50L / ₹75L', 'Opted Out of 44AD / 44ADA (<6%/8%/50%)', 'F&O Trading Loss / Compliance Check'] },
      { id: 'software', label: 'Accounting Software Used', type: 'select', options: ['Tally Prime', 'Zoho Books', 'QuickBooks / Busy / Marg', 'Excel / Bank Statements Only'] }
    ],
    s2Title: 'Entity & Signatory Details',
    s2Sub: 'Used exclusively to initiate CA independence checks and audit engagement letter.',
    s2Fields: [
      { id: 'pan', label: 'Entity / Taxpayer PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'entityName', label: 'Business / Entity Name', type: 'text', placeholder: 'e.g. Acme Trading Corp', required: true },
      { id: 'gstin', label: 'Primary GSTIN (if applicable)', type: 'gstin', placeholder: '15-digit GSTIN' },
      { id: 'locations', label: 'Number of Branches / GSTINs', type: 'select', options: ['Single State / 1 Branch', '2–3 Branches', '4+ Branches / Multi-State'] }
    ]
  },
  'pvt-ltd-statutory-audit': {
    file: 'pvt-ltd-statutory-audit.html',
    category: 'Tax & Audit',
    name: 'Pvt Ltd Statutory Audit',
    shortName: 'Pvt Ltd Audit',
    desk: 'Independent CA Audit Desk',
    turnaround: '10–15 Working Days',
    govtFeeNote: 'Audit conducted by an independent practising CA under Sec 139–143, Companies Act 2013.',
    basePlan: { name: 'Startup / Nil Statutory Audit', price: 24999, orig: 34999, desc: 'Mandatory annual statutory audit for small/startup Pvt Ltd.', items: ['Financial statements (Schedule III)', 'Independent Auditor’s Report & UDIN', 'CARO applicability review', 'Board report & AGM checklist'] },
    proPlan: { name: 'Statutory Audit + AOC-4 & MGT-7', price: 32999, orig: 44999, desc: 'Complete audit plus annual ROC filings for the financial year.', items: ['Everything in Statutory Audit', 'ROC Form AOC-4 & MGT-7/7A filing', 'ADT-1 coordination (if needed)', 'Director compliance calendar'] },
    s1Title: 'Company Financial Scope',
    s1Sub: 'Share company scale so we match an eligible independent statutory auditor.',
    s1Fields: [
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['Nil / Zero Activity', 'Under ₹1 Crore', '₹1 Crore – ₹5 Crore', 'Above ₹5 Crore'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25', 'Prior Year Backlog'] },
      { id: 'txns', label: 'Monthly Accounting Entries', type: 'select', options: ['Under 50 Entries / Month', '50–200 Entries / Month', '200–500 Entries / Month', '500+ Entries / Month'] },
      { id: 'prevAuditor', label: 'Current Auditor Status', type: 'select', options: ['First Audit (Newly Incorporated)', 'Existing Auditor — Need Change (ADT-1)', 'Looking for Fresh Engagement'] }
    ],
    s2Title: 'Company Identification Details',
    s2Sub: 'Required to verify MCA records and perform independence screening.',
    s2Fields: [
      { id: 'entityName', label: 'Company Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'Corporate Identity Number (CIN)', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'pan', label: 'Company PAN', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'software', label: 'Books Maintained In', type: 'select', options: ['Tally Prime', 'Zoho Books', 'Other Cloud Accounting', 'Not Finalised Yet'] }
    ]
  },
  'llp-statutory-audit': {
    file: 'llp-statutory-audit.html',
    category: 'Tax & Audit',
    name: 'LLP Statutory Audit',
    shortName: 'LLP Audit',
    desk: 'Independent CA Audit Desk',
    turnaround: '7–12 Working Days',
    govtFeeNote: 'Mandatory under Rule 24(8) if Turnover > ₹40 Lakh OR Contribution > ₹25 Lakh.',
    basePlan: { name: 'LLP Statutory Audit (Base)', price: 19999, orig: 27999, desc: 'Independent CA audit for eligible LLPs crossing statutory limits.', items: ['Financial statements & notes preparation', 'Independent Auditor’s Report & UDIN', 'Partner capital & drawings review', 'Form 8 certification data'] },
    proPlan: { name: 'LLP Audit + Form 8, 11 & ITR-5', price: 26999, orig: 36999, desc: 'Complete audit plus annual MCA filings and LLP income tax return.', items: ['Everything in LLP Statutory Audit', 'MCA Form 8 & Form 11 filing', 'Income tax return ITR-5 filing', 'Sec 40(b) remuneration optimization'] },
    s1Title: 'LLP Audit Threshold Check',
    s1Sub: 'Confirm turnover and partner contribution to scope your LLP audit cleanly.',
    s1Fields: [
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['Under ₹40 Lakh (Contribution > ₹25L)', '₹40 Lakh – ₹1 Crore', '₹1 Crore – ₹5 Crore', 'Above ₹5 Crore'] },
      { id: 'contrib', label: 'Total Partner Contribution', type: 'select', options: ['Up to ₹25 Lakh', '₹25 Lakh – ₹1 Crore', 'Above ₹1 Crore'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25', 'Prior Year Backlog'] },
      { id: 'txns', label: 'Transaction Volume', type: 'select', options: ['Low (<50/month)', 'Moderate (50–200/month)', 'High (200+/month)'] }
    ],
    s2Title: 'LLP Identification Details',
    s2Sub: 'Used only for independence screening and LLP audit readiness check.',
    s2Fields: [
      { id: 'entityName', label: 'Registered LLP Name', type: 'text', placeholder: 'e.g. Nexora Advisory LLP', required: true },
      { id: 'llpin', label: 'LLPIN', type: 'text', placeholder: 'e.g. ABC-1234', required: true },
      { id: 'pan', label: 'LLP PAN', type: 'pan', placeholder: 'AABFN1234F', required: true },
      { id: 'software', label: 'Accounting Software', type: 'select', options: ['Tally Prime', 'Zoho Books', 'Excel / Bank Statements', 'Other'] }
    ]
  },
  'tax-audit-pvt-ltd-bundle': {
    file: 'tax-audit-pvt-ltd-bundle.html',
    category: 'Tax & Audit',
    name: 'Tax Audit + Pvt Ltd Statutory Audit + ITR-6',
    shortName: 'Pvt Ltd Audit Bundle',
    desk: 'Corporate Audit & Tax Desk',
    turnaround: '12–18 Working Days',
    govtFeeNote: 'Combined professional fee indication; govt/ROC challans extra at actuals.',
    basePlan: { name: 'Pvt Ltd Triple Bundle (Standard)', price: 39999, orig: 54999, desc: 'Tax Audit (3CA/3CD) + Statutory Audit + ITR-6 under one CA team.', items: ['Schedule III Statutory Audit & UDIN', 'Section 44AB Tax Audit (3CA/3CD)', 'Company Income Tax Return (ITR-6)', 'Single unified document workflow'] },
    proPlan: { name: 'Complete Bundle + ROC (AOC-4 & MGT-7)', price: 49999, orig: 68999, desc: 'Everything in Triple Bundle plus annual MCA ROC filings.', items: ['Statutory Audit + Tax Audit + ITR-6', 'AOC-4 & MGT-7/7A annual ROC filings', 'DIR-3 KYC for up to 2 directors', 'Priority Partner CA review'] },
    s1Title: 'Combined Company Audit Scope',
    s1Sub: 'Single coordinated intake covering Statutory Audit, Tax Audit & ITR-6.',
    s1Fields: [
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['₹1 Cr – ₹5 Cr', '₹5 Cr – ₹10 Cr', '₹10 Cr – ₹25 Cr', 'Above ₹25 Cr'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25'] },
      { id: 'branches', label: 'Branches / GSTINs', type: 'select', options: ['1 Location / 1 GSTIN', '2–3 Locations', '4+ Locations / Multi-State'] },
      { id: 'books', label: 'Current Books Status', type: 'select', options: ['Trial Balance Finalized', 'Needs Finalisation & Reconciliation', 'Need Full Cleanup'] }
    ],
    s2Title: 'Company Identification',
    s2Sub: 'Used for CA independence checks and consolidated audit scheduling.',
    s2Fields: [
      { id: 'entityName', label: 'Company Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'CIN', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'pan', label: 'Company PAN', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'rocAdd', label: 'Include AOC-4 & MGT-7 ROC Filing?', type: 'select', options: ['Yes — Bundle ROC Filings', 'No — Audits & ITR-6 Only'] }
    ]
  },
  'tax-audit-llp-bundle': {
    file: 'tax-audit-llp-bundle.html',
    category: 'Tax & Audit',
    name: 'Tax Audit + LLP Statutory Audit + ITR-5',
    shortName: 'LLP Audit Bundle',
    desk: 'LLP Audit & Tax Desk',
    turnaround: '10–15 Working Days',
    govtFeeNote: 'Combined professional fee indication; MCA/govt challans extra at actuals.',
    basePlan: { name: 'LLP Triple Bundle (Standard)', price: 32999, orig: 44999, desc: 'LLP Statutory Audit + Sec 44AB Tax Audit + ITR-5 in one engagement.', items: ['Rule 24(8) LLP Statutory Audit', 'Sec 44AB Tax Audit (3CB/3CD)', 'ITR-5 Income Tax Return', 'Dedicated Partner CA coordination'] },
    proPlan: { name: 'Complete Bundle + Form 8 & 11', price: 38999, orig: 52999, desc: 'All audits & ITR-5 plus annual MCA Form 8 & Form 11 filings.', items: ['Statutory Audit + Tax Audit + ITR-5', 'MCA Form 8 & Form 11 filing', 'Partner KYC (up to 2 DPs)', 'Sec 40(b) remuneration planning'] },
    s1Title: 'Combined LLP Audit Scope',
    s1Sub: 'Single coordinated intake covering LLP Audit, Tax Audit & ITR-5.',
    s1Fields: [
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['₹1 Cr – ₹5 Cr', '₹5 Cr – ₹10 Cr', 'Above ₹10 Cr'] },
      { id: 'contrib', label: 'Partner Contribution', type: 'select', options: ['Up to ₹25 Lakh', '₹25 Lakh – ₹1 Crore', 'Above ₹1 Crore'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25'] },
      { id: 'books', label: 'Books Status', type: 'select', options: ['Ready in Tally / Zoho Books', 'Needs Finalisation & Reconciliation'] }
    ],
    s2Title: 'LLP Identification',
    s2Sub: 'Used strictly for independence screening and LLP audit scheduling.',
    s2Fields: [
      { id: 'entityName', label: 'Registered LLP Name', type: 'text', placeholder: 'e.g. Nexora Advisory LLP', required: true },
      { id: 'llpin', label: 'LLPIN', type: 'text', placeholder: 'e.g. ABC-1234', required: true },
      { id: 'pan', label: 'LLP PAN', type: 'pan', placeholder: 'AABFN1234F', required: true },
      { id: 'form8Add', label: 'Include MCA Form 8 & 11?', type: 'select', options: ['Yes — Complete Compliance Bundle', 'No — Audits & ITR-5 Only'] }
    ]
  },

  /* ── BATCH 2: COMPANY & LLP CHANGES + DSC/DIN (7 SERVICES) ─────────── */
  'director-change': {
    file: 'director-change.html',
    category: 'Company Changes',
    name: 'Director Change (Appointment / Resignation / Replacement)',
    shortName: 'Director Change',
    desk: 'MCA Corporate Secretarial Desk',
    turnaround: '3–5 Working Days',
    govtFeeNote: 'MCA DIR-12 normal fee (₹200–₹600) & new DIN/DSC charges extra at actuals.',
    basePlan: { name: 'Single Event (Add OR Remove)', price: 2499, orig: 3999, desc: 'Appointment or resignation of one director via Form DIR-12.', items: ['Board resolution & consent drafting', 'Form DIR-2 / DIR-11 preparation', 'MCA Form DIR-12 e-filing', 'Updated Master Data verification'] },
    proPlan: { name: 'Director Replacement (Remove + Add)', price: 4499, orig: 6999, desc: 'Simultaneous resignation of outgoing + appointment of incoming director.', items: ['Outgoing DIR-11 & resignation docs', 'Incoming DIR-2, MBP-1 & DIR-8', 'Consolidated DIR-12 filing', 'Shareholding handover guidance'] },
    s1Title: 'Director Change Details',
    s1Sub: 'Tell us the change type and whether the director already holds a DIN/DSC.',
    s1Fields: [
      { id: 'changeType', label: 'Type of Director Change', type: 'select', options: ['Appoint New Director', 'Resignation / Removal of Director', 'Replacement (Remove 1 + Add 1)', 'Change in Designation (e.g. MD / WTD)'] },
      { id: 'eventDate', label: 'Proposed / Effective Date', type: 'text', placeholder: 'DD/MM/YYYY' },
      { id: 'dinStatus', label: 'Does Incoming Director Have DIN?', type: 'select', options: ['Yes — Valid DIN Available', 'No — Apply New DIN (DIR-3)', 'Not Applicable (Resignation Only)'] },
      { id: 'capital', label: 'Authorised Share Capital', type: 'select', options: ['Up to ₹1 Lakh (Fee ₹200)', '₹1L – ₹5L (Fee ₹300)', '₹5L – ₹25L (Fee ₹400)', '₹25L – ₹1 Cr (Fee ₹500)'] }
    ],
    s2Title: 'Company & Director KYC',
    s2Sub: 'Required to draft board resolutions and prepare Form DIR-12 accurately.',
    s2Fields: [
      { id: 'entityName', label: 'Company Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'Company CIN', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'directorName', label: 'Director Full Name', type: 'text', placeholder: 'Incoming / Outgoing Director', required: true },
      { id: 'dinNum', label: 'DIN Number (if available)', type: 'text', placeholder: '8-digit DIN' }
    ]
  },
  'company-name-change': {
    file: 'company-name-change.html',
    category: 'Company Changes',
    name: 'Company Name Change',
    shortName: 'Name Change',
    desk: 'MCA Corporate Secretarial Desk',
    turnaround: '10–15 Working Days',
    govtFeeNote: 'RUN name fee (₹1,000), MGT-14 & INC-24 govt challans extra at actuals.',
    basePlan: { name: 'Standard Name Change', price: 5999, orig: 8999, desc: 'Complete RUN reservation, MGT-14 & INC-24 filing.', items: ['Free pre-filing trademark & MCA check', 'Board & EGM Special Resolution drafts', 'MGT-14 & INC-24 submission', 'Fresh Certificate of Incorporation'] },
    proPlan: { name: 'Name Change + Altered MOA/AOA & PAN', price: 7999, orig: 11999, desc: 'Includes altered charter updates and PAN/GST amendment support.', items: ['Everything in Standard Name Change', 'Altered e-MOA & e-AOA update', 'Company PAN name-change guidance', 'Bank & GST amendment checklist'] },
    s1Title: 'Proposed Name Change Details',
    s1Sub: 'Provide 2 new name choices so our CS runs an immediate MCA & TM check.',
    s1Fields: [
      { id: 'currentName', label: 'Current Registered Company Name', type: 'text', placeholder: 'e.g. Old Ventures Pvt Ltd', required: true },
      { id: 'newName1', label: 'Proposed New Name (Option 1)', type: 'text', placeholder: 'e.g. Nexora Systems Pvt Ltd', required: true },
      { id: 'newName2', label: 'Alternate New Name (Option 2)', type: 'text', placeholder: 'Backup choice' },
      { id: 'reason', label: 'Reason for Name Change', type: 'select', options: ['Rebranding / New Product Focus', 'Change in Main Business Activity', 'Trademark / Similarity Conflict', 'Other Strategic Reason'] }
    ],
    s2Title: 'Company Record Verification',
    s2Sub: 'Used only for drafting Special Resolutions and MGT-14 / INC-24 forms.',
    s2Fields: [
      { id: 'cin', label: 'Company CIN', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'pan', label: 'Company PAN', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'shareholders', label: 'Active Directors / Shareholders', type: 'select', options: ['2 Directors / Shareholders', '3–5 Directors / Shareholders', '6+ Shareholders'] },
      { id: 'objectChange', label: 'Also Changing Business Object Clause?', type: 'select', options: ['No — Name Change Only', 'Yes — Name + Object Clause Change'] }
    ]
  },
  'registered-office-change': {
    file: 'registered-office-change.html',
    category: 'Company Changes',
    name: 'Registered Office Change',
    shortName: 'Office Change',
    desk: 'MCA Corporate Secretarial Desk',
    turnaround: '3–7 Working Days (Same State)',
    govtFeeNote: 'MCA INC-22 / INC-23 govt fees & stamp duty (inter-state) extra at actuals.',
    basePlan: { name: 'Within Same City / State (INC-22)', price: 2999, orig: 4999, desc: 'Fast address update inside the same ROC jurisdiction.', items: ['Board resolution & NOC drafting', 'Form INC-22 filing with MCA', 'Utility bill & rent proof review', 'Updated MCA Master Data'] },
    proPlan: { name: 'Inter-State Shift (INC-23 + RD)', price: 14999, orig: 22999, desc: 'Moving registered office from one state to another (RD approval).', items: ['MGT-14 special resolution filing', 'Newspaper notice & creditor list drafts', 'INC-23 Regional Director petition', 'Final INC-22 & altered MOA'] },
    s1Title: 'Address Shift Scope',
    s1Sub: 'Select whether the move is local, within-state, or across state borders.',
    s1Fields: [
      { id: 'shiftType', label: 'Type of Registered Office Shift', type: 'select', options: ['Within Same City / Town (Board Res + INC-22)', 'Different City, Same ROC (EGM + MGT-14 + INC-22)', 'Different ROC, Same State (RD + INC-23)', 'Inter-State Shift (One State to Another)'] },
      { id: 'currState', label: 'Current State', type: 'text', placeholder: 'e.g. Maharashtra', required: true },
      { id: 'newState', label: 'New State', type: 'text', placeholder: 'e.g. Karnataka', required: true },
      { id: 'proofType', label: 'New Office Proof Type', type: 'select', options: ['Rented (Agreement + NOC + Bill)', 'Owned (Sale Deed / Tax Receipt + Bill)', 'Family-Owned (Consent + Bill)', 'Virtual Office'] }
    ],
    s2Title: 'Company Identification',
    s2Sub: 'Required to verify active ROC jurisdiction and draft Form INC-22 / INC-23.',
    s2Fields: [
      { id: 'entityName', label: 'Company Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'Company CIN', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'newPin', label: 'New Office PIN Code', type: 'pin', placeholder: '6-digit PIN', required: true },
      { id: 'gstUpdate', label: 'Need GST Address Amendment Too?', type: 'select', options: ['No — MCA Only', 'Yes — Include GST Core Amendment'] }
    ]
  },
  'llp-partner-change': {
    file: 'llp-partner-change.html',
    category: 'Company Changes',
    name: 'Appointment / Resignation of LLP Designated Partner',
    shortName: 'LLP Partner Change',
    desk: 'MCA LLP Secretarial Desk',
    turnaround: '4–7 Working Days',
    govtFeeNote: 'State stamp duty on Supplementary LLP Agreement & MCA Form 3/4 fees extra.',
    basePlan: { name: 'Single Event (Form 3 + Form 4)', price: 2499, orig: 3999, desc: 'Add or remove a designated partner with LLP agreement update.', items: ['Consent / Resignation letter draft', 'Supplementary LLP Agreement draft', 'Form 4 & Form 3 MCA filing', 'Updated LLP Master Data'] },
    proPlan: { name: 'Partner Replacement (Remove + Add)', price: 4499, orig: 6999, desc: 'Replace an outgoing designated partner & revise profit ratios.', items: ['Outgoing cessation + incoming consent', 'Revised capital & profit-sharing deed', 'Form 4 & Form 3 combined filing', '15-min CA advisory on stamp duty'] },
    s1Title: 'LLP Partner Change Details',
    s1Sub: 'Tell us whether you are adding, removing, or replacing a designated partner.',
    s1Fields: [
      { id: 'changeType', label: 'Change Required', type: 'select', options: ['Appoint New Designated Partner', 'Resignation / Cessation of Partner', 'Replacement (Remove 1 + Add 1)', 'Change in Profit-Sharing / Capital Ratio Only'] },
      { id: 'dpinStatus', label: 'Incoming Partner DPIN Status', type: 'select', options: ['Yes — Valid DPIN Available', 'No — Need New DPIN', 'Not Applicable (Removal Only)'] },
      { id: 'contrib', label: 'Total LLP Capital Contribution', type: 'select', options: ['Up to ₹1 Lakh', '₹1L – ₹5L', '₹5L – ₹25L (Small LLP)', 'Above ₹25 Lakh'] },
      { id: 'effDate', label: 'Effective Date of Change', type: 'text', placeholder: 'DD/MM/YYYY' }
    ],
    s2Title: 'LLP & Partner Details',
    s2Sub: 'Used only for drafting your Supplementary LLP Agreement & Form 3/4.',
    s2Fields: [
      { id: 'entityName', label: 'Registered LLP Name', type: 'text', placeholder: 'e.g. Nexora Advisory LLP', required: true },
      { id: 'llpin', label: 'LLPIN', type: 'text', placeholder: 'e.g. ABC-1234', required: true },
      { id: 'partnerName', label: 'Incoming / Outgoing Partner Name', type: 'text', placeholder: 'Full name as per PAN', required: true },
      { id: 'dpinNum', label: 'DPIN (if available)', type: 'text', placeholder: '8-digit DPIN' }
    ]
  },
  'new-dsc': {
    file: 'new-dsc.html',
    category: 'DSC & DIN',
    name: 'New Class-3 DSC (Individual / Director)',
    shortName: 'New DSC',
    desk: 'CCA-Licensed DSC Facilitation Desk',
    turnaround: 'Same-Day Issuance (After Video KYC)',
    govtFeeNote: 'USB crypto token (FIPS-140) & courier charges extra if physical token needed.',
    basePlan: { name: 'Class-3 Signing Only (2 Years)', price: 1499, orig: 2499, desc: 'For MCA, GST, Income Tax & ROC e-filing signatures.', items: ['CCA-approved Class-3 digital certificate', '2-year validity period', 'Paperless Aadhaar / PAN video KYC', 'USB token installation help'] },
    proPlan: { name: 'Class-3 Combo (Sign + Encrypt, 2 Yrs)', price: 2499, orig: 3999, desc: 'For GeM, e-Tendering, ICEGATE & corporate portals.', items: ['Signing + Encryption Class-3 certificate', '2-year validity + USB token option', 'Priority same-day video KYC guide', 'Remote installation support'] },
    s1Title: 'DSC Type & Purpose',
    s1Sub: 'Pick the right Class-3 certificate class and validity duration.',
    s1Fields: [
      { id: 'dscType', label: 'Certificate Type', type: 'select', options: ['Class-3 Signing Only (MCA / GST / ITR)', 'Class-3 Combo — Sign + Encrypt (Tenders / GeM)', 'DGFT DSC (Import / Export)'] },
      { id: 'validity', label: 'Validity Period', type: 'select', options: ['2 Years (Standard)', '3 Years (Best Value)'] },
      { id: 'holderType', label: 'Applicant Category', type: 'select', options: ['Indian Individual / Director', 'Organisation / Authorised Signatory', 'Foreign National / NRI'] },
      { id: 'token', label: 'Need Physical USB Crypto Token?', type: 'select', options: ['Yes — Ship New USB Token', 'No — Already Have FIPS USB Token'] }
    ],
    s2Title: 'Applicant Identity (For Paperless KYC)',
    s2Sub: 'Matches CCA guidelines for quick 2-minute mobile OTP & video verification.',
    s2Fields: [
      { id: 'pan', label: 'Applicant PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'aadhaarLast', label: 'Aadhaar Linked Mobile Active?', type: 'select', options: ['Yes — OTP Available Instantly', 'No — Use PAN + Video KYC Mode'] },
      { id: 'city', label: 'Delivery City (for USB token)', type: 'text', placeholder: 'e.g. Mumbai', required: true },
      { id: 'pin', label: 'PIN Code', type: 'pin', placeholder: '6-digit PIN', required: true }
    ]
  },
  'dsc-renewal': {
    file: 'dsc-renewal.html',
    category: 'DSC & DIN',
    name: 'DSC Renewal / Reissue',
    shortName: 'DSC Renewal',
    desk: 'CCA-Licensed DSC Facilitation Desk',
    turnaround: 'Same-Day Issuance',
    govtFeeNote: 'Existing FIPS-140 USB token can usually be reused; new token extra if outdated.',
    basePlan: { name: 'Class-3 Signing Renewal (2 Years)', price: 1399, orig: 2299, desc: 'Fast renewal for expiring MCA, GST, or Income Tax DSC.', items: ['Fresh 2-year Class-3 signing certificate', 'Reuse existing compatible USB token', 'Fast video KYC & OTP check', 'MCA portal re-registration guide'] },
    proPlan: { name: 'Class-3 Combo Renewal (Sign + Encrypt)', price: 2299, orig: 3699, desc: 'Seamless renewal for GeM, e-Tendering & corporate portals.', items: ['Signing + Encryption renewal (2 years)', 'Priority video verification', 'Remote installation assistance', 'Free expiry reminder alert'] },
    s1Title: 'Current DSC Details',
    s1Sub: 'Tell us which DSC is expiring so we avoid any filing interruption.',
    s1Fields: [
      { id: 'dscType', label: 'Existing DSC Type', type: 'select', options: ['Class-3 Signing Only', 'Class-3 Combo (Sign + Encrypt)', 'DGFT Certificate'] },
      { id: 'validity', label: 'Renewal Period', type: 'select', options: ['2 Years', '3 Years'] },
      { id: 'provider', label: 'Current Certifying Authority', type: 'select', options: ['eMudhra', 'Capricorn / Vsign', 'PantaSign / Sify', 'Not Sure'] },
      { id: 'tokenReuse', label: 'USB Token Status', type: 'select', options: ['Working Token — Reuse It', 'Lost / Outdated — Ship New Token'] }
    ],
    s2Title: 'Holder Verification',
    s2Sub: 'Required to reissue fresh CCA keys without breaking existing portal links.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'expiry', label: 'Expiry Date (Approx.)', type: 'text', placeholder: 'DD/MM/YYYY' },
      { id: 'city', label: 'City', type: 'text', placeholder: 'e.g. Pune', required: true },
      { id: 'dinNum', label: 'DIN (if renewing Director DSC)', type: 'text', placeholder: 'Optional 8-digit DIN' }
    ]
  },
  'din-application': {
    file: 'din-application.html',
    category: 'DSC & DIN',
    name: 'DIN Application / Allotment (DIR-3)',
    shortName: 'DIN Application',
    desk: 'MCA Director Services Desk',
    turnaround: '1–3 Working Days',
    govtFeeNote: 'Official MCA Form DIR-3 govt fee (₹500) extra at actuals.',
    basePlan: { name: 'DIR-3 DIN Allotment', price: 1499, orig: 2499, desc: 'For appointing an existing company director who needs a DIN.', items: ['Document & address verification', 'Form DIR-3 preparation & CA attestation', 'MCA portal submission & tracking', 'Official DIN Allotment Letter'] },
    proPlan: { name: 'DIN + New Class-3 DSC Bundle', price: 2799, orig: 4499, desc: 'Get your new Class-3 DSC plus MCA Form DIR-3 allotment together.', items: ['Class-3 Signing DSC (2 Years)', 'MCA Form DIR-3 preparation & filing', 'Board resolution template for company', 'CA/CS digital certification'] },
    s1Title: 'DIN Application Details',
    s1Sub: 'Confirm purpose and whether you already hold a valid Class-3 DSC.',
    s1Fields: [
      { id: 'purpose', label: 'Reason for DIN Application', type: 'select', options: ['Joining Existing Pvt Ltd / OPC as Director', 'Joining Existing LLP as Designated Partner', 'Foreign National Director Appointment', 'Re-applying / Clarification Support'] },
      { id: 'nationality', label: 'Applicant Nationality', type: 'select', options: ['Indian Resident', 'NRI / Foreign National (Apostilled Docs)'] },
      { id: 'hasDsc', label: 'Valid Class-3 DSC Ready?', type: 'select', options: ['Yes — DSC Already Available', 'No — Need New DSC Too'] },
      { id: 'existingCo', label: 'Appointing Company Name', type: 'text', placeholder: 'Required for DIR-3 verification' }
    ],
    s2Title: 'Applicant KYC',
    s2Sub: 'Details must match PAN and Aadhaar exactly to avoid MCA rejection.',
    s2Fields: [
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'aadhaar', label: 'Aadhaar Card Number', type: 'aadhaar', placeholder: '12-digit Aadhaar', required: true },
      { id: 'cin', label: 'Appointing Company CIN / LLPIN', type: 'text', placeholder: 'Optional CIN/LLPIN' },
      { id: 'city', label: 'Residential City', type: 'text', placeholder: 'e.g. Delhi', required: true }
    ]
  },

  /* ── BATCH 3: ROC ANNUAL COMPLIANCE & STARTUP INDIA (3 SERVICES) ───── */
  'pvt-ltd-annual-compliance': {
    file: 'pvt-ltd-annual-compliance.html',
    category: 'Annual Compliance',
    name: 'Private Limited Company – ROC Annual Compliance',
    shortName: 'Pvt Ltd ROC',
    desk: 'MCA Annual Compliance Desk',
    turnaround: '7–10 Working Days',
    govtFeeNote: 'Assumes auditor-approved financials. Statutory audit & govt fees extra at actuals.',
    basePlan: { name: 'Core Annual ROC Filing', price: 9999, orig: 14999, desc: 'AOC-4, MGT-7/7A & DIR-3 KYC for up to 2 directors.', items: ['Board & AGM minutes / notice pack', 'Form AOC-4 filing (on audited financials)', 'Form MGT-7 / MGT-7A Annual Return', 'DIR-3 KYC for up to 2 directors'] },
    proPlan: { name: 'ROC + Accounts Close + ITR-6', price: 19999, orig: 28999, desc: 'Core ROC filings plus year-end books finalisation & ITR-6.', items: ['Everything in Core ROC Filing', 'Year-end books finalisation (simple)', 'Company Income Tax Return (ITR-6)', 'Year-round compliance calendar alerts'] },
    s1Title: 'Annual Compliance Scope',
    s1Sub: 'Share financial year and pending forms to confirm exact timelines.',
    s1Fields: [
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25', 'Multiple Pending Years (Late Fee Check)'] },
      { id: 'capital', label: 'Authorised Share Capital', type: 'select', options: ['Up to ₹1 Lakh', '₹1L – ₹5L', '₹5L – ₹25L', 'Above ₹25 Lakh'] },
      { id: 'directors', label: 'Number of Directors (DIR-3 KYC)', type: 'select', options: ['2 Directors (Included)', '3–4 Directors', '5+ Directors'] },
      { id: 'auditReady', label: 'Statutory Audit Status', type: 'select', options: ['Audited Financials Ready', 'Need Statutory Audit Too', 'Nil / Zero-Activity Company'] }
    ],
    s2Title: 'Company Record Verification',
    s2Sub: 'Used only to review MCA filing history and avoid ₹100/day late fees.',
    s2Fields: [
      { id: 'entityName', label: 'Registered Company Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'Company CIN', type: 'text', placeholder: 'U62011KA2024PTC...', required: true },
      { id: 'pan', label: 'Company PAN', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'inc20a', label: 'INC-20A & ADT-1 Already Filed?', type: 'select', options: ['Yes — Both Filed', 'No — Need Filing Help', 'Not Sure — Please Check'] }
    ]
  },
  'llp-annual-compliance': {
    file: 'llp-annual-compliance.html',
    category: 'Annual Compliance',
    name: 'LLP Annual Compliance',
    shortName: 'LLP Compliance',
    desk: 'MCA LLP Compliance Desk',
    turnaround: '5–7 Working Days',
    govtFeeNote: 'Late fee ₹100/day/form (no cap) on MCA. Audit & govt challans extra if applicable.',
    basePlan: { name: 'LLP Core Annual (Form 8 + 11)', price: 4999, orig: 7999, desc: 'Form 11 (May 30), Form 8 (Oct 30) & 2 DP KYC filings.', items: ['MCA Form 11 (Annual Return)', 'MCA Form 8 (Account & Solvency)', 'DIR-3 KYC for up to 2 partners', 'Due-date & penalty shield alerts'] },
    proPlan: { name: 'LLP Complete + ITR-5 Filing', price: 6999, orig: 10999, desc: 'Core MCA annual filings plus simple non-audit ITR-5 return.', items: ['Everything in LLP Core Annual', 'LLP Income Tax Return (ITR-5)', 'Simple statements review', '1-year CA WhatsApp support'] },
    s1Title: 'LLP Annual Filing Scope',
    s1Sub: 'Check Form 11 (May 30) and Form 8 (Oct 30) applicability for your LLP.',
    s1Fields: [
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25', 'Prior Pending Years'] },
      { id: 'turnover', label: 'Annual Turnover Band', type: 'select', options: ['Nil / Zero Activity', 'Under ₹40 Lakh (No Audit)', 'Above ₹40 Lakh (Audit Required)'] },
      { id: 'contrib', label: 'Total Partner Contribution', type: 'select', options: ['Up to ₹25 Lakh (No Audit)', 'Above ₹25 Lakh (Audit Required)'] },
      { id: 'partners', label: 'Designated Partners (KYC)', type: 'select', options: ['2 Partners (Included)', '3–4 Partners', '5+ Partners'] }
    ],
    s2Title: 'LLP Verification Details',
    s2Sub: 'Used exclusively to pull MCA status and confirm zero pending late penalties.',
    s2Fields: [
      { id: 'entityName', label: 'Registered LLP Name', type: 'text', placeholder: 'e.g. Nexora Advisory LLP', required: true },
      { id: 'llpin', label: 'LLPIN', type: 'text', placeholder: 'e.g. ABC-1234', required: true },
      { id: 'pan', label: 'LLP PAN', type: 'pan', placeholder: 'AABFN1234F', required: true },
      { id: 'form3', label: 'LLP Agreement (Form 3) Already Filed?', type: 'select', options: ['Yes — Filed', 'No — Need Form 3 Filing', 'Not Sure'] }
    ]
  },
  'startup-india-registration': {
    file: 'startup-india-registration.html',
    category: 'Startup & MSME',
    name: 'Startup India (DPIIT Recognition)',
    shortName: 'Startup India',
    desk: 'DPIIT & NSWS Recognition Desk',
    turnaround: '5–10 Working Days',
    govtFeeNote: 'DPIIT portal filing fee is ₹0. Section 80-IAC IMB approval is a separate application.',
    basePlan: { name: 'DPIIT Startup Recognition', price: 2999, orig: 4999, desc: 'Complete NSWS / DPIIT application & innovation pitch drafting.', items: ['Eligibility check (10 yrs / ₹200 Cr)', 'Custom innovation & scalability write-up', 'Pitch deck review & portal filing', 'DPIIT Recognition Certificate support'] },
    proPlan: { name: 'DPIIT + Section 80-IAC Tax Holiday Prep', price: 9999, orig: 14999, desc: 'Full DPIIT recognition plus IMB application prep for 3-year tax exemption.', items: ['Everything in DPIIT Recognition', 'Section 80-IAC eligibility review', 'IMB dossier & financial projections prep', 'GeM / IPR 80% patent rebate guidance'] },
    s1Title: 'Startup Eligibility Check',
    s1Sub: 'Check your entity age (≤10 yrs; ≤20 yrs DeepTech) & turnover (≤₹200 Cr).',
    s1Fields: [
      { id: 'entityType', label: 'Registered Entity Type', type: 'select', options: ['Private Limited Company', 'Limited Liability Partnership (LLP)', 'Registered Partnership Firm', 'Cooperative Society'] },
      { id: 'sector', label: 'Innovation / Sector Focus', type: 'select', options: ['SaaS / AI / DeepTech', 'FinTech / HealthTech / EdTech', 'D2C / E-Commerce / Logistics', 'CleanTech / AgriTech / Manufacturing'] },
      { id: 'age', label: 'Years Since Incorporation', type: 'select', options: ['Under 1 Year', '1–5 Years', '5–10 Years', '10–20 Years (DeepTech)'] },
      { id: 'goal', label: 'Primary Benefit Goal', type: 'select', options: ['DPIIT Certificate + Tender Relaxations', 'Section 80-IAC 3-Year Tax Holiday', '80% Patent / 50% Trademark Rebate', 'Seed Fund / Investor Readiness'] }
    ],
    s2Title: 'Startup Entity Details',
    s2Sub: 'Used strictly to prepare your DPIIT innovation narrative and NSWS application.',
    s2Fields: [
      { id: 'entityName', label: 'Registered Entity Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'cin', label: 'CIN / LLPIN / Reg No.', type: 'text', placeholder: 'e.g. U62011KA2024PTC...', required: true },
      { id: 'pan', label: 'Entity PAN', type: 'pan', placeholder: 'AABCN1234F', required: true },
      { id: 'website', label: 'Website / Deck Link (Optional)', type: 'text', placeholder: 'https://...' }
    ]
  },

  /* ── BATCH 4: GST & ACCOUNTING / BOOKKEEPING (9 SERVICES) ──────────── */
  'gst-registration': {
    file: 'gst-registration.html',
    category: 'GST & Accounting',
    name: 'GST Registration (REG-01)',
    shortName: 'GST Reg',
    desk: 'GST Registration & Filing Desk',
    turnaround: '3–7 Working Days',
    govtFeeNote: 'Official GST portal registration fee is ₹0. Aadhaar auth speeds up approval.',
    basePlan: { name: 'Standard GST Registration (1 State)', price: 1499, orig: 2499, desc: 'Form GST REG-01 filing with HSN/SAC mapping & 1 clarification reply.', items: ['HSN / SAC code classification', 'Document check & TRN generation', 'Form REG-01 submission & ARN', '1 standard dept clarification reply'] },
    proPlan: { name: 'GST Reg + 1st Month Filing & LUT', price: 2499, orig: 3999, desc: 'GSTIN setup plus your first month GSTR-1/3B or Export LUT filing.', items: ['Everything in Standard GST Reg', 'First month GSTR-1 & GSTR-3B (or Nil)', 'Export LUT (if applicable)', 'E-invoice / invoicing checklist'] },
    s1Title: 'GST Registration Details',
    s1Sub: 'Tell us your business constitution, state, and registration reason.',
    s1Fields: [
      { id: 'constitution', label: 'Constitution of Business', type: 'select', options: ['Proprietorship', 'Partnership Firm', 'LLP', 'Private Limited Company / OPC'] },
      { id: 'reason', label: 'Reason for Registration', type: 'select', options: ['Voluntary Registration', 'Turnover > ₹40L (Goods) / ₹20L (Services)', 'E-Commerce Seller (Amazon / Flipkart / Meesho)', 'Inter-State Supply / Export'] },
      { id: 'nature', label: 'Nature of Business', type: 'select', options: ['Services / Freelance / SaaS', 'Retail / Trading / E-Commerce', 'Manufacturing', 'Wholesale / Distribution'] },
      { id: 'scheme', label: 'GST Scheme Preference', type: 'select', options: ['Regular Scheme (Monthly / QRMP)', 'Composition Scheme (≤₹1.5 Cr)'] }
    ],
    s2Title: 'Business & Address KYC',
    s2Sub: 'Used only to submit accurate Form GST REG-01 and avoid officer queries.',
    s2Fields: [
      { id: 'tradeName', label: 'Legal / Trade Name', type: 'text', placeholder: 'e.g. Kova Digital', required: true },
      { id: 'pan', label: 'PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'officeType', label: 'Principal Place Proof Type', type: 'select', options: ['Rented (Agreement + NOC + Electricity Bill)', 'Owned (Tax Receipt / Bill)', 'Family-Owned (Consent + Bill)', 'Virtual Office (Valid Agreement + NOC)'] },
      { id: 'pin', label: 'Business PIN Code', type: 'pin', placeholder: '6-digit PIN', required: true }
    ]
  },
  'monthly-gst-return-filing': {
    file: 'monthly-gst-return-filing.html',
    category: 'GST & Accounting',
    name: 'Monthly GST Return Filing',
    shortName: 'Monthly GST',
    desk: 'GST Compliance Desk',
    turnaround: 'Filed Before 11th & 20th',
    govtFeeNote: 'GST tax liability, interest, or late fees payable on portal are client-funded.',
    basePlan: { name: 'GSTR-1 + 3B (Up to 50 Invoices/Mo)', price: 999, orig: 1499, desc: 'Monthly filing with GSTR-2B input tax credit check.', items: ['GSTR-1 filing (by 11th)', 'GSTR-3B filing (by 20th)', 'Basic GSTR-2B vs purchase match', 'Monthly challan summary & receipt'] },
    proPlan: { name: 'Growth GST (Up to 150 Invoices/Mo)', price: 1499, orig: 2499, desc: 'Higher-volume monthly reconciliation & CA filing support.', items: ['GSTR-1 & GSTR-3B (51–150 invoices)', 'Detailed GSTR-2B ITC reconciliation', 'E-commerce TCS check (if needed)', 'Dedicated WhatsApp accountant'] },
    s1Title: 'Monthly GST Profile',
    s1Sub: 'Share invoice volume so we place you in the exact monthly filing tier.',
    s1Fields: [
      { id: 'volume', label: 'Monthly Invoice Lines', type: 'select', options: ['Nil Return (Zero Sales & Purchases)', '1–50 Invoice Lines / Month', '51–150 Invoice Lines / Month', '151–300 Invoice Lines / Month'] },
      { id: 'bizType', label: 'Sales Channel', type: 'select', options: ['B2B Services / Consulting', 'B2C Retail / Trading', 'E-Commerce (Amazon / Flipkart / Meesho)', 'Exports (With LUT)'] },
      { id: 'gstins', label: 'Number of GSTINs', type: 'select', options: ['1 GSTIN (Single State)', '2–3 GSTINs', '4+ GSTINs'] },
      { id: 'backlog', label: 'Any Pending Prior Returns?', type: 'select', options: ['No — All Up To Date', 'Yes — 1–3 Pending Months', 'Yes — 4+ Pending Months'] }
    ],
    s2Title: 'GSTIN Details',
    s2Sub: 'Used strictly to set up monthly return reminders (11th & 20th) and reconciliation.',
    s2Fields: [
      { id: 'tradeName', label: 'Registered Business Name', type: 'text', placeholder: 'e.g. Sharma Enterprises', required: true },
      { id: 'gstin', label: '15-Digit GSTIN', type: 'gstin', placeholder: '27ABCDE1234F1Z5', required: true },
      { id: 'software', label: 'Billing Format', type: 'select', options: ['Zoho / Tally / Vyapar Export', 'Excel / Google Sheets', 'PDF Invoices Only'] },
      { id: 'startMonth', label: 'Start Filing From Month', type: 'text', placeholder: 'e.g. Dec 2026' }
    ]
  },
  'quarterly-gst-return-filing': {
    file: 'quarterly-gst-return-filing.html',
    category: 'GST & Accounting',
    name: 'Quarterly GST Return Filing (QRMP)',
    shortName: 'Quarterly GST',
    desk: 'GST Compliance Desk',
    turnaround: 'Filed Before 13th & 22nd/24th',
    govtFeeNote: 'Eligible for turnover ≤ ₹5 Cr under QRMP (or ≤ ₹1.5 Cr Composition CMP-08).',
    basePlan: { name: 'QRMP Quarterly Filing (1 Qtr)', price: 1499, orig: 2299, desc: 'Quarterly GSTR-1 & GSTR-3B plus monthly PMT-06 guidance.', items: ['Quarterly GSTR-1 & GSTR-3B', 'Optional IFF B2B upload guidance', 'Monthly PMT-06 challan note', 'GSTR-2B ITC summary'] },
    proPlan: { name: 'Composition CMP-08 (Annual Pack)', price: 2999, orig: 4499, desc: 'All 4 quarterly CMP-08 returns for Composition taxpayers.', items: ['4 quarterly CMP-08 filings', 'Annual turnover cap tracking', 'Dedicated compliance reminders', 'Simple tax liability note'] },
    s1Title: 'Quarterly GST Profile',
    s1Sub: 'Select QRMP regular scheme or Composition CMP-08 filing.',
    s1Fields: [
      { id: 'scheme', label: 'Registered GST Scheme', type: 'select', options: ['QRMP — Regular Taxpayer (≤₹5 Cr)', 'Composition Scheme — CMP-08 (≤₹1.5 Cr)'] },
      { id: 'quarter', label: 'Applicable Quarter', type: 'select', options: ['Q3 (Oct – Dec)', 'Q4 (Jan – Mar)', 'Q1 (Apr – Jun)', 'Q2 (Jul – Sep)'] },
      { id: 'volume', label: 'Invoices Per Quarter', type: 'select', options: ['Nil Return', 'Under 50 Invoices', '50–150 Invoices', '150+ Invoices'] },
      { id: 'iff', label: 'Need Monthly IFF (B2B Invoices)?', type: 'select', options: ['No — Quarterly Only', 'Yes — Include Monthly IFF'] }
    ],
    s2Title: 'GSTIN Details',
    s2Sub: 'Used only for quarterly filing setup and deadline tracking.',
    s2Fields: [
      { id: 'tradeName', label: 'Registered Business Name', type: 'text', placeholder: 'e.g. Shah Crafts', required: true },
      { id: 'gstin', label: '15-Digit GSTIN', type: 'gstin', placeholder: '24ABCDE1234F1Z5', required: true },
      { id: 'stateGroup', label: 'State Due-Date Category', type: 'select', options: ['22nd (South / West States)', '24th (North / East States)', 'Not Sure'] },
      { id: 'software', label: 'Records Format', type: 'select', options: ['Excel / CSV Export', 'Tally / Zoho', 'PDF Invoices'] }
    ]
  },
  'annual-gst-return-filing': {
    file: 'annual-gst-return-filing.html',
    category: 'GST & Accounting',
    name: 'Annual GST Return Filing (GSTR-9 / 9C)',
    shortName: 'Annual GST',
    desk: 'GST Annual Audit & Recon Desk',
    turnaround: '5–10 Working Days',
    govtFeeNote: 'GSTR-9 mandatory > ₹2 Cr; self-certified GSTR-9C mandatory > ₹5 Cr. Due Dec 31.',
    basePlan: { name: 'GSTR-9 Annual Return', price: 4999, orig: 7999, desc: 'Annual return consolidation & HSN summary (turnover > ₹2 Cr).', items: ['Consolidated GSTR-1 vs 3B vs 2B check', 'HSN outward/inward summary', 'Full ITC reversal verification', 'Portal filing & ARN receipt'] },
    proPlan: { name: 'GSTR-9 + Self-Certified GSTR-9C', price: 7999, orig: 12999, desc: 'Complete GSTR-9 plus audited-books reconciliation statement (> ₹5 Cr).', items: ['Everything in GSTR-9 Return', 'Books vs GST turnover reconciliation', 'GSTR-9C self-certified statement', 'Pre-notice risk mismatch report'] },
    s1Title: 'Annual GST Scope',
    s1Sub: 'Check GSTR-9 (>₹2 Cr) and GSTR-9C (>₹5 Cr) applicability by PAN turnover.',
    s1Fields: [
      { id: 'turnover', label: 'PAN-Wise Aggregate Annual Turnover', type: 'select', options: ['Under ₹2 Crore (Optional GSTR-9)', '₹2 Crore – ₹5 Crore (GSTR-9 Mandatory)', 'Above ₹5 Crore (GSTR-9 + 9C Mandatory)'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2025-26', 'FY 2024-25', 'Prior Year Backlog'] },
      { id: 'gstins', label: 'Number of GSTINs Under PAN', type: 'select', options: ['1 GSTIN', '2–3 GSTINs', '4+ GSTINs'] },
      { id: 'audited', label: 'Final Audited Financials Ready?', type: 'select', options: ['Yes — Ready', 'Almost Ready', 'Need Finalisation Help'] }
    ],
    s2Title: 'GSTIN & Books Info',
    s2Sub: 'Required to run clean GSTR-1 / 3B / 2B vs Books annual reconciliation.',
    s2Fields: [
      { id: 'tradeName', label: 'Registered Entity Name', type: 'text', placeholder: 'e.g. Bansal Traders', required: true },
      { id: 'gstin', label: 'Primary GSTIN', type: 'gstin', placeholder: '07ABCDE1234F1Z5', required: true },
      { id: 'software', label: 'Accounting Software', type: 'select', options: ['Tally Prime', 'Zoho Books', 'Busy / Marg / Excel'] },
      { id: 'itcDiff', label: 'Any Known 2B vs Books Mismatches?', type: 'select', options: ['No / Minimal', 'Yes — Need Deep Recon', 'Not Sure'] }
    ]
  },
  'monthly-bookkeeping': {
    file: 'monthly-bookkeeping.html',
    category: 'GST & Accounting',
    name: 'Bookkeeping / Accounting – Monthly',
    shortName: 'Monthly Books',
    desk: 'Dedicated Accounting Desk',
    turnaround: 'Monthly Close by 10th',
    govtFeeNote: 'GST/TDS returns & statutory audit are separate unless bundled.',
    basePlan: { name: 'Bookkeeping Lite (≤50 Txns/Mo)', price: 2999, orig: 4499, desc: 'Monthly entries & bank reconciliation for freelancers & startups.', items: ['Up to 50 transactions / month', '1 bank account reconciliation', 'Monthly P&L & expense categorization', 'Dedicated accountant'] },
    proPlan: { name: 'Bookkeeping Standard (≤150 Txns/Mo)', price: 4999, orig: 7499, desc: 'Growing businesses with up to 2 bank accounts & ledger review.', items: ['Up to 150 transactions / month', 'Up to 2 bank accounts reconciled', 'Monthly P&L + Balance Sheet MIS', 'Vendor & receivable tracking'] },
    s1Title: 'Monthly Accounting Volume',
    s1Sub: 'Price cleanly by transaction volume — zero guesswork.',
    s1Fields: [
      { id: 'entity', label: 'Business Structure', type: 'select', options: ['Sole Proprietorship / Freelancer', 'Partnership Firm', 'LLP', 'Private Limited Company / OPC'] },
      { id: 'txns', label: 'Monthly Bank/Invoice Transactions', type: 'select', options: ['Under 50 Transactions / Mo', '51–150 Transactions / Mo', '151–300 Transactions / Mo', '300+ Transactions / Mo'] },
      { id: 'banks', label: 'Active Bank Accounts', type: 'select', options: ['1 Bank Account', '2 Bank Accounts', '3+ Bank Accounts'] },
      { id: 'software', label: 'Preferred Accounting Tool', type: 'select', options: ['Zoho Books', 'Tally Prime', 'Let Tax2Biz Recommend'] }
    ],
    s2Title: 'Business Setup Details',
    s2Sub: 'Used only to configure your chart of accounts and monthly close calendar.',
    s2Fields: [
      { id: 'entityName', label: 'Business / Entity Name', type: 'text', placeholder: 'e.g. Kova Tech Pvt Ltd', required: true },
      { id: 'pan', label: 'Entity / Owner PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'gstin', label: 'GSTIN (if registered)', type: 'gstin', placeholder: 'Optional 15-digit GSTIN' },
      { id: 'backlog', label: 'Need Catch-Up Accounting?', type: 'select', options: ['No — Starting Current Month', 'Yes — 1–6 Months Catch-Up', 'Yes — Full Year Backlog'] }
    ]
  },
  'quarterly-bookkeeping': {
    file: 'quarterly-bookkeeping.html',
    category: 'GST & Accounting',
    name: 'Bookkeeping / Accounting – Quarterly',
    shortName: 'Quarterly Books',
    desk: 'Dedicated Accounting Desk',
    turnaround: 'Quarterly Close Within 10 Days',
    govtFeeNote: 'Ideal for consultants, small LLPs & QRMP businesses with low monthly volume.',
    basePlan: { name: 'Quarterly Lite (≤150 Txns/Qtr)', price: 6999, orig: 9999, desc: 'Full 3-month ledger entry, bank recon & quarterly P&L.', items: ['Up to 150 transactions / quarter', 'Bank & card reconciliation', 'Quarterly P&L & cash summary', 'Ready-for-tax records'] },
    proPlan: { name: 'Quarterly Standard (≤400 Txns/Qtr)', price: 11999, orig: 16999, desc: 'Clean accrual books, AR/AP ageing & quarterly MIS report.', items: ['Up to 400 transactions / quarter', 'Up to 2 bank accounts reconciled', 'Quarterly P&L + Balance Sheet', 'Dedicated CA review call'] },
    s1Title: 'Quarterly Accounting Scope',
    s1Sub: 'Tell us your quarterly transaction volume and software preference.',
    s1Fields: [
      { id: 'entity', label: 'Business Type', type: 'select', options: ['Proprietorship / Consultant', 'Partnership Firm', 'LLP', 'Private Limited / OPC'] },
      { id: 'txns', label: 'Quarterly Transactions', type: 'select', options: ['Under 150 Txns / Quarter', '151–400 Txns / Quarter', '400+ Txns / Quarter'] },
      { id: 'quarter', label: 'Quarter to Start', type: 'select', options: ['Q3 (Oct – Dec)', 'Q4 (Jan – Mar)', 'Q1 (Apr – Jun)', 'Q2 (Jul – Sep)'] },
      { id: 'software', label: 'Accounting Software', type: 'select', options: ['Tally Prime', 'Zoho Books', 'No Tool Yet — Recommend'] }
    ],
    s2Title: 'Business Profile',
    s2Sub: 'Used only to configure your quarterly closing checklist.',
    s2Fields: [
      { id: 'entityName', label: 'Business / Entity Name', type: 'text', placeholder: 'e.g. Desai Consulting LLP', required: true },
      { id: 'pan', label: 'Entity PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'gstin', label: 'GSTIN (if applicable)', type: 'gstin', placeholder: 'Optional' },
      { id: 'banks', label: 'Bank Accounts to Reconcile', type: 'select', options: ['1 Account', '2 Accounts', '3+ Accounts'] }
    ]
  },
  'combined-monthly-package': {
    file: 'combined-monthly-package.html',
    category: 'GST & Accounting',
    name: 'Combined Monthly Package (GST + Bookkeeping)',
    shortName: 'Monthly Combo',
    desk: 'Complete Finance & GST Desk',
    turnaround: 'Monthly Close + Timely GST',
    govtFeeNote: 'Best value bundle; tax liability & annual audit/ROC fees separate.',
    basePlan: { name: 'Monthly Combo Starter', price: 2799, orig: 3998, desc: 'Monthly bookkeeping (≤50 txns) + GSTR-1 & 3B (≤50 invoices).', items: ['Monthly bookkeeping & bank recon', 'GSTR-1 & GSTR-3B timely filings', 'GSTR-2B ITC matching', 'Monthly P&L + CA WhatsApp help'] },
    proPlan: { name: 'Monthly Combo Growth', price: 5499, orig: 7999, desc: 'Up to 150 txns + 150 GST invoices + full MIS reporting.', items: ['Bookkeeping up to 150 txns/mo', 'GSTR-1 & 3B up to 150 invoices/mo', 'Monthly P&L + Balance Sheet MIS', 'Dedicated Senior Accountant'] },
    s1Title: 'Combined Monthly Scope',
    s1Sub: 'One smooth monthly retainer for clean books and zero late GST fees.',
    s1Fields: [
      { id: 'entity', label: 'Entity Type', type: 'select', options: ['Sole Proprietorship', 'Partnership Firm', 'LLP', 'Private Limited / OPC'] },
      { id: 'invoices', label: 'Monthly GST Invoices', type: 'select', options: ['1–50 Invoices / Mo', '51–150 Invoices / Mo', '151–300 Invoices / Mo'] },
      { id: 'txns', label: 'Monthly Bank Transactions', type: 'select', options: ['Under 50 Txns / Mo', '51–150 Txns / Mo', '151–300 Txns / Mo'] },
      { id: 'tds', label: 'Also Need Quarterly TDS Returns?', type: 'select', options: ['No — Books + GST Only', 'Yes — Add 24Q/26Q Quote'] }
    ],
    s2Title: 'Entity Identification',
    s2Sub: 'Used only to onboard your single monthly finance & GST team.',
    s2Fields: [
      { id: 'entityName', label: 'Registered Entity Name', type: 'text', placeholder: 'e.g. Kova Tech Pvt Ltd', required: true },
      { id: 'gstin', label: 'Primary GSTIN', type: 'gstin', placeholder: '15-digit GSTIN', required: true },
      { id: 'pan', label: 'Entity PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'software', label: 'Preferred Platform', type: 'select', options: ['Zoho Books', 'Tally Prime', 'Recommend Best Option'] }
    ]
  },
  'combined-quarterly-package': {
    file: 'combined-quarterly-package.html',
    category: 'GST & Accounting',
    name: 'Combined Quarterly Package (GST + Bookkeeping)',
    shortName: 'Quarterly Combo',
    desk: 'Complete Finance & GST Desk',
    turnaround: 'Quarterly Close + QRMP Filing',
    govtFeeNote: 'Ideal for consultants, small traders & LLPs filing under QRMP/CMP-08.',
    basePlan: { name: 'Quarterly Combo Starter', price: 7999, orig: 11499, desc: 'Quarterly bookkeeping (≤150 txns) + QRMP GSTR-1 & 3B.', items: ['Full quarter bank recon & entries', 'Quarterly GSTR-1 & GSTR-3B', 'Quarterly P&L & cash summary', 'ITC mismatch alert report'] },
    proPlan: { name: 'Quarterly Combo + TDS (26Q)', price: 10999, orig: 15499, desc: 'Books + GST QRMP plus one quarterly TDS statement (24Q/26Q).', items: ['Everything in Quarterly Combo Starter', '1 standard TDS return (24Q/26Q)', 'Balance sheet snapshot', 'Dedicated CA review call'] },
    s1Title: 'Combined Quarterly Scope',
    s1Sub: 'Bundle books, QRMP GST & optional TDS cleanly once every quarter.',
    s1Fields: [
      { id: 'entity', label: 'Entity Type', type: 'select', options: ['Proprietorship / Consultant', 'Partnership Firm', 'LLP', 'Private Limited / OPC'] },
      { id: 'gstScheme', label: 'GST Scheme', type: 'select', options: ['QRMP (Quarterly GSTR-1/3B)', 'Composition (CMP-08)', 'Regular Monthly GST + Qtrly Books'] },
      { id: 'txns', label: 'Quarterly Transactions', type: 'select', options: ['Under 150 Txns / Qtr', '151–400 Txns / Qtr', '400+ Txns / Qtr'] },
      { id: 'tds', label: 'Include Quarterly TDS Return?', type: 'select', options: ['No', 'Yes — Form 26Q / 24Q'] }
    ],
    s2Title: 'Entity Identification',
    s2Sub: 'Used only for onboarding and quarterly calendar reminders.',
    s2Fields: [
      { id: 'entityName', label: 'Business / Entity Name', type: 'text', placeholder: 'e.g. Shah Crafts', required: true },
      { id: 'gstin', label: 'Primary GSTIN', type: 'gstin', placeholder: '15-digit GSTIN', required: true },
      { id: 'pan', label: 'Entity PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'software', label: 'Records Format', type: 'select', options: ['Tally / Zoho', 'Excel / Statements', 'PDF Invoices'] }
    ]
  },
  'combined-annual-package': {
    file: 'combined-annual-package.html',
    category: 'GST & Accounting',
    name: 'Combined Annual Package (GST + Books + ITR)',
    shortName: 'Annual Combo',
    desk: 'All-in-One Annual Compliance Desk',
    turnaround: 'Year-Round Dedicated Team',
    govtFeeNote: 'Statutory audit (if applicable) & government/late fees extra at actuals.',
    basePlan: { name: 'Annual Combo (Proprietor / Small Firm)', price: 24999, orig: 34999, desc: '12 months GST returns + annual books close + ITR-3/4.', items: ['12 months GSTR-1 & 3B (≤50 inv/mo)', 'Annual bookkeeping & bank recon', 'Final Balance Sheet & P&L', 'Annual Income Tax Return (ITR-3/4)'] },
    proPlan: { name: 'Annual Combo (LLP / Pvt Ltd)', price: 34999, orig: 49999, desc: 'Full-year GST + bookkeeping + ROC filings + ITR-5/6.', items: ['12 months GST returns (≤50 inv/mo)', 'Year-round books & finalisation', 'Annual ROC (Form 8/11 or AOC-4/MGT-7)', 'ITR-5 / ITR-6 + 1-yr CA advisory'] },
    s1Title: 'Annual All-in-One Scope',
    s1Sub: 'Cover an entire financial year of GST, books, and tax filing in one plan.',
    s1Fields: [
      { id: 'entity', label: 'Entity Type', type: 'select', options: ['Proprietorship / Freelancer', 'Partnership Firm', 'LLP', 'Private Limited Company / OPC'] },
      { id: 'fy', label: 'Financial Year', type: 'select', options: ['FY 2026-27 (Upcoming)', 'FY 2025-26 (Current)', 'Prior Year Catch-Up'] },
      { id: 'turnover', label: 'Expected Annual Turnover', type: 'select', options: ['Under ₹40 Lakh', '₹40 Lakh – ₹1 Crore', '₹1 Crore – ₹2 Crore', 'Above ₹2 Crore (GSTR-9 Check)'] },
      { id: 'invoices', label: 'Avg Monthly GST Invoices', type: 'select', options: ['1–50 Invoices / Mo', '51–150 Invoices / Mo', '151+ Invoices / Mo'] }
    ],
    s2Title: 'Entity Identification',
    s2Sub: 'Used only to assign your year-round Tax2Biz compliance team.',
    s2Fields: [
      { id: 'entityName', label: 'Registered Entity Name', type: 'text', placeholder: 'e.g. Nexora Labs Pvt Ltd', required: true },
      { id: 'gstin', label: 'Primary GSTIN (if registered)', type: 'gstin', placeholder: '15-digit GSTIN' },
      { id: 'pan', label: 'Entity PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'regNo', label: 'CIN / LLPIN (if Company / LLP)', type: 'text', placeholder: 'Optional' }
    ]
  },
  'fssai-registration': {
    file: 'fssai-registration.html',
    category: 'Registrations & Licenses',
    name: 'FSSAI Food License Registration',
    shortName: 'FSSAI',
    desk: 'FoSCoS Food Licensing Desk',
    turnaround: '3–7 Working Days (Basic)',
    govtFeeNote: 'Official FoSCoS govt fee (₹100/yr Basic, ₹2,000–₹5,000/yr State, ₹7,500/yr Central) paid at actuals.',
    basePlan: { name: 'FSSAI Basic Registration (≤₹12L)', price: 999, orig: 1999, desc: 'For home kitchens, cloud kitchens, bakeries & petty food sellers.', items: ['FoSCoS Form A preparation', 'Business activity & KoB mapping', '1-yr to 5-yr validity option', '14-digit FSSAI Certificate PDF'] },
    proPlan: { name: 'FSSAI State / Central License Assist', price: 2999, orig: 4999, desc: 'Complete Form B filing for restaurants, manufacturers & e-commerce.', items: ['Form B drafting & document audit', 'Food Safety Plan (FSMS) guidance', 'Query / inspection response support', 'State (>₹12L) or Central (>₹20 Cr)'] },
    s1Title: 'Food Business Profile',
    s1Sub: 'Tell us your food turnover & business kind to map the right Basic, State or Central license.',
    s1Fields: [
      { id: 'licenseTier', label: 'Expected Annual Food Turnover', type: 'select', options: ['Up to ₹12 Lakh (Basic Registration)', '₹12 Lakh – ₹20 Crore (State License)', 'Above ₹20 Crore / Export (Central License)'] },
      { id: 'kob', label: 'Kind of Business (KoB)', type: 'select', options: ['Cloud Kitchen / Restaurant / Cafe', 'Home Baker / Tiffin / Petty Seller', 'Food Manufacturer / Repacker', 'Retailer / Distributor / Wholesaler', 'E-Commerce / Swiggy / Zomato Seller'] },
      { id: 'validity', label: 'Preferred License Validity', type: 'select', options: ['1 Year', '3 Years', '5 Years (Best Value)'] },
      { id: 'entityType', label: 'Business Entity Type', type: 'select', options: ['Proprietorship / Individual', 'Partnership Firm', 'LLP / Private Limited Company'] }
    ],
    s2Title: 'Applicant & Kitchen KYC',
    s2Sub: 'Used only for FoSCoS portal submission and premises verification.',
    s2Fields: [
      { id: 'entityName', label: 'Food Business / Brand Name', type: 'text', placeholder: 'e.g. SpiceCraft Kitchen', required: true },
      { id: 'pan', label: 'Applicant / Entity PAN', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'pin', label: 'Kitchen / Premises PIN Code', type: 'pin', placeholder: '560001', required: true },
      { id: 'premises', label: 'Premises Ownership Proof', type: 'select', options: ['Rented (Rent Agreement + NOC)', 'Owned (Electricity Bill / Tax Receipt)', 'Home Kitchen (Residential Utility Bill)'] }
    ]
  },
  'trademark-registration': {
    file: 'trademark-registration.html',
    category: 'Trademark & IP',
    name: 'Trademark Registration (TM-A)',
    shortName: 'Trademark',
    desk: 'IP India Trademark Filing Desk',
    turnaround: '24–48 Hours to ™ Number',
    govtFeeNote: 'Official IP India TM-A govt fee: ₹4,500/class (Individual/MSME/Startup) or ₹9,000/class (Company/LLP without MSME) at actuals.',
    basePlan: { name: 'Application Only (TM-A Filing)', price: 1999, orig: 3999, desc: 'Full availability search, Nice class selection & TM-A filing.', items: ['Public IP India conflict search', 'Exact Nice Class (1–45) mapping', 'TM-A drafting & ™ symbol usage', 'Official TM filing receipt'] },
    proPlan: { name: 'Full Service (+ Objection & Hearing)', price: 4999, orig: 7999, desc: 'End-to-end filing plus examination reply & show-cause hearing.', items: ['Everything in Application Only', 'Sec 9 / Sec 11 Objection reply draft', 'Show-cause hearing representation', 'Status tracking to ® registration'] },
    s1Title: 'Brand & Nice Class Details',
    s1Sub: 'Share your brand mark so our IP attorney screens conflicts before filing TM-A.',
    s1Fields: [
      { id: 'markName', label: 'Brand Name / Wordmark', type: 'text', placeholder: 'e.g. Nexora Labs', required: true },
      { id: 'markType', label: 'Trademark Type', type: 'select', options: ['Wordmark (Brand Name Text)', 'Logo / Device Mark', 'Both Wordmark + Logo'] },
      { id: 'applicantType', label: 'Applicant Category (Sets Govt Fee)', type: 'select', options: ['Individual / Sole Proprietor (₹4,500 govt fee)', 'MSME / Udyam or DPIIT Startup (₹4,500 govt fee)', 'Pvt Ltd / LLP without MSME (₹9,000 govt fee)'] },
      { id: 'usageStatus', label: 'Currently Using This Brand?', type: 'select', options: ['Proposed to be Used', 'Already Using (User Affidavit Available)'] }
    ],
    s2Title: 'Applicant KYC & Class Info',
    s2Sub: 'Details required on Form TM-A and Power of Attorney (TM-48).',
    s2Fields: [
      { id: 'entityName', label: 'Legal Owner / Entity Name', type: 'text', placeholder: 'As per PAN / Incorporation Cert', required: true },
      { id: 'pan', label: 'Applicant PAN Card Number', type: 'pan', placeholder: 'ABCPK1234F', required: true },
      { id: 'niceClass', label: 'Product / Service Description (for Class)', type: 'text', placeholder: 'e.g. SaaS software, clothing, cafe', required: true },
      { id: 'hasMsme', label: 'Have Udyam / MSME Certificate?', type: 'select', options: ['Yes — Claim 50% Govt Fee Rebate', 'No — Individual Filing', 'Need MSME Registration First (₹999)'] }
    ]
  }
};

/* ── Product Catalog Overrides (Dec 24, 2026) ───────────────────────────── */
(function () {
  const C = window.T2B_SERVICE_CATALOG;
  if (!C) return;

  // 1. Delete retired services
  [
    'tax-audit-pvt-ltd-bundle',
    'tax-audit-llp-bundle',
    'quarterly-gst-return-filing',
    'quarterly-bookkeeping',
    'combined-monthly-package',
    'combined-quarterly-package'
  ].forEach(k => { delete C[k]; });

  // 2. Quote-only Audit & ROC Changes pages (no pricing, no payment step)
  const quoteSlugs = [
    'tax-audit',
    'pvt-ltd-statutory-audit',
    'llp-statutory-audit',
    'director-change',
    'company-name-change',
    'registered-office-change',
    'llp-partner-change'
  ];
  quoteSlugs.forEach(k => {
    if (!C[k]) return;
    C[k].mode = 'quote';
    C[k].govtFeeNote = 'Custom quotation prepared after scope review. Zero upfront payment required.';
    C[k].basePlan = { name: 'Custom CA/CS Quotation', price: 0, orig: 0, desc: 'Our team reviews your scope and shares a clear written quotation.', items: [] };
    C[k].proPlan = null;
  });

  // 3. Pvt Ltd Annual Compliance: remove second plan (single plan only)
  if (C['pvt-ltd-annual-compliance']) {
    C['pvt-ltd-annual-compliance'].proPlan = null;
  }

  // 4. Monthly GST Return Filing: ₹1,499 base + Books+GST Monthly second plan
  if (C['monthly-gst-return-filing']) {
    C['monthly-gst-return-filing'].govtFeeNote = 'Professional fee + GST extra where applicable. Tax liability, interest or late fees are client-funded.';
    C['monthly-gst-return-filing'].basePlan = {
      name: 'Monthly GST Filing',
      price: 1499,
      orig: 2499,
      desc: 'Timely monthly GSTR-1 & GSTR-3B filing with GSTR-2B ITC check.',
      items: ['GSTR-1 filing (by 11th)', 'GSTR-3B filing (by 20th)', 'GSTR-2B vs purchase check', 'Monthly challan summary & ARN']
    };
    C['monthly-gst-return-filing'].proPlan = {
      name: 'Books + GST Filing (Monthly)',
      price: 4499,
      orig: 5999,
      desc: 'Complete monthly bookkeeping, bank reconciliation plus GSTR-1 & GSTR-3B.',
      items: ['Monthly bookkeeping & bank recon', 'GSTR-1 & GSTR-3B filings', 'Detailed GSTR-2B ITC reconciliation', 'Dedicated WhatsApp accountant']
    };
  }

  // 5. Repurpose Combined Package into Monthly Compliance Pack (₹4,499 Small Biz / ₹6,499 Pvt Ltd & LLP)
  if (C['combined-annual-package']) {
    C['combined-annual-package'].name = 'Monthly Business Compliance Pack';
    C['combined-annual-package'].shortName = 'Monthly Pack';
    C['combined-annual-package'].desk = 'Complete Monthly Finance & Compliance Desk';
    C['combined-annual-package'].turnaround = 'Monthly Close + Timely Filings';
    C['combined-annual-package'].govtFeeNote = 'Flat monthly professional fee (+ GST). Government challans, statutory audit & late fees extra at actuals.';
    C['combined-annual-package'].basePlan = {
      name: 'Small Business (Monthly)',
      price: 4499,
      orig: 5999,
      desc: 'For Proprietorships, Freelancers & Partnership Firms — GST, books & tax support.',
      items: ['Monthly GSTR-1 & GSTR-3B filings', 'Monthly bookkeeping & bank recon', 'Monthly P&L & ITC mismatch check', 'Dedicated WhatsApp accountant']
    };
    C['combined-annual-package'].proPlan = {
      name: 'Pvt Ltd & LLP Business (Monthly)',
      price: 6499,
      orig: 8999,
      desc: 'For Pvt Ltd, OPC & LLPs — GST, books, TDS coordination & ROC calendar.',
      items: ['Monthly GSTR-1 & GSTR-3B filings', 'Monthly bookkeeping & MIS reports', 'TDS & ROC due-date tracking', 'Priority Senior CA & CS support']
    };
    C['combined-annual-package'].s1Title = 'Monthly Compliance Scope';
    C['combined-annual-package'].s1Sub = 'Pick your entity type so we assign the right monthly accounting & GST team.';
  }

  // 6. Trademark Registration: ₹1,499 filing / ₹3,999 with objection & legal reply + Udyam reimbursement help
  if (C['trademark-registration']) {
    C['trademark-registration'].govtFeeNote = 'Official IP India TM-A govt fee: ₹4,500/class (Individual / MSME / Startup) or ₹9,000/class (Company / LLP without MSME) at actuals. We help you get the eligible ₹4,500/class govt fee reimbursed / rebated using your Udyam (MSME) certificate.';
    C['trademark-registration'].basePlan = {
      name: 'Trademark Filing (TM-A)',
      price: 1499,
      orig: 2999,
      desc: 'Conflict search, Nice class mapping & TM-A filing (+ govt fees).',
      items: ['IP India availability search', 'Nice Class (1–45) mapping', 'TM-A drafting & ™ number', 'Udyam govt-fee rebate / reimbursement help']
    };
    C['trademark-registration'].proPlan = {
      name: 'Filing + Objection & Legal Reply',
      price: 3999,
      orig: 6999,
      desc: 'Complete TM-A filing plus Sec 9 / Sec 11 objection & legal reply (+ govt fees).',
      items: ['Everything in Trademark Filing', 'Examination objection & legal reply', 'IP attorney drafted submissions', 'Udyam govt-fee rebate / reimbursement help']
    };
  }

  // 7. New DSC & DSC Renewal: ₹2,499 flat incl. USB token, free courier & Same-Day DSC
  ['new-dsc', 'dsc-renewal'].forEach(k => {
    if (!C[k]) return;
    C[k].turnaround = 'Same-Day DSC Issuance';
    C[k].govtFeeNote = 'All-inclusive ₹2,499: Class-3 DSC + FIPS USB Token included, free courier delivery across India (no extra charge), and Same-Day DSC issuance after Video KYC.';
    C[k].basePlan = {
      name: k === 'new-dsc' ? 'New Class-3 DSC + Token' : 'Class-3 DSC Renewal + Token',
      price: 2499,
      orig: 3499,
      desc: 'Same-day Class-3 DSC with USB crypto token & free pan-India courier delivery.',
      items: ['Class-3 Digital Signature (2 Years)', 'USB crypto token included (no extra cost)', 'Free courier delivery across India', 'Same-day issuance after Video KYC']
    };
    C[k].proPlan = null;
  });
})();
