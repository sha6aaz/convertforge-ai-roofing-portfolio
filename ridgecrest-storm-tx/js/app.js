(function () {
  'use strict';

  /* ========================================================================
     SHARED STATE & REFERENCE DATA
     ======================================================================== */

  var CLAIM_STAGES = [
    {
      stepNum: 'STAGE 01 OF 05',
      timeline: 'TIMELINE // DAY 1 (45 MIN ON-SITE)',
      title: 'Free Drone & HAAG Inspection',
      desc: 'Before calling your insurance company, our certified inspector checks your shingles, valleys, gutters, vents, and attic wood decking to verify whether storm damage qualifies for claim coverage.',
      actions: [
        'High-resolution drone photos across every roof slope and ridge',
        'Inspection of gutters, downspouts, roof vents, and window trim for hail dents',
        'Attic moisture, wood decking, and ventilation airflow check'
      ],
      deliverable: 'Timestamped photo inspection folder and a candid repair-or-claim recommendation before any paperwork is filed.',
      standard: 'HAAG Certified Roof Inspection Standard',
      svgKey: 'drone'
    },
    {
      stepNum: 'STAGE 02 OF 05',
      timeline: 'TIMELINE // DAY 1–2 (DOCUMENTATION)',
      title: 'Photo & Chalk Documentation',
      desc: 'Insurance companies verify hail and wind damage using 10x10-foot test squares on every directional side of your home (North, South, East, West). We chalk and photograph each confirmed impact.',
      actions: [
        '10x10-foot roof test squares clearly marked in contractor chalk',
        'Measured hail marks matched against dented metal gutters and vents',
        'Wind-creased and lifted shingle testing backed by clear video proof'
      ],
      deliverable: 'GPS-stamped photo report organized by roof slope for clear insurance claim filing.',
      standard: '10x10-Ft Directional Test Square Standard',
      svgKey: 'chalk'
    },
    {
      stepNum: 'STAGE 03 OF 05',
      timeline: 'TIMELINE // DAYS 4–10 (ADJUSTER SITE VISIT)',
      title: 'On-Site Adjuster Meeting',
      desc: 'You never have to climb a ladder or explain roofing codes on your own. Your dedicated Ridgecrest specialist meets the insurance adjuster at your home to walk every documented slope together.',
      actions: [
        'Walk each chalk-marked test square face-to-face with your adjuster',
        'Show hail dents on chimney flashing, skylights, and gutter trim',
        'Present local Texas city building-code requirements for your roof permit'
      ],
      deliverable: 'Aligned inspection notes ensuring steep-slope work, two-story access, and city code upgrades are included up front.',
      standard: 'Local Texas City Building Code',
      svgKey: 'adjuster'
    },
    {
      stepNum: 'STAGE 04 OF 05',
      timeline: 'TIMELINE // DAYS 10–18 (ESTIMATE REVIEW)',
      title: 'Insurance Estimate Approval',
      desc: 'Once your insurer sends their initial repair summary, our estimating team reviews every line item against exact aerial measurements so missed drip edge, valley metal, or starter strips are added.',
      actions: [
        'Line-by-line insurance estimate review against exact aerial roof measurements',
        'Photo-backed supplement requests for missed drip edge, valley metal, and pipe flashings',
        'Clear breakdown of your first insurance check vs. final recoverable payout'
      ],
      deliverable: 'Complete itemized insurance approval with transparent deductible verification under Texas law (HB 2102).',
      standard: 'Itemized Estimate & TX Insurance Code Ch. 542',
      svgKey: 'estimate'
    },
    {
      stepNum: 'STAGE 05 OF 05',
      timeline: 'TIMELINE // 1–2 INSTALL DAYS + CLOSEOUT',
      title: 'Class 4 Installation & Final Walkthrough',
      desc: 'Our crew protects landscaping with tarps, removes the old roof down to bare wood, replaces any damaged decking, installs your Class 4 hail-rated roof, sweeps your yard 3x with magnets, and delivers your warranty packet.',
      actions: [
        'Tarped driveways and bushes with full bare-wood decking inspection',
        'Class 4 hail-rated roof installation with continuous ridge attic venting',
        'Completion packet + Class 4 certificate for final insurance payout & policy savings'
      ],
      deliverable: 'City building permit sign-off, 50-year manufacturer warranty registration, and Texas insurance discount certificate.',
      standard: 'Class 4 Hail-Rated & City Final Permit Pass',
      svgKey: 'install'
    }
  ];

  var ROOF_SYSTEMS = {
    shingle: {
      code: 'ROOF LAYERS // CLASS 4 SHINGLE',
      title: 'Class 4 Hail-Rated Architectural Shingles',
      subtitle: 'Thick, rubberized impact-resistant asphalt shingles engineered to absorb heavy North Texas hailstones without cracking.',
      impact: 'Class 4 (Highest Rated)',
      wind: '130 MPH',
      warranty: '50-Yr Non-Prorated',
      lifespan: '28–35 Years',
      bestFit: 'Plano, McKinney, and Fort Worth homes needing strong hail protection and fast HOA approval.',
      discountNote: 'Qualifies upon filing your signed Class 4 certificate with Texas insurance carriers for an estimated 15%–28% wind and hail discount (with no metal cosmetic-dent exclusion).',
      layerSummary: 'Roof Layers: Solid Wood Decking -> Breathable Synthetic Underlayment -> Ice & Water Valley Barrier -> Rubberized Class 4 Shingles + Continuous Ridge Attic Vent.',
      tierKey: 'shingle'
    },
    metal: {
      code: 'ROOF LAYERS // 24-GA STANDING SEAM',
      title: '24-Gauge Standing Seam Metal',
      subtitle: 'Hidden-fastener steel panels coated in fade-resistant Kynar 500 finish to withstand decades of Texas sun, extreme wind, and severe storms.',
      impact: 'Class 4 (Highest Rated)',
      wind: '160 MPH',
      warranty: '40-Yr Finish + 50-Yr Panel',
      lifespan: '50–70 Years',
      bestFit: 'Southlake, Westlake, and custom Texas estates focused on 50+ year longevity and summer heat reflection.',
      discountNote: 'Meets top Class 4 hail-resistance standards for Texas insurance discounts. Check with your agent whether your policy applies a cosmetic hail-dent exclusion for metal panels.',
      layerSummary: 'Roof Layers: Solid Wood Decking -> High-Temp Waterproof Membrane -> Concealed Thermal Clips -> 1.75" Mechanically Seamed 24-Gauge Steel Panels.',
      tierKey: 'metal'
    },
    stone: {
      code: 'ROOF LAYERS // STONE-COATED STEEL',
      title: 'Stone-Coated Steel Panels',
      subtitle: 'Rust-resistant steel panels stamped into architectural shingle or tile profiles over raised battens for cooling airflow beneath the roof.',
      impact: 'Class 4 (Highest Rated)',
      wind: '140 MPH',
      warranty: '50-Yr Transferable',
      lifespan: '45–60 Years',
      bestFit: 'Frisco, Flower Mound, and strict HOA neighborhoods wanting traditional architectural looks with steel hail armor.',
      discountNote: 'Pairs Texas Class 4 insurance discount eligibility with a textured stone-granule surface that hides minor hail marks and cuts summer attic heat buildup.',
      layerSummary: 'Roof Layers: Solid Wood Decking -> Synthetic Underlayment -> Raised 2x2 Airflow Battens -> Interlocking Steel Panel with Ceramic Stone Granules.',
      tierKey: 'stone'
    }
  };

  var CALCULATOR_CONFIG = {
    pitchFactors: {
      low: { factor: 1.08, label: 'Gentle (4/12–5/12)' },
      standard: { factor: 1.18, label: 'Standard (6/12–8/12)' },
      steep: { factor: 1.34, label: 'Steep (9/12–12/12)' }
    },
    tiers: {
      shingle: {
        name: 'Class 4 Impact Shingle',
        selectVal: 'Class 4 Hail-Rated Architectural Shingles',
        lowPerSq: 540,
        highPerSq: 650,
        savingsLow: 520,
        savingsHigh: 890
      },
      stone: {
        name: 'Stone-Coated Steel',
        selectVal: 'Stone-Coated Steel Panels',
        lowPerSq: 920,
        highPerSq: 1120,
        savingsLow: 640,
        savingsHigh: 1080
      },
      metal: {
        name: '24-Ga Standing Seam Metal',
        selectVal: '24-Gauge Standing Seam Metal',
        lowPerSq: 1240,
        highPerSq: 1480,
        savingsLow: 680,
        savingsHigh: 1180
      }
    }
  };

  var calcState = {
    sqft: 2600,
    pitch: 'standard',
    tier: 'shingle',
    mode: 'insurance',
    deductible: 4200,
    termMonths: 60,
    apr: 7.99
  };

  /* ========================================================================
     HELPER UTILITIES
     ======================================================================== */

  function clampNumber(val, min, max, fallback) {
    var num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(min, Math.min(max, num));
  }

  function formatCurrency(val) {
    var safeVal = Number.isFinite(val) ? Math.max(0, Math.round(val)) : 0;
    return '$' + safeVal.toLocaleString('en-US');
  }

  function calcMonthlyPayment(principal, annualRatePct, months) {
    if (!Number.isFinite(principal) || principal <= 0 || months <= 0) return 0;
    var r = (annualRatePct / 100) / 12;
    if (r === 0) return Math.round(principal / months);
    var pow = Math.pow(1 + r, months);
    var monthly = principal * ((r * pow) / (pow - 1));
    return Math.round(monthly);
  }

  function smoothScrollTo(selector) {
    var target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function normalizeUsDigits(raw) {
    var digits = raw.replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '1') {
      digits = digits.slice(1);
    }
    return digits.slice(0, 10);
  }

  function formatPhoneField(input) {
    var digits = normalizeUsDigits(input.value);
    if (digits.length >= 7) {
      input.value = '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
    } else if (digits.length >= 4) {
      input.value = '(' + digits.slice(0, 3) + ') ' + digits.slice(3);
    }
  }

  function setInputError(input, errorEl, msg) {
    if (!input || !errorEl) return;
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorEl.id);
      errorEl.textContent = msg;
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      errorEl.textContent = '';
    }
  }

  function validateRule(rule, value) {
    var val = value.trim();
    if (rule === 'name') {
      return val.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).';
    }
    if (rule === 'phone') {
      var digits = normalizeUsDigits(val);
      return digits.length >= 10 ? '' : 'Enter a valid 10-digit North Texas or US phone number.';
    }
    if (rule === 'email') {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(val) ? '' : 'Enter a valid email address for inspection report delivery.';
    }
    if (rule === 'address') {
      return val.length >= 4 ? '' : 'Enter your DFW street address, city, or 5-digit ZIP code.';
    }
    return '';
  }

  /* ========================================================================
     1. MOBILE NAVIGATION DRAWER
     ======================================================================== */

  function initMobileDrawer() {
    var toggleBtn = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');
    var backdrop = document.getElementById('drawerBackdrop');
    var closeBtn = document.getElementById('drawerClose');
    if (!toggleBtn || !drawer || !backdrop || !closeBtn) return;

    var drawerLinks = drawer.querySelectorAll('a');

    function openDrawer() {
      backdrop.hidden = false;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });

    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', closeDrawer);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  /* ========================================================================
     HERO STORM ZONE QUICK-PREFILL PILLS
     ======================================================================== */

  function initHeroZonePills() {
    var pills = document.querySelectorAll('.zone-pill');
    var quickZip = document.getElementById('heroQuickZip');
    var quickName = document.getElementById('heroQuickName');
    var fullAddr = document.getElementById('propertyAddress');
    if (!pills.length || !quickZip) return;

    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener('click', function () {
        var zone = this.getAttribute('data-zone');
        quickZip.value = zone;
        quickZip.dispatchEvent(new Event('input'));
        if (fullAddr) {
          fullAddr.value = zone;
          fullAddr.dispatchEvent(new Event('input'));
        }
        if (quickName && !quickName.value.trim()) {
          quickName.focus();
        }
      });
    }
  }

  /* ========================================================================
     3. INTERACTIVE HAIL & WIND CLAIM WALKTHROUGH
     ======================================================================== */

  function buildClaimStageSvg(svgKey) {
    var gridPattern =
      '<defs><pattern id="claimGrid" width="18" height="18" patternUnits="userSpaceOnUse">' +
      '<path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E5DFD3" stroke-opacity="0.08" stroke-width="0.75"/>' +
      '</pattern></defs><rect width="420" height="300" fill="#16221F"/><rect width="420" height="300" fill="url(#claimGrid)"/>';

    if (svgKey === 'drone') {
      return (
        '<svg viewBox="0 0 420 300" role="img" aria-label="Drone roof survey diagram">' +
        gridPattern +
        '<polygon points="60,230 210,125 360,230" fill="#23342F" stroke="#E5DFD3" stroke-width="1.5"/>' +
        '<line x1="210" y1="125" x2="210" y2="230" stroke="#E5DFD3" stroke-opacity="0.3" stroke-dasharray="3 3"/>' +
        '<path d="M 130 68 L 290 68" stroke="#E5DFD3" stroke-width="1.5"/>' +
        '<rect x="190" y="58" width="40" height="18" rx="2" fill="#B8522E" stroke="#F5F2EC" stroke-width="1.2"/>' +
        '<ellipse cx="135" cy="62" rx="22" ry="4" fill="none" stroke="#E5DFD3" stroke-width="1.2"/>' +
        '<ellipse cx="285" cy="62" rx="22" ry="4" fill="none" stroke="#E5DFD3" stroke-width="1.2"/>' +
        '<polygon points="210,76 145,195 275,195" fill="#B8522E" fill-opacity="0.16" stroke="#B8522E" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="210" y="264" fill="#F5F2EC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">DRONE ROOF SURVEY // FULL SLOPE CAPTURE</text>' +
        '</svg>'
      );
    }

    if (svgKey === 'chalk') {
      return (
        '<svg viewBox="0 0 420 300" role="img" aria-label="10 by 10 foot chalk hail test square diagram">' +
        gridPattern +
        '<rect x="95" y="45" width="230" height="190" fill="#23342F" stroke="#EAB308" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<line x1="95" y1="92" x2="325" y2="92" stroke="#E5DFD3" stroke-opacity="0.2"/>' +
        '<line x1="95" y1="140" x2="325" y2="140" stroke="#E5DFD3" stroke-opacity="0.2"/>' +
        '<line x1="95" y1="188" x2="325" y2="188" stroke="#E5DFD3" stroke-opacity="0.2"/>' +
        '<g fill="none" stroke="#EAB308" stroke-width="1.8">' +
        '<circle cx="132" cy="72" r="8"/><circle cx="188" cy="84" r="9"/><circle cx="258" cy="68" r="7"/>' +
        '<circle cx="145" cy="122" r="9"/><circle cx="218" cy="116" r="8"/><circle cx="288" cy="128" r="9"/>' +
        '<circle cx="128" cy="166" r="7"/><circle cx="204" cy="172" r="9"/><circle cx="268" cy="162" r="8"/>' +
        '<circle cx="176" cy="210" r="8"/><circle cx="242" cy="212" r="9"/>' +
        '</g>' +
        '<rect x="112" y="250" width="196" height="26" fill="#181816" stroke="#EAB308" stroke-width="1"/>' +
        '<text x="210" y="267" fill="#EAB308" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">10x10 TEST SQUARE // 11 HAIL HITS</text>' +
        '</svg>'
      );
    }

    if (svgKey === 'adjuster') {
      return (
        '<svg viewBox="0 0 420 300" role="img" aria-label="On-site insurance adjuster roof inspection diagram">' +
        gridPattern +
        '<polygon points="45,220 210,95 375,220" fill="#23342F" stroke="#E5DFD3" stroke-width="1.5"/>' +
        '<rect x="112" y="130" width="66" height="50" fill="none" stroke="#EAB308" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<rect x="242" y="130" width="66" height="50" fill="none" stroke="#B8522E" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="145" cy="155" r="5" fill="#EAB308"/>' +
        '<circle cx="275" cy="155" r="5" fill="#B8522E"/>' +
        '<line x1="145" y1="155" x2="145" y2="85" stroke="#EAB308" stroke-width="1"/>' +
        '<text x="145" y="76" fill="#EAB308" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">CHALK HAIL PROOF</text>' +
        '<line x1="275" y1="155" x2="275" y2="85" stroke="#B8522E" stroke-width="1"/>' +
        '<text x="275" y="76" fill="#F2AC91" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">DENTED VENTS &amp; TRIM</text>' +
        '<text x="210" y="264" fill="#F5F2EC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">ON-SITE INSURANCE ADJUSTER WALKTHROUGH</text>' +
        '</svg>'
      );
    }

    if (svgKey === 'estimate') {
      return (
        '<svg viewBox="0 0 420 300" role="img" aria-label="Insurance estimate review checklist diagram">' +
        gridPattern +
        '<rect x="55" y="38" width="310" height="210" fill="#1E2D29" stroke="#E5DFD3" stroke-opacity="0.45" stroke-width="1.2"/>' +
        '<rect x="55" y="38" width="310" height="30" fill="#B8522E"/>' +
        '<text x="72" y="57" fill="#F5F2EC" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">INSURANCE ESTIMATE AUDIT // TX CODE</text>' +
        '<g font-family="JetBrains Mono, monospace" font-size="9.5" fill="#F5F2EC">' +
        '<text x="72" y="96">01. METAL DRIP EDGE // CITY CODE</text><text x="348" y="96" fill="#E38B6A" text-anchor="end">APPROVED</text>' +
        '<line x1="72" y1="108" x2="348" y2="108" stroke="#E5DFD3" stroke-opacity="0.16"/>' +
        '<text x="72" y="130">02. STARTER SHINGLE STRIP</text><text x="348" y="130" fill="#E38B6A" text-anchor="end">APPROVED</text>' +
        '<line x1="72" y1="142" x2="348" y2="142" stroke="#E5DFD3" stroke-opacity="0.16"/>' +
        '<text x="72" y="164">03. VALLEY WATER SHIELD</text><text x="348" y="164" fill="#E38B6A" text-anchor="end">APPROVED</text>' +
        '<line x1="72" y1="176" x2="348" y2="176" stroke="#E5DFD3" stroke-opacity="0.16"/>' +
        '<text x="72" y="198">04. STEEP / 2-STORY ACCESS</text><text x="348" y="198" fill="#E38B6A" text-anchor="end">APPROVED</text>' +
        '<line x1="72" y1="210" x2="348" y2="210" stroke="#E5DFD3" stroke-opacity="0.16"/>' +
        '<text x="72" y="232">05. RIDGE ATTIC VENTING</text><text x="348" y="232" fill="#E38B6A" text-anchor="end">APPROVED</text>' +
        '</g>' +
        '<text x="210" y="276" fill="#E5DFD3" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">FULL CARRIER LINE-ITEM RECONCILIATION</text>' +
        '</svg>'
      );
    }

    return (
      '<svg viewBox="0 0 420 300" role="img" aria-label="Class 4 installation and Texas discount certificate closeout diagram">' +
      gridPattern +
      '<polygon points="55,215 210,105 365,215" fill="#2A3C37" stroke="#F5F2EC" stroke-width="1.6"/>' +
      '<rect x="195" y="99" width="30" height="8" fill="#B8522E"/>' +
      '<path d="M 185 156 L 204 175 L 238 138" fill="none" stroke="#B8522E" stroke-width="4" stroke-linecap="square"/>' +
      '<circle cx="210" cy="158" r="36" fill="none" stroke="#F5F2EC" stroke-width="1.5"/>' +
      '<rect x="82" y="238" width="256" height="32" fill="#1E2D29" stroke="#B8522E" stroke-width="1.2"/>' +
      '<text x="210" y="258" fill="#F5F2EC" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="middle">CLASS 4 HAIL-RATED + TX DISCOUNT CERT</text>' +
      '</svg>'
    );
  }

  function initClaimWalkthrough() {
    var tabs = document.querySelectorAll('.claim-step');
    var panel = document.getElementById('claim-panel');
    var stageTag = document.getElementById('claimStageTag');
    var timeline = document.getElementById('claimTimeline');
    var title = document.getElementById('claimTitle');
    var desc = document.getElementById('claimDesc');
    var list = document.getElementById('claimRidgecrestList');
    var deliverable = document.getElementById('claimHomeownerNote');
    var standard = document.getElementById('claimStandard');
    var visual = document.getElementById('claimVisualContainer');
    var prevBtn = document.getElementById('claimPrevBtn');
    var nextBtn = document.getElementById('claimNextBtn');

    if (!tabs.length || !panel) return;

    var currentIndex = 0;

    function renderStep(index) {
      currentIndex = Math.max(0, Math.min(CLAIM_STAGES.length - 1, index));
      var data = CLAIM_STAGES[currentIndex];

      for (var i = 0; i < tabs.length; i++) {
        var active = i === currentIndex;
        tabs[i].classList.toggle('is-active', active);
        tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
      }

      panel.setAttribute('aria-labelledby', 'claim-tab-' + currentIndex);
      stageTag.textContent = data.stepNum;
      timeline.textContent = data.timeline;
      title.textContent = data.title;
      desc.textContent = data.desc;
      deliverable.textContent = data.deliverable;
      standard.textContent = data.standard;

      list.innerHTML = '';
      for (var j = 0; j < data.actions.length; j++) {
        var li = document.createElement('li');
        li.textContent = data.actions[j];
        list.appendChild(li);
      }

      visual.innerHTML = buildClaimStageSvg(data.svgKey);
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === CLAIM_STAGES.length - 1;
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        renderStep(parseInt(this.getAttribute('data-step'), 10));
      });
    }

    prevBtn.addEventListener('click', function () {
      renderStep(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function () {
      renderStep(currentIndex + 1);
    });

    renderStep(0);
  }

  /* ========================================================================
     4. INTERACTIVE ROOF SYSTEM COMPARISON STUDIO
     ======================================================================== */

  function buildCrossSectionSvg(key) {
    var baseDefs =
      '<defs>' +
      '<pattern id="woodHatch" width="8" height="8" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">' +
      '<line x1="0" y1="0" x2="0" y2="8" stroke="#E5DFD3" stroke-opacity="0.22" stroke-width="1"/>' +
      '</pattern></defs>';

    if (key === 'shingle') {
      return (
        '<svg viewBox="0 0 460 280" role="img" aria-label="Class 4 shingle roof layer cross-section">' +
        baseDefs +
        '<rect width="460" height="280" fill="#16221F"/>' +
        '<polygon points="30,235 420,105 420,145 30,275" fill="url(#woodHatch)" stroke="#E5DFD3" stroke-opacity="0.45" stroke-width="1.2"/>' +
        '<polygon points="24,218 424,84 428,97 28,231" fill="#8C7A5B" fill-opacity="0.55" stroke="#E5DFD3" stroke-width="1"/>' +
        '<polygon points="22,212 424,78 426,84 24,218" fill="#46635B" stroke="#E5DFD3" stroke-opacity="0.7" stroke-width="0.9"/>' +
        '<polygon points="22,212 140,173 142,179 24,218" fill="#B8522E"/>' +
        '<polygon points="18,205 128,168 131,176 21,212" fill="#2F3F3A" stroke="#F5F2EC" stroke-width="1"/>' +
        '<polygon points="116,172 238,131 241,139 119,180" fill="#283732" stroke="#F5F2EC" stroke-width="1"/>' +
        '<polygon points="226,135 348,94 351,102 229,143" fill="#2F3F3A" stroke="#F5F2EC" stroke-width="1"/>' +
        '<polygon points="336,98 426,68 429,76 339,106" fill="#283732" stroke="#F5F2EC" stroke-width="1"/>' +
        '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#F5F2EC">' +
        '<text x="26" y="42" fill="#E38B6A">01 // THICK CLASS 4 HAIL-RATED SHINGLE</text>' +
        '<line x1="168" y1="48" x2="210" y2="132" stroke="#E38B6A" stroke-width="1"/>' +
        '<text x="26" y="66">02 // SYNTHETIC + WATERPROOF BARRIER</text>' +
        '<line x1="120" y1="74" x2="88" y2="190" stroke="#E5DFD3" stroke-opacity="0.6" stroke-width="1"/>' +
        '<text x="242" y="248">03 // SOLID WOOD DECKING &amp; RAFTERS</text>' +
        '<line x1="238" y1="244" x2="210" y2="192" stroke="#E5DFD3" stroke-opacity="0.6" stroke-width="1"/>' +
        '</g></svg>'
      );
    }

    if (key === 'metal') {
      return (
        '<svg viewBox="0 0 460 280" role="img" aria-label="24-Gauge Standing Seam Metal roof cross-section">' +
        baseDefs +
        '<rect width="460" height="280" fill="#16221F"/>' +
        '<polygon points="30,235 420,105 420,145 30,275" fill="url(#woodHatch)" stroke="#E5DFD3" stroke-opacity="0.45" stroke-width="1.2"/>' +
        '<polygon points="24,218 424,84 428,97 28,231" fill="#8C7A5B" fill-opacity="0.55" stroke="#E5DFD3" stroke-width="1"/>' +
        '<polygon points="22,211 424,77 426,84 24,218" fill="#B8522E" stroke="#F5F2EC" stroke-width="0.8"/>' +
        '<polygon points="20,206 424,71 426,77 22,212" fill="#3B4E48" stroke="#F5F2EC" stroke-width="1.1"/>' +
        '<path d="M 105 178 L 105 148 L 114 145 L 114 175" fill="#526962" stroke="#F5F2EC" stroke-width="1.2"/>' +
        '<path d="M 225 138 L 225 108 L 234 105 L 234 135" fill="#526962" stroke="#F5F2EC" stroke-width="1.2"/>' +
        '<path d="M 345 98 L 345 68 L 354 65 L 354 95" fill="#526962" stroke="#F5F2EC" stroke-width="1.2"/>' +
        '<rect x="108" y="169" width="8" height="9" fill="#B8522E"/>' +
        '<rect x="228" y="129" width="8" height="9" fill="#B8522E"/>' +
        '<rect x="348" y="89" width="8" height="9" fill="#B8522E"/>' +
        '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#F5F2EC">' +
        '<text x="24" y="42" fill="#E38B6A">01 // 1.75" STANDING SEAM (24-GA STEEL)</text>' +
        '<line x1="185" y1="48" x2="225" y2="112" stroke="#E38B6A" stroke-width="1"/>' +
        '<text x="24" y="66">02 // HIDDEN EXPANSION FASTENER CLIP</text>' +
        '<line x1="108" y1="74" x2="112" y2="168" stroke="#E5DFD3" stroke-opacity="0.6" stroke-width="1"/>' +
        '<text x="216" y="248">03 // HIGH-TEMP WATERPROOF BARRIER</text>' +
        '<line x1="212" y1="244" x2="180" y2="164" stroke="#B8522E" stroke-width="1.2"/>' +
        '</g></svg>'
      );
    }

    return (
      '<svg viewBox="0 0 460 280" role="img" aria-label="Stone-coated steel batten roof cross-section">' +
      baseDefs +
      '<rect width="460" height="280" fill="#16221F"/>' +
      '<polygon points="30,235 420,105 420,145 30,275" fill="url(#woodHatch)" stroke="#E5DFD3" stroke-opacity="0.45" stroke-width="1.2"/>' +
      '<polygon points="24,218 424,84 428,97 28,231" fill="#8C7A5B" fill-opacity="0.55" stroke="#E5DFD3" stroke-width="1"/>' +
      '<polygon points="22,212 424,78 426,84 24,218" fill="#46635B" stroke="#E5DFD3" stroke-opacity="0.7" stroke-width="0.9"/>' +
      '<rect x="76" y="182" width="16" height="12" transform="rotate(-18 76 182)" fill="#B8522E" stroke="#F5F2EC" stroke-width="0.9"/>' +
      '<rect x="184" y="146" width="16" height="12" transform="rotate(-18 184 146)" fill="#B8522E" stroke="#F5F2EC" stroke-width="0.9"/>' +
      '<rect x="292" y="110" width="16" height="12" transform="rotate(-18 292 110)" fill="#B8522E" stroke="#F5F2EC" stroke-width="0.9"/>' +
      '<path d="M 24 202 L 74 176 L 94 178 L 182 140 L 202 142 L 290 104 L 310 106 L 420 64" fill="none" stroke="#F5F2EC" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M 24 202 L 74 176 L 94 178 L 182 140 L 202 142 L 290 104 L 310 106 L 420 64" fill="none" stroke="#B8522E" stroke-width="1.5" stroke-dasharray="3 4"/>' +
      '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#F5F2EC">' +
      '<text x="24" y="42" fill="#E38B6A">01 // STEEL + STONE GRANULE PANEL</text>' +
      '<line x1="210" y1="48" x2="245" y2="120" stroke="#E38B6A" stroke-width="1"/>' +
      '<text x="24" y="66">02 // RAISED 2x2 AIRFLOW BATTEN GRID</text>' +
      '<line x1="168" y1="74" x2="188" y2="146" stroke="#E5DFD3" stroke-opacity="0.6" stroke-width="1"/>' +
      '<text x="224" y="248">03 // COOLING UNDER-PANEL AIR GAP</text>' +
      '<line x1="220" y1="244" x2="138" y2="174" stroke="#E5DFD3" stroke-opacity="0.6" stroke-width="1"/>' +
      '</g></svg>'
    );
  }

  function initRoofComparison(onSelectTierForCalc) {
    var tabs = document.querySelectorAll('.studio-tab');
    var panel = document.getElementById('studioPanel');
    var drawingCode = document.getElementById('sysDrawingCode');
    var svgWrap = document.getElementById('sysCrossSectionSvg');
    var layerSummary = document.getElementById('sysLayerSummary');
    var title = document.getElementById('sysTitle');
    var subtitle = document.getElementById('sysSubtitle');
    var impact = document.getElementById('sysImpact');
    var wind = document.getElementById('sysWind');
    var warranty = document.getElementById('sysWarranty');
    var lifespan = document.getElementById('sysLifespan');
    var discountNote = document.getElementById('sysDiscountNote');
    var bestFit = document.getElementById('sysBestFit');
    var applyBtn = document.getElementById('applyToCalcBtn');

    if (!tabs.length || !panel) return;

    var activeSystemKey = 'shingle';

    function renderSystem(key) {
      var sys = ROOF_SYSTEMS[key];
      if (!sys) return;
      activeSystemKey = key;

      for (var i = 0; i < tabs.length; i++) {
        var isMatch = tabs[i].getAttribute('data-system') === key;
        tabs[i].classList.toggle('is-active', isMatch);
        tabs[i].setAttribute('aria-selected', isMatch ? 'true' : 'false');
      }

      panel.setAttribute('aria-labelledby', 'sys-tab-' + key);
      drawingCode.textContent = sys.code;
      svgWrap.innerHTML = buildCrossSectionSvg(key);
      layerSummary.textContent = sys.layerSummary;
      title.textContent = sys.title;
      subtitle.textContent = sys.subtitle;
      impact.textContent = sys.impact;
      wind.textContent = sys.wind;
      warranty.textContent = sys.warranty;
      lifespan.textContent = sys.lifespan;
      discountNote.textContent = sys.discountNote;
      bestFit.textContent = sys.bestFit;
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        renderSystem(this.getAttribute('data-system'));
      });
    }

    if (applyBtn && typeof onSelectTierForCalc === 'function') {
      applyBtn.addEventListener('click', function () {
        onSelectTierForCalc(activeSystemKey);
        smoothScrollTo('#calculator');
      });
    }

    renderSystem('shingle');
  }

  /* ========================================================================
     5. BEFORE / AFTER STORM RESTORATION DRAG SLIDER
     ======================================================================== */

  function initBeforeAfterSlider() {
    var frame = document.getElementById('compareFrame');
    var handle = document.getElementById('compareHandle');
    var presets = document.querySelectorAll('.preset-btn');
    if (!frame || !handle) return;

    var currentPos = 50;
    var isDragging = false;

    function setPosition(pct) {
      currentPos = Math.max(4, Math.min(96, pct));
      frame.style.setProperty('--compare-pos', currentPos + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(currentPos)));

      for (var i = 0; i < presets.length; i++) {
        var presetPos = parseFloat(presets[i].getAttribute('data-pos'));
        presets[i].classList.toggle('is-active', Math.abs(presetPos - currentPos) < 3);
      }
    }

    function updateFromClientX(clientX) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setPosition(pct);
    }

    function onWindowPointerMove(e) {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    }

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    }

    frame.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      isDragging = true;
      if (frame.setPointerCapture && e.pointerId !== undefined) {
        try {
          frame.setPointerCapture(e.pointerId);
        } catch (err) {
          // Fallback to window listeners when capture is unavailable
        }
      }
      window.addEventListener('pointermove', onWindowPointerMove);
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
      updateFromClientX(e.clientX);
    });

    handle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPosition(currentPos - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPosition(currentPos + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setPosition(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        setPosition(96);
      }
    });

    for (var i = 0; i < presets.length; i++) {
      presets[i].addEventListener('click', function () {
        setPosition(parseFloat(this.getAttribute('data-pos')));
      });
    }

    setPosition(50);
  }

  /* ========================================================================
     6. INTERACTIVE DFW ESTIMATE & FINANCING CALCULATOR
     ======================================================================== */

  function initEstimator() {
    var sqftSlider = document.getElementById('calcSqft');
    var sqftReadout = document.getElementById('calcSqftReadout');
    var squaresReadout = document.getElementById('calcSquaresReadout');
    var pitchButtons = document.querySelectorAll('[data-pitch]');
    var tierButtons = document.querySelectorAll('[data-tier]');
    var modeButtons = document.querySelectorAll('[data-mode]');
    var deductiblePanel = document.getElementById('deductiblePanel');
    var deductibleSlider = document.getElementById('calcDeductible');
    var deductibleReadout = document.getElementById('calcDeductibleReadout');
    var termPills = document.querySelectorAll('.term-pill');

    var modeBadge = document.getElementById('calcModeBadge');
    var primaryLabel = document.getElementById('calcPrimaryLabel');
    var primaryAmount = document.getElementById('calcPrimaryAmount');
    var primarySub = document.getElementById('calcPrimarySub');
    var totalRangeEl = document.getElementById('calcTotalRange');
    var carrierRow = document.getElementById('ledgerCarrierRow');
    var carrierShareEl = document.getElementById('calcCarrierShare');
    var termLabelEl = document.getElementById('calcTermLabel');
    var monthlyEl = document.getElementById('calcMonthly');
    var savingsEl = document.getElementById('calcAnnualSavings');
    var lockInBtn = document.getElementById('lockInEstimateBtn');

    if (!sqftSlider || !primaryAmount) return function () {};

    function computeAndRender() {
      calcState.sqft = clampNumber(calcState.sqft, 1400, 5500, 2600);
      calcState.deductible = clampNumber(calcState.deductible, 1500, 12000, 4200);

      var pitchMeta = CALCULATOR_CONFIG.pitchFactors[calcState.pitch] || CALCULATOR_CONFIG.pitchFactors.standard;
      var tierMeta = CALCULATOR_CONFIG.tiers[calcState.tier] || CALCULATOR_CONFIG.tiers.shingle;

      var squares = Math.ceil((calcState.sqft * pitchMeta.factor * 1.1) / 100);
      var totalLow = squares * tierMeta.lowPerSq;
      var totalHigh = squares * tierMeta.highPerSq;

      sqftReadout.textContent = calcState.sqft.toLocaleString('en-US') + ' sq ft';
      squaresReadout.textContent = 'EST. ' + squares + ' ROOF SQUARES (INCL. SLOPE + WASTE)';
      deductibleReadout.textContent = formatCurrency(calcState.deductible);

      totalRangeEl.textContent = formatCurrency(totalLow) + ' – ' + formatCurrency(totalHigh);
      savingsEl.textContent = formatCurrency(tierMeta.savingsLow) + ' – ' + formatCurrency(tierMeta.savingsHigh) + ' / yr';
      termLabelEl.textContent = calcState.termMonths + ' mo';

      if (calcState.mode === 'insurance') {
        deductiblePanel.hidden = false;
        carrierRow.hidden = false;
        modeBadge.textContent = 'INSURANCE RESTORATION MODE';
        primaryLabel.textContent = 'ESTIMATED HOMEOWNER OUT-OF-POCKET';

        var baseCarrierLow = squares * 500;
        var baseCarrierHigh = squares * 580;

        var homeownerLow;
        var homeownerHigh;

        if (calcState.tier === 'shingle') {
          homeownerLow = Math.min(totalLow, calcState.deductible);
          homeownerHigh = Math.min(totalHigh, calcState.deductible + squares * 45);
          primarySub.textContent =
            'Covers your ' +
            formatCurrency(calcState.deductible) +
            ' policy deductible plus typical Class 4 hail-rated upgrade (~$45/sq when not already included).';
        } else {
          var upgradeLow = Math.max(0, totalLow - baseCarrierHigh);
          var upgradeHigh = Math.max(0, totalHigh - baseCarrierLow);
          homeownerLow = Math.min(totalLow, calcState.deductible + upgradeLow);
          homeownerHigh = Math.min(totalHigh, calcState.deductible + upgradeHigh);
          primarySub.textContent =
            'Covers your ' +
            formatCurrency(calcState.deductible) +
            ' deductible plus the upgrade cost above insurance-covered shingle replacement for ' +
            tierMeta.name +
            '.';
        }

        var carrierLow = Math.max(0, totalLow - homeownerLow);
        var carrierHigh = Math.max(0, totalHigh - homeownerHigh);
        if (carrierLow > carrierHigh) {
          var tmp = carrierLow;
          carrierLow = carrierHigh;
          carrierHigh = tmp;
        }

        primaryAmount.textContent = formatCurrency(homeownerLow) + ' – ' + formatCurrency(homeownerHigh);
        carrierShareEl.textContent = formatCurrency(carrierLow) + ' – ' + formatCurrency(carrierHigh);

        var mLowIns = calcMonthlyPayment(homeownerLow, calcState.apr, calcState.termMonths);
        var mHighIns = calcMonthlyPayment(homeownerHigh, calcState.apr, calcState.termMonths);
        monthlyEl.textContent = formatCurrency(mLowIns) + ' – ' + formatCurrency(mHighIns) + ' / mo';
      } else {
        deductiblePanel.hidden = true;
        carrierRow.hidden = true;
        modeBadge.textContent = 'DIRECT RETAIL REPLACEMENT';
        primaryLabel.textContent = 'ESTIMATED TURNKEY SYSTEM RANGE';
        primaryAmount.textContent = formatCurrency(totalLow) + ' – ' + formatCurrency(totalHigh);
        primarySub.textContent =
          'Complete tear-off, water-barrier underlayment, metal drip edge, ridge attic venting, and ' +
          tierMeta.name +
          ' installation.';

        var mLowDirect = calcMonthlyPayment(totalLow, calcState.apr, calcState.termMonths);
        var mHighDirect = calcMonthlyPayment(totalHigh, calcState.apr, calcState.termMonths);
        monthlyEl.textContent = formatCurrency(mLowDirect) + ' – ' + formatCurrency(mHighDirect) + ' / mo';
      }
    }

    function setTier(tierKey) {
      if (!CALCULATOR_CONFIG.tiers[tierKey]) return;
      calcState.tier = tierKey;
      for (var i = 0; i < tierButtons.length; i++) {
        var active = tierButtons[i].getAttribute('data-tier') === tierKey;
        tierButtons[i].classList.toggle('is-active', active);
        tierButtons[i].setAttribute('aria-checked', active ? 'true' : 'false');
      }
      computeAndRender();
    }

    sqftSlider.addEventListener('input', function () {
      calcState.sqft = clampNumber(this.value, 1400, 5500, 2600);
      computeAndRender();
    });

    deductibleSlider.addEventListener('input', function () {
      calcState.deductible = clampNumber(this.value, 1500, 12000, 4200);
      computeAndRender();
    });

    for (var i = 0; i < pitchButtons.length; i++) {
      pitchButtons[i].addEventListener('click', function () {
        calcState.pitch = this.getAttribute('data-pitch');
        for (var j = 0; j < pitchButtons.length; j++) {
          var active = pitchButtons[j] === this;
          pitchButtons[j].classList.toggle('is-active', active);
          pitchButtons[j].setAttribute('aria-checked', active ? 'true' : 'false');
        }
        computeAndRender();
      });
    }

    for (var k = 0; k < tierButtons.length; k++) {
      tierButtons[k].addEventListener('click', function () {
        setTier(this.getAttribute('data-tier'));
      });
    }

    for (var m = 0; m < modeButtons.length; m++) {
      modeButtons[m].addEventListener('click', function () {
        calcState.mode = this.getAttribute('data-mode');
        for (var n = 0; n < modeButtons.length; n++) {
          var active = modeButtons[n] === this;
          modeButtons[n].classList.toggle('is-active', active);
          modeButtons[n].setAttribute('aria-selected', active ? 'true' : 'false');
        }
        computeAndRender();
      });
    }

    for (var t = 0; t < termPills.length; t++) {
      termPills[t].addEventListener('click', function () {
        calcState.termMonths = parseInt(this.getAttribute('data-term'), 10);
        calcState.apr = parseFloat(this.getAttribute('data-apr'));
        for (var u = 0; u < termPills.length; u++) {
          var active = termPills[u] === this;
          termPills[u].classList.toggle('is-active', active);
          termPills[u].setAttribute('aria-checked', active ? 'true' : 'false');
        }
        computeAndRender();
      });
    }

    if (lockInBtn) {
      lockInBtn.addEventListener('click', function () {
        var tierMeta = CALCULATOR_CONFIG.tiers[calcState.tier];
        var pitchMeta = CALCULATOR_CONFIG.pitchFactors[calcState.pitch];
        var sysSelect = document.getElementById('systemInterest');
        var srvSelect = document.getElementById('serviceType');
        var notesEl = document.getElementById('stormNotes');
        var nameInput = document.getElementById('fullName');

        if (sysSelect) sysSelect.value = tierMeta.selectVal;
        if (srvSelect) {
          srvSelect.value =
            calcState.mode === 'insurance'
              ? 'Post-Storm Certified Inspection'
              : 'Direct Retail Roof Replacement';
        }
        if (notesEl) {
          notesEl.value =
            'Estimate Inquiry: ' +
            calcState.sqft.toLocaleString('en-US') +
            ' sq ft home, Slope ' +
            pitchMeta.label +
            ', Material: ' +
            tierMeta.name +
            ', Payment: ' +
            (calcState.mode === 'insurance'
              ? 'Insurance Claim (' + formatCurrency(calcState.deductible) + ' deductible)'
              : 'Out-of-Pocket / Financing (' + calcState.termMonths + ' mo)');
        }

        smoothScrollTo('#booking');
        window.setTimeout(function () {
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 450);
      });
    }

    computeAndRender();
    return setTier;
  }

  /* ========================================================================
     7. DFW NEIGHBORHOOD PROOF FILTER & MAP SYNC
     ======================================================================== */

  function initDfwProofFilter() {
    var chips = document.querySelectorAll('.city-chip');
    var nodes = document.querySelectorAll('.map-node');
    var cards = document.querySelectorAll('.project-card');
    if (!chips.length || !cards.length) return;

    function filterCity(city) {
      for (var i = 0; i < chips.length; i++) {
        chips[i].classList.toggle('is-active', chips[i].getAttribute('data-city') === city);
      }

      for (var j = 0; j < nodes.length; j++) {
        var nodeCity = nodes[j].getAttribute('data-city');
        var isNodeActive = city !== 'all' && nodeCity === city;
        nodes[j].classList.toggle('is-active', isNodeActive);
        var circles = nodes[j].querySelectorAll('circle');
        if (circles.length > 1) {
          circles[1].setAttribute('r', isNodeActive ? '8' : (nodeCity === 'plano' ? '7' : '6'));
        }
      }

      for (var k = 0; k < cards.length; k++) {
        var cardCity = cards[k].getAttribute('data-city');
        var show = city === 'all' || cardCity === city;
        cards[k].hidden = !show;
        cards[k].classList.toggle('is-highlighted', city !== 'all' && show);
      }
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        filterCity(this.getAttribute('data-city'));
      });
    }

    for (var j = 0; j < nodes.length; j++) {
      nodes[j].addEventListener('click', function () {
        filterCity(this.getAttribute('data-city'));
      });
      nodes[j].addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          filterCity(this.getAttribute('data-city'));
        }
      });
    }

    filterCity('all');
  }

  /* ========================================================================
     FAQ ACCORDION
     ======================================================================== */

  function initFaqAccordion() {
    var triggers = document.querySelectorAll('.accordion-trigger');
    if (!triggers.length) return;

    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var expanded = this.getAttribute('aria-expanded') === 'true';
        var panelId = this.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        if (!panel) return;

        for (var j = 0; j < triggers.length; j++) {
          var other = triggers[j];
          var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          other.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        }

        if (!expanded) {
          this.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    }
  }

  /* ========================================================================
     SHARED MODAL CONTROLLER & INLINE-VALIDATED BOOKING FORMS
     ======================================================================== */

  function createDispatchModal() {
    var modalBackdrop = document.getElementById('confirmModalBackdrop');
    var modalCloseBtn = document.getElementById('modalCloseBtn');
    var modalDoneBtn = document.getElementById('modalDoneBtn');
    var modalRefCode = document.getElementById('modalRefCode');
    var modalSummary = document.getElementById('modalSummaryDetails');

    if (!modalBackdrop) return null;

    var lastFocusedBeforeModal = null;

    function addSummaryRow(label, value) {
      var row = document.createElement('div');
      row.className = 'modal-summary-row';
      var keyEl = document.createElement('span');
      keyEl.textContent = label;
      var valEl = document.createElement('strong');
      valEl.textContent = value;
      row.appendChild(keyEl);
      row.appendChild(valEl);
      modalSummary.appendChild(row);
    }

    function closeModal() {
      modalBackdrop.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalDoneBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modalBackdrop.hidden) {
        closeModal();
      }
    });

    return {
      open: function (bookingData) {
        lastFocusedBeforeModal = document.activeElement;
        var refNum = 'RC-DFW-' + String(Math.floor(1000 + Math.random() * 9000));
        modalRefCode.textContent = 'REF // ' + refNum;

        modalSummary.innerHTML = '';
        addSummaryRow('Homeowner', bookingData.fullName);
        addSummaryRow('Phone', bookingData.phone);
        addSummaryRow('DFW Location', bookingData.propertyAddress);
        addSummaryRow('Priority', bookingData.serviceType);
        addSummaryRow('Roof System', bookingData.systemInterest);
        addSummaryRow('Arrival Window', bookingData.preferredWindow);

        modalBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        if (modalDoneBtn) modalDoneBtn.focus();
      }
    };
  }

  function wireValidatedForm(formEl, fieldConfigs, modalController, buildPayload) {
    if (!formEl || !modalController) return;

    function validateField(cfg) {
      var msg = validateRule(cfg.rule, cfg.input.value);
      setInputError(cfg.input, cfg.errorEl, msg);
      return msg === '';
    }

    for (var i = 0; i < fieldConfigs.length; i++) {
      (function (cfg) {
        if (!cfg.input) return;

        cfg.input.addEventListener('blur', function () {
          validateField(cfg);
        });

        cfg.input.addEventListener('input', function () {
          if (cfg.rule === 'phone') {
            formatPhoneField(cfg.input);
          }
          if (cfg.input.getAttribute('aria-invalid') === 'true') {
            validateField(cfg);
          }
        });
      })(fieldConfigs[i]);
    }

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = true;
      for (var j = 0; j < fieldConfigs.length; j++) {
        if (!validateField(fieldConfigs[j])) {
          allValid = false;
        }
      }

      if (!allValid) {
        var firstInvalid = formEl.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      modalController.open(buildPayload());
      formEl.reset();
    });
  }

  function initBookingForms() {
    var modalController = createDispatchModal();
    if (!modalController) return;

    var quickForm = document.getElementById('heroQuickForm');
    var qName = document.getElementById('heroQuickName');
    var qPhone = document.getElementById('heroQuickPhone');
    var qZip = document.getElementById('heroQuickZip');
    wireValidatedForm(
      quickForm,
      [
        { input: qName, errorEl: document.getElementById('err-heroQuickName'), rule: 'name' },
        { input: qPhone, errorEl: document.getElementById('err-heroQuickPhone'), rule: 'phone' },
        { input: qZip, errorEl: document.getElementById('err-heroQuickZip'), rule: 'address' }
      ],
      modalController,
      function () {
        return {
          fullName: qName.value.trim(),
          phone: qPhone.value.trim(),
          propertyAddress: qZip.value.trim(),
          serviceType: 'Same-Day Free Storm & Roof Inspection',
          systemInterest: 'Inspect & Recommend On-Site',
          preferredWindow: 'Next Available Dispatch Window'
        };
      }
    );

    var fullForm = document.getElementById('inspectionForm');
    var fName = document.getElementById('fullName');
    var fPhone = document.getElementById('phone');
    var fEmail = document.getElementById('email');
    var fAddr = document.getElementById('propertyAddress');
    wireValidatedForm(
      fullForm,
      [
        { input: fName, errorEl: document.getElementById('err-fullName'), rule: 'name' },
        { input: fPhone, errorEl: document.getElementById('err-phone'), rule: 'phone' },
        { input: fEmail, errorEl: document.getElementById('err-email'), rule: 'email' },
        { input: fAddr, errorEl: document.getElementById('err-propertyAddress'), rule: 'address' }
      ],
      modalController,
      function () {
        return {
          fullName: fName.value.trim(),
          phone: fPhone.value.trim(),
          propertyAddress: fAddr.value.trim(),
          serviceType: document.getElementById('serviceType').value,
          systemInterest: document.getElementById('systemInterest').value,
          preferredWindow: document.getElementById('preferredWindow').value
        };
      }
    );
  }

  /* ========================================================================
     BOOTSTRAP ON DOM READY
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', function () {
    initMobileDrawer();
    initHeroZonePills();
    initClaimWalkthrough();
    var setCalcTier = initEstimator();
    initRoofComparison(setCalcTier);
    initBeforeAfterSlider();
    initDfwProofFilter();
    initFaqAccordion();
    initBookingForms();
  });
})();
