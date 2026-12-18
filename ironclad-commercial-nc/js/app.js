(function () {
  'use strict';

  /* ========================================================================
     1. Commercial Roofing Data Models (Plain-English + Credible Specs)
     ======================================================================== */
  const ASSEMBLY_LAYERS = {
    1: {
      code: 'LAYER 01 // STRUCTURAL ROOF DECK',
      title: 'Corrugated Steel Deck (22-Ga Type B)',
      astm: 'ASTM A653',
      summary:
        'Structural galvanized steel deck spanning bar joists across your warehouse or building frame. Provides rigid support and strong pullout grip for roof fasteners.',
      thickness: '22-Gauge Steel / 1.5" Rib Depth',
      thermal: 'Structural Support Base',
      uplift: 'FM Class 1 Diaphragm (600+ lb Pullout)',
      attachment: 'Welded or Screwed to Steel Joists',
      qc: 'Inspect deck panels for rust, verify span laps, and perform fastener pullout tests before installing insulation or barriers.'
    },
    2: {
      code: 'LAYER 02 // MOISTURE & AIR BARRIER',
      title: 'Self-Adhered Vapor Barrier',
      astm: 'ASTM E96 / D1970',
      summary:
        'Continuous moisture and air barrier applied over the deck substrate to block warm indoor humidity from condensing inside the roof insulation during winter.',
      thickness: '0.040" (40-Mil Membrane)',
      thermal: '0.03 Perms Moisture Seal',
      uplift: 'Continuous Air-Tight Seal',
      attachment: 'Full-Surface Peel & Stick / 3" Laps',
      qc: 'Weighted-roller compression along every overlap seam plus airtight sealing around roof drains, pipes, and parapet walls.'
    },
    3: {
      code: 'LAYER 03 // R-30 ENERGY INSULATION',
      title: 'Dual-Layer Polyiso Insulation (R-30)',
      astm: 'ASTM C1289',
      summary:
        'Two staggered 2.6-inch layers of high-efficiency rigid foam insulation. Staggering the board joints prevents heat leaks and helps cut summer A/C costs.',
      thickness: '5.20" Total (Two 2.6" Staggered Layers)',
      thermal: 'R-30.0 Continuous Thermal Rating',
      uplift: '20–25 PSI High-Density Foam',
      attachment: 'Mechanically Fastened or Foam-Adhered',
      qc: 'Verify at least 12" joint offset between top and bottom foam layers, tight board fits, and tapered slope saddles around drains.'
    },
    4: {
      code: 'LAYER 04 // HAIL & TRAFFIC SHIELD',
      title: 'High-Density Cover Board (1/2" HD)',
      astm: 'ASTM C1177 / C1289',
      summary:
        'Tough 1/2-inch protective board placed directly under the top membrane to guard against hail impact, dropped tools, and heavy foot traffic near HVAC units.',
      thickness: '0.50" Rigid Protective Core',
      thermal: 'R-2.5 Extra Thermal Buffer',
      uplift: 'Severe Hail & 100+ PSI Impact Rated',
      attachment: '3" Steel Plates + Heavy-Duty Screws',
      qc: 'Confirm fastener plates sit completely flat without crushing board facers, with extra fastener spacing at roof corners and edges.'
    },
    5: {
      code: 'LAYER 05 // TOP WEATHERPROOFING',
      title: '60-Mil Heat-Welded TPO Membrane',
      astm: 'ASTM D6878',
      summary:
        'Heavy-duty reinforced white reflective membrane that reflects summer sun, resists UV breakdown, and uses continuous 1.5-inch robotic heat-welded seams so water cannot penetrate laps.',
      thickness: '0.060" (60-Mil Reinforced)',
      thermal: 'High Cool-Roof Reflectance (SRI 104)',
      uplift: 'FM High-Wind Uplift Certified',
      attachment: '1.5" Robotic Heat-Welded Seam',
      qc: 'Every seam is physically probed by hand plus daily weld-strength test cuts before the manufacturer signs off on your NDL warranty.'
    }
  };

  const SYSTEM_MODELS = {
    tpo60: {
      label: '60-MIL TPO WHITE REFLECTIVE',
      formValue: '60-Mil TPO White Reflective',
      baseLow: 7.45,
      baseHigh: 8.85,
      coolingReductionPct: 0.21,
      warrantyTerm: '20-YEAR NDL',
      warrantySub: 'Full Labor & Material Leak Coverage'
    },
    pvc80: {
      label: '80-MIL PVC CHEMICAL-RESISTANT',
      formValue: '80-Mil PVC Chemical-Resistant',
      baseLow: 9.65,
      baseHigh: 11.45,
      coolingReductionPct: 0.20,
      warrantyTerm: '25-YEAR NDL',
      warrantySub: 'Grease, Chemical & UV Full Leak Coverage'
    },
    silicone: {
      label: 'SILICONE RESTORATION COATING',
      formValue: 'Silicone Restoration Coating',
      baseLow: 3.85,
      baseHigh: 4.75,
      coolingReductionPct: 0.23,
      warrantyTerm: '15-YEAR NDL',
      warrantySub: 'Renewable High-Solids Material & Labor Warranty'
    },
    metal: {
      label: 'STANDING SEAM STRUCTURAL METAL',
      formValue: 'Standing Seam Structural Metal',
      baseLow: 14.50,
      baseHigh: 17.80,
      coolingReductionPct: 0.14,
      warrantyTerm: '30-YR WEATHERTIGHT',
      warrantySub: '30-Yr Weathertight + 35-Yr Finish Coverage'
    }
  };

  const CONDITION_FACTORS = {
    salvageable: {
      prepAdderStd: 0.65,
      prepAdderSilicone: 0.45,
      coolingBonus: 0.0
    },
    aged_epdm: {
      prepAdderStd: 2.15,
      prepAdderSilicone: 1.35,
      coolingBonus: 0.03
    },
    compromised_bur: {
      prepAdderStd: 3.65,
      prepAdderSilicone: 2.95,
      coolingBonus: 0.04
    }
  };

  const ASSET_PLANS = {
    annual: {
      badge: 'BASELINE WARRANTY COMPLIANCE',
      heading: 'Annual Roof Inspection Plan (Fall Pre-Winter)',
      desc: 'One thorough annual audit designed for newer warranted roofs and low-traffic warehouse buildings.',
      rate: '$0.045 / SF / YR',
      min: 'MIN. $1,850 / PROPERTY · 4-HR PRIORITY RESPONSE',
      ctaText: 'Enroll Property in Annual Maintenance Plan',
      formOption: 'Annual Asset Management Plan',
      irScope: 'Targeted infrared thermal scan along roof edges, parapet walls, and HVAC curbs during your annual fall inspection.',
      irTag: '1X CURB & PERIMETER SCAN',
      coreScope: 'Surface moisture meter checks across the roof; patched core sampling quoted only if hidden wet spots are detected.',
      coreTag: 'MOISTURE CHECK (CORES IF NEEDED)',
      drainScope: 'Annual clearing of internal roof drains, scuppers, and strainers plus drain ring bolt checks.',
      drainTag: '1X ANNUAL DRAIN & SCUPPER CLEARING',
      warrantyScope: 'Signed digital photo inspection report saved for your manufacturer warranty file; minor repairs billed at preferred client rates.',
      warrantyTag: 'ANNUAL WARRANTY REPORT ARCHIVED'
    },
    biannual: {
      badge: 'MOST POPULAR FOR NDL WARRANTY PROTECTION',
      heading: 'Bi-Annual Roof Protection Plan (Spring & Fall)',
      desc: 'Two scheduled roof inspections per year plus post-storm checkups across Charlotte, Raleigh, and Southeast facilities.',
      rate: '$0.075 / SF / YR',
      min: 'MIN. $2,950 / PROPERTY · 2-HR EMERGENCY RESPONSE',
      ctaText: 'Enroll Property in Bi-Annual Maintenance Plan',
      formOption: 'Bi-Annual Asset Management Plan',
      irScope: 'Full-roof infrared thermal scans twice a year to spot trapped moisture beneath the membrane before rot or deck rust starts.',
      irTag: '2X FULL-ROOF SCAN + STORM CHECK',
      coreScope: 'Up to 4 roof core samples per year if needed, moisture meter verification, and factory-spec heat-welded watertight patching included.',
      coreTag: '4 DIAGNOSTIC CORES INCLUDED',
      drainScope: 'Spring and Fall removal of leaves and debris from roof drains, scuppers, and gutters to stop heavy ponding water.',
      drainTag: '2X FULL DRAIN & SCUPPER CLEARING',
      warrantyScope: 'Complete photo-logged inspection report for your manufacturer warranty file, plus 50 linear feet/yr of preventive seam patching included.',
      warrantyTag: '50 LF PREVENTIVE WELD INCLUDED'
    }
  };

  /* ========================================================================
     2. Utility Formatters & Field Helpers
     ======================================================================== */
  function formatCurrency(val) {
    return '$' + Math.round(val).toLocaleString('en-US');
  }

  function formatNumber(val) {
    return Math.round(val).toLocaleString('en-US');
  }

  function roundToNearestThousand(val) {
    return Math.round(val / 1000) * 1000;
  }

  function setFieldError(errId, inputEl, message) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = message;
    if (inputEl) {
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
    }
  }

  function clearFieldError(errId, inputEl) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = '';
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
    }
  }

  /* ========================================================================
     3. Mobile Drawer Controller
     ======================================================================== */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const navLinks = document.querySelectorAll('.mobile-nav-link');

    if (!toggleBtn || !drawer || !backdrop || !closeBtn) return null;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });

    return { closeDrawer: closeDrawer };
  }

  /* ========================================================================
     4. FAQ Accordion
     ======================================================================== */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger[aria-controls]');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const panelId = btn.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        panel.hidden = isExpanded;
      });
    });
  }

  /* ========================================================================
     5. Commercial Roof Assembly Cutaway Explorer
     ======================================================================== */
  function initCutawayExplorer() {
    let activeLayer = 5;

    const svgLayers = document.querySelectorAll('.cutaway-layer[data-layer]');
    const calloutNodes = document.querySelectorAll('.callout-node[data-layer]');
    const tabBtns = document.querySelectorAll('.layer-tab[data-layer-btn]');
    const prevBtn = document.getElementById('layer-prev-btn');
    const nextBtn = document.getElementById('layer-next-btn');

    const elCode = document.getElementById('spec-layer-code');
    const elTitle = document.getElementById('spec-layer-title');
    const elAstm = document.getElementById('spec-astm');
    const elSummary = document.getElementById('spec-summary');
    const elThickness = document.getElementById('spec-thickness');
    const elThermal = document.getElementById('spec-thermal');
    const elUplift = document.getElementById('spec-uplift');
    const elAttachment = document.getElementById('spec-attachment');
    const elQc = document.getElementById('spec-qc');
    const elCounter = document.getElementById('spec-counter');

    function setActiveLayer(layerNum) {
      const num = Number(layerNum);
      const spec = ASSEMBLY_LAYERS[num];
      if (!spec) return;

      activeLayer = num;

      svgLayers.forEach(function (node) {
        const isMatch = Number(node.getAttribute('data-layer')) === num;
        node.classList.toggle('is-active', isMatch);
        node.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        const hl = node.querySelector('.layer-highlight');
        if (hl) {
          hl.setAttribute('opacity', isMatch ? '1' : '0');
        }
      });

      calloutNodes.forEach(function (node) {
        const isMatch = Number(node.getAttribute('data-layer')) === num;
        node.classList.toggle('is-active', isMatch);
        const line = node.querySelector('polyline');
        const dot = node.querySelector('circle');
        const box = node.querySelector('rect');
        const texts = node.querySelectorAll('text');
        if (line) {
          line.setAttribute('stroke', isMatch ? '#D97706' : '#475569');
          line.setAttribute('stroke-width', isMatch ? '1.75' : '1.25');
        }
        if (dot) {
          dot.setAttribute('fill', isMatch ? '#D97706' : '#0E1726');
        }
        if (box) {
          box.setAttribute('fill', isMatch ? '#0E1726' : '#FFFFFF');
          box.setAttribute('stroke', isMatch ? '#D97706' : '#0E1726');
        }
        if (texts.length >= 2) {
          texts[0].setAttribute('fill', isMatch ? '#F59E0B' : '#D97706');
          texts[1].setAttribute('fill', isMatch ? '#FFFFFF' : '#0E1726');
        }
      });

      tabBtns.forEach(function (btn) {
        const isMatch = Number(btn.getAttribute('data-layer-btn')) === num;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      if (elCode) elCode.textContent = spec.code;
      if (elTitle) elTitle.textContent = spec.title;
      if (elAstm) elAstm.textContent = spec.astm;
      if (elSummary) elSummary.textContent = spec.summary;
      if (elThickness) elThickness.textContent = spec.thickness;
      if (elThermal) elThermal.textContent = spec.thermal;
      if (elUplift) elUplift.textContent = spec.uplift;
      if (elAttachment) elAttachment.textContent = spec.attachment;
      if (elQc) elQc.textContent = spec.qc;
      if (elCounter) elCounter.textContent = 'LAYER ' + num + ' OF 5';
    }

    function bindInteractiveNode(node, attr) {
      node.addEventListener('click', function () {
        setActiveLayer(node.getAttribute(attr));
      });
      node.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveLayer(node.getAttribute(attr));
        }
      });
    }

    svgLayers.forEach(function (n) { bindInteractiveNode(n, 'data-layer'); });
    calloutNodes.forEach(function (n) { bindInteractiveNode(n, 'data-layer'); });
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActiveLayer(btn.getAttribute('data-layer-btn'));
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        setActiveLayer(activeLayer <= 1 ? 5 : activeLayer - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        setActiveLayer(activeLayer >= 5 ? 1 : activeLayer + 1);
      });
    }

    setActiveLayer(5);
  }

  /* ========================================================================
     6. Commercial System & Energy ROI Estimator
     ======================================================================== */
  function initEstimator(formController) {
    const state = {
      area: 85000,
      condition: 'aged_epdm',
      system: 'tpo60',
      hvac: 'conditioned'
    };

    const slider = document.getElementById('roof-area-slider');
    const areaDisplay = document.getElementById('area-display');
    const presetChips = document.querySelectorAll('.preset-chip[data-area-preset]');
    const conditionSelect = document.getElementById('roof-condition-select');
    const systemOptions = document.querySelectorAll('.system-option[data-system]');
    const hvacBtns = document.querySelectorAll('.seg-btn[data-hvac]');
    const exportBtn = document.getElementById('export-estimate-btn');

    const elSystemTag = document.getElementById('est-system-tag');
    const elBudgetRange = document.getElementById('est-budget-range');
    const elUnitCost = document.getElementById('est-unit-cost');
    const elCoolingSavings = document.getElementById('est-cooling-savings');
    const elCoolingPct = document.getElementById('est-cooling-pct');
    const elWarrantyTerm = document.getElementById('est-warranty-term');
    const elWarrantySub = document.getElementById('est-warranty-sub');
    const elTaxShield = document.getElementById('est-tax-shield');
    const elTaxBasis = document.getElementById('est-tax-basis');
    const elAdvisory = document.getElementById('est-advisory');
    const elAdvisoryText = document.getElementById('est-advisory-text');

    function computeScaleFactor(area) {
      const clamped = Math.max(10000, Math.min(250000, area));
      const ratio = (clamped - 10000) / (250000 - 10000);
      return 1.12 - ratio * 0.25;
    }

    function selectSystem(systemKey) {
      if (!SYSTEM_MODELS[systemKey]) return;
      state.system = systemKey;
      systemOptions.forEach(function (item) {
        const isMatch = item.getAttribute('data-system') === systemKey;
        item.classList.toggle('is-active', isMatch);
        item.setAttribute('aria-checked', isMatch ? 'true' : 'false');
      });
      updateEstimator();
    }

    function updateEstimator() {
      const sys = SYSTEM_MODELS[state.system] || SYSTEM_MODELS.tpo60;
      const cond = CONDITION_FACTORS[state.condition] || CONDITION_FACTORS.aged_epdm;
      const scale = computeScaleFactor(state.area);

      const prepAdder = state.system === 'silicone' ? cond.prepAdderSilicone : cond.prepAdderStd;
      const unitLow = (sys.baseLow + prepAdder) * scale;
      const unitHigh = (sys.baseHigh + prepAdder) * scale;

      const totalLow = roundToNearestThousand(unitLow * state.area);
      const totalHigh = roundToNearestThousand(unitHigh * state.area);
      const midpoint = Math.round((totalLow + totalHigh) / 2);

      const baselineCoolingCostPerSqFt = state.hvac === 'conditioned' ? 0.68 : 0.26;
      const totalCoolingPct = sys.coolingReductionPct + cond.coolingBonus;
      const annualSavings = Math.round(state.area * baselineCoolingCostPerSqFt * totalCoolingPct);

      const sec179Cap = 1250000;
      const deductibleBasis = Math.min(midpoint, sec179Cap);
      const estTaxOffset = Math.round(deductibleBasis * 0.21);

      if (areaDisplay) areaDisplay.textContent = formatNumber(state.area) + ' SQ FT';
      if (elSystemTag) elSystemTag.textContent = sys.label;
      if (elBudgetRange) elBudgetRange.textContent = formatCurrency(totalLow) + ' – ' + formatCurrency(totalHigh);
      if (elUnitCost) elUnitCost.textContent = '$' + unitLow.toFixed(2) + ' – $' + unitHigh.toFixed(2) + ' / SQ FT INSTALLED';
      if (elCoolingSavings) elCoolingSavings.textContent = formatCurrency(annualSavings) + ' / YR';
      if (elCoolingPct) elCoolingPct.textContent = Math.round(totalCoolingPct * 100) + '% SUMMER COOLING LOAD DROP';
      if (elWarrantyTerm) elWarrantyTerm.textContent = sys.warrantyTerm;
      if (elWarrantySub) elWarrantySub.textContent = sys.warrantySub;
      if (elTaxShield) elTaxShield.textContent = formatCurrency(estTaxOffset);

      if (elTaxBasis) {
        if (midpoint > sec179Cap) {
          elTaxBasis.textContent = 'CAPPED AT $1,250,000 YEAR-1 LIMIT (EXCESS DEPRECIATES)';
        } else {
          elTaxBasis.textContent = 'BASED ON ' + formatCurrency(midpoint) + ' MIDPOINT INVESTMENT';
        }
      }

      if (elAdvisory && elAdvisoryText) {
        if (state.system === 'silicone' && state.condition === 'compromised_bur') {
          elAdvisory.hidden = false;
          elAdvisoryText.textContent =
            'Inspection Note: Roofs with widespread trapped moisture cannot be coated directly without replacing wet insulation sections first. A full 60-Mil TPO or 80-Mil PVC tear-off often provides better 20-year value.';
        } else if (state.system === 'silicone' && state.condition === 'aged_epdm') {
          elAdvisory.hidden = false;
          elAdvisoryText.textContent =
            'Inspection Note: Coating an aged rubber or single-ply roof includes seam tape reinforcement, surface wash/primer, and replacing any localized wet spots found on the infrared scan.';
        } else {
          elAdvisory.hidden = true;
        }
      }

      presetChips.forEach(function (chip) {
        const val = Number(chip.getAttribute('data-area-preset'));
        chip.classList.toggle('is-selected', val === state.area);
      });
    }

    if (slider) {
      slider.addEventListener('input', function () {
        state.area = Number(slider.value);
        updateEstimator();
      });
    }

    presetChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const val = Number(chip.getAttribute('data-area-preset'));
        state.area = val;
        if (slider) slider.value = String(val);
        updateEstimator();
      });
    });

    if (conditionSelect) {
      conditionSelect.addEventListener('change', function () {
        state.condition = conditionSelect.value;
        updateEstimator();
      });
    }

    systemOptions.forEach(function (opt) {
      opt.addEventListener('click', function () {
        selectSystem(opt.getAttribute('data-system'));
      });
    });

    hvacBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.hvac = btn.getAttribute('data-hvac');
        hvacBtns.forEach(function (item) {
          const isMatch = item === btn;
          item.classList.toggle('is-active', isMatch);
          item.setAttribute('aria-checked', isMatch ? 'true' : 'false');
        });
        updateEstimator();
      });
    });

    document.querySelectorAll('[data-select-estimator]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sysKey = btn.getAttribute('data-select-estimator');
        selectSystem(sysKey);
        const estSection = document.getElementById('roi-estimator');
        if (estSection) {
          estSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    if (exportBtn && formController) {
      exportBtn.addEventListener('click', function () {
        const sys = SYSTEM_MODELS[state.system] || SYSTEM_MODELS.tpo60;
        const condText = conditionSelect ? conditionSelect.options[conditionSelect.selectedIndex].text : state.condition;
        formController.prefillAndScroll({
          mode: 'audit',
          sqft: state.area,
          system: sys.formValue,
          notes:
            'Estimate Summary — Roof Size: ' +
            formatNumber(state.area) +
            ' SQ FT | Condition: ' +
            condText +
            ' | Preferred System: ' +
            sys.formValue +
            ' | Est. Budget: ' +
            (elBudgetRange ? elBudgetRange.textContent : '')
        });
      });
    }

    updateEstimator();
  }

  /* ========================================================================
     7. Preventative Asset Management Plans Toggle
     ======================================================================== */
  function initAssetPlans(formController) {
    let activePlan = 'biannual';
    const toggleBtns = document.querySelectorAll('.plan-toggle-btn[data-plan]');
    const selectPlanBtn = document.getElementById('select-plan-btn');

    const elBadge = document.getElementById('plan-badge');
    const elHeading = document.getElementById('plan-heading');
    const elDesc = document.getElementById('plan-desc');
    const elRate = document.getElementById('plan-rate');
    const elMin = document.getElementById('plan-min');
    const elScopeIr = document.getElementById('scope-ir');
    const elTagIr = document.getElementById('tag-ir');
    const elScopeCore = document.getElementById('scope-core');
    const elTagCore = document.getElementById('tag-core');
    const elScopeDrain = document.getElementById('scope-drain');
    const elTagDrain = document.getElementById('tag-drain');
    const elScopeWarranty = document.getElementById('scope-warranty');
    const elTagWarranty = document.getElementById('tag-warranty');

    function renderPlan(planKey) {
      const plan = ASSET_PLANS[planKey];
      if (!plan) return;
      activePlan = planKey;

      toggleBtns.forEach(function (btn) {
        const isMatch = btn.getAttribute('data-plan') === planKey;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      if (elBadge) elBadge.textContent = plan.badge;
      if (elHeading) elHeading.textContent = plan.heading;
      if (elDesc) elDesc.textContent = plan.desc;
      if (elRate) elRate.textContent = plan.rate;
      if (elMin) elMin.textContent = plan.min;
      if (elScopeIr) elScopeIr.textContent = plan.irScope;
      if (elTagIr) elTagIr.textContent = plan.irTag;
      if (elScopeCore) elScopeCore.textContent = plan.coreScope;
      if (elTagCore) elTagCore.textContent = plan.coreTag;
      if (elScopeDrain) elScopeDrain.textContent = plan.drainScope;
      if (elTagDrain) elTagDrain.textContent = plan.drainTag;
      if (elScopeWarranty) elScopeWarranty.textContent = plan.warrantyScope;
      if (elTagWarranty) elTagWarranty.textContent = plan.warrantyTag;
      if (selectPlanBtn) selectPlanBtn.textContent = plan.ctaText;
    }

    toggleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderPlan(btn.getAttribute('data-plan'));
      });
    });

    if (selectPlanBtn && formController) {
      selectPlanBtn.addEventListener('click', function () {
        const plan = ASSET_PLANS[activePlan];
        formController.prefillAndScroll({
          mode: 'maintenance',
          system: plan.formOption,
          notes: 'Maintenance Plan Inquiry: ' + plan.heading + ' (' + plan.rate + ').'
        });
      });
    }

    renderPlan('biannual');
  }

  /* ========================================================================
     8. Confirmation Modal Controller + Main Audit Form + Hero Micro-Form
     ======================================================================== */
  function initFormsAndModal(drawerCtrl) {
    const modalBackdrop = document.getElementById('confirmation-backdrop');
    const modalDrawer = document.getElementById('confirmation-drawer');
    const confirmTicketId = document.getElementById('confirm-ticket-id');
    const confirmTitle = document.getElementById('confirm-title');
    const confirmStatusStrip = document.getElementById('confirm-status-strip');
    const confirmSlaMsg = document.getElementById('confirm-sla-message');
    const confirmSummaryList = document.getElementById('confirm-summary-list');
    const confirmCloseBtn = document.getElementById('confirm-close-btn');
    const confirmDoneBtn = document.getElementById('confirm-done-btn');
    const confirmCopyBtn = document.getElementById('confirm-copy-btn');
    const confirmCopyFeedback = document.getElementById('confirm-copy-feedback');

    let lastTicketPlainText = '';
    let lastFocusedElement = null;

    function openConfirmationModal(payload) {
      lastFocusedElement = document.activeElement;
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const ticketCode = 'IC-2026-' + randomNum;
      const isEmergency = payload.mode === 'emergency';

      if (confirmTicketId) confirmTicketId.textContent = 'REFERENCE #' + ticketCode;
      if (confirmTitle) {
        confirmTitle.textContent = isEmergency
          ? '24/7 Emergency Dispatch Queued'
          : 'Commercial Roof Audit Request Received';
      }
      if (confirmStatusStrip) {
        confirmStatusStrip.classList.toggle('is-emergency', isEmergency);
      }
      if (confirmSlaMsg) {
        confirmSlaMsg.textContent = isEmergency
          ? 'Urgent Alert: Regional Duty Superintendent notified. Target arrival within 2 hours.'
          : 'Confirmed: Your regional Ironclad estimator will contact you within 24 business hours to schedule your inspection.';
      }

      if (confirmSummaryList) {
        confirmSummaryList.textContent = '';
        const rows = payload.rows || [];
        const lines = ['IRONCLAD COMMERCIAL ROOFING // ' + ticketCode];
        rows.forEach(function (pair) {
          const rowDiv = document.createElement('div');
          rowDiv.className = 'confirm-summary-row';
          const dt = document.createElement('dt');
          dt.textContent = pair[0];
          const dd = document.createElement('dd');
          dd.textContent = pair[1];
          rowDiv.appendChild(dt);
          rowDiv.appendChild(dd);
          confirmSummaryList.appendChild(rowDiv);
          lines.push(pair[0] + ': ' + pair[1]);
        });
        lastTicketPlainText = lines.join('\n');
      }

      if (confirmCopyFeedback) confirmCopyFeedback.textContent = '';
      if (modalBackdrop) modalBackdrop.hidden = false;
      if (modalDrawer) modalDrawer.hidden = false;
      document.body.classList.add('drawer-open');
      if (confirmCloseBtn) confirmCloseBtn.focus();
    }

    function closeConfirmationModal() {
      if (modalBackdrop) modalBackdrop.hidden = true;
      if (modalDrawer) modalDrawer.hidden = true;
      document.body.classList.remove('drawer-open');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    if (confirmCloseBtn) confirmCloseBtn.addEventListener('click', closeConfirmationModal);
    if (confirmDoneBtn) confirmDoneBtn.addEventListener('click', closeConfirmationModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeConfirmationModal);

    if (confirmCopyBtn) {
      confirmCopyBtn.addEventListener('click', function () {
        if (!lastTicketPlainText) return;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(lastTicketPlainText).then(
            function () {
              if (confirmCopyFeedback) confirmCopyFeedback.textContent = 'Request summary copied to clipboard.';
            },
            function () {
              if (confirmCopyFeedback) confirmCopyFeedback.textContent = 'Copy unavailable in this browser; please save the Reference ID above.';
            }
          );
        } else if (confirmCopyFeedback) {
          confirmCopyFeedback.textContent = 'Copy unavailable in this browser; please save the Reference ID above.';
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalDrawer && !modalDrawer.hidden) {
        closeConfirmationModal();
      }
    });

    /* --- Hero Above-the-Fold Micro-Form --- */
    const heroForm = document.getElementById('hero-audit-form');
    if (heroForm) {
      const hName = document.getElementById('hero-name-company');
      const hPhone = document.getElementById('hero-phone');
      const hSqft = document.getElementById('hero-sqft');
      const hZip = document.getElementById('hero-zip');

      [
        ['err-hero-name', hName],
        ['err-hero-phone', hPhone],
        ['err-hero-sqft', hSqft],
        ['err-hero-zip', hZip]
      ].forEach(function (pair) {
        if (!pair[1]) return;
        pair[1].addEventListener('input', function () {
          clearFieldError(pair[0], pair[1]);
        });
      });

      heroForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;
        let firstBad = null;

        function failHero(errId, el, msg) {
          setFieldError(errId, el, msg);
          valid = false;
          if (!firstBad && el) firstBad = el;
        }

        if (!hName || hName.value.trim().length < 2) {
          failHero('err-hero-name', hName, 'Enter your name and company.');
        } else {
          clearFieldError('err-hero-name', hName);
        }

        const phoneDigits = hPhone ? hPhone.value.replace(/\D/g, '') : '';
        if (phoneDigits.length < 10) {
          failHero('err-hero-phone', hPhone, 'Enter a 10-digit phone number.');
        } else {
          clearFieldError('err-hero-phone', hPhone);
        }

        const sqftNum = hSqft ? Number(hSqft.value) : 0;
        if (!Number.isFinite(sqftNum) || sqftNum < 2500 || sqftNum > 2000000) {
          failHero('err-hero-sqft', hSqft, 'Enter 2,500–2,000,000 SQ FT.');
        } else {
          clearFieldError('err-hero-sqft', hSqft);
        }

        const zipVal = hZip ? hZip.value.trim() : '';
        if (!/^\d{5}(-\d{4})?$/.test(zipVal)) {
          failHero('err-hero-zip', hZip, 'Enter valid 5-digit ZIP.');
        } else {
          clearFieldError('err-hero-zip', hZip);
        }

        if (!valid) {
          if (firstBad) firstBad.focus();
          return;
        }

        openConfirmationModal({
          mode: 'audit',
          rows: [
            ['REQUEST TYPE', 'Free Drone & Infrared Roof Audit'],
            ['CONTACT / COMPANY', hName.value.trim()],
            ['DIRECT PHONE', hPhone.value.trim()],
            ['ROOF SIZE', formatNumber(sqftNum) + ' SQ FT'],
            ['FACILITY ZIP', zipVal],
            ['RESPONSE TIME', 'Estimator callback within 2 business hours']
          ]
        });
      });
    }

    /* --- Full Facility Audit & Dispatch Form --- */
    const form = document.getElementById('facility-dispatch-form');
    if (!form) return null;

    const modeTabs = document.querySelectorAll('.form-mode-tab[data-form-mode]');
    const modeInput = document.getElementById('request-mode-input');
    const modeBanner = document.getElementById('form-mode-banner');
    const modeStatus = document.getElementById('form-mode-status');
    const submitBtn = document.getElementById('form-submit-btn');

    const elFacilityName = document.getElementById('facility-name');
    const elMetro = document.getElementById('metro-corridor');
    const elContactName = document.getElementById('contact-name');
    const elContactEmail = document.getElementById('contact-email');
    const elContactPhone = document.getElementById('contact-phone');
    const elSqft = document.getElementById('facility-sqft');
    const elTargetSystem = document.getElementById('target-system');
    const elSeverityGroup = document.getElementById('emergency-severity-group');
    const elSeverity = document.getElementById('leak-severity');
    const elNotes = document.getElementById('project-notes');
    const elAuth = document.getElementById('access-auth');

    function setFormMode(mode) {
      const normalized = mode === 'emergency' || mode === 'maintenance' ? mode : 'audit';
      if (modeInput) modeInput.value = normalized;

      modeTabs.forEach(function (tab) {
        const isMatch = tab.getAttribute('data-form-mode') === normalized;
        tab.classList.toggle('is-active', isMatch);
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      const isEmergency = normalized === 'emergency';
      if (elSeverityGroup) elSeverityGroup.hidden = !isEmergency;
      if (modeBanner) modeBanner.classList.toggle('is-emergency', isEmergency);

      if (normalized === 'emergency') {
        if (modeStatus) modeStatus.textContent = 'URGENT: 24/7 EMERGENCY LEAK DISPATCH (2-HOUR ON-SITE RESPONSE)';
        if (submitBtn) submitBtn.textContent = 'Dispatch 2-Hour Emergency Crew Now';
        if (elTargetSystem) elTargetSystem.value = 'Emergency Leak Containment';
      } else if (normalized === 'maintenance') {
        if (modeStatus) modeStatus.textContent = 'REQUEST TYPE: PREVENTATIVE MAINTENANCE PLAN ENROLLMENT';
        if (submitBtn) submitBtn.textContent = 'Request Maintenance Plan Proposal';
      } else {
        if (modeStatus) modeStatus.textContent = 'REQUEST TYPE: FREE ROOF AUDIT (SCHEDULED WITHIN 24 HOURS)';
        if (submitBtn) submitBtn.textContent = 'Request Free Commercial Roof Audit';
      }

      clearFieldError('err-leak-severity', elSeverity);
    }

    function validateMainForm() {
      let valid = true;
      let firstInvalid = null;

      function fail(errId, el, msg) {
        setFieldError(errId, el, msg);
        valid = false;
        if (!firstInvalid && el) firstInvalid = el;
      }

      if (!elFacilityName || elFacilityName.value.trim().length < 2) {
        fail('err-facility-name', elFacilityName, 'Enter your facility or business name.');
      } else {
        clearFieldError('err-facility-name', elFacilityName);
      }

      if (!elMetro || !elMetro.value) {
        fail('err-metro-corridor', elMetro, 'Select your metro area.');
      } else {
        clearFieldError('err-metro-corridor', elMetro);
      }

      if (!elContactName || elContactName.value.trim().length < 2) {
        fail('err-contact-name', elContactName, 'Enter your name and role.');
      } else {
        clearFieldError('err-contact-name', elContactName);
      }

      const emailVal = elContactEmail ? elContactEmail.value.trim() : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        fail('err-contact-email', elContactEmail, 'Enter a valid work email address.');
      } else {
        clearFieldError('err-contact-email', elContactEmail);
      }

      const phoneDigits = elContactPhone ? elContactPhone.value.replace(/\D/g, '') : '';
      if (phoneDigits.length < 10) {
        fail('err-contact-phone', elContactPhone, 'Enter a valid 10-digit phone number.');
      } else {
        clearFieldError('err-contact-phone', elContactPhone);
      }

      const sqftVal = elSqft ? Number(elSqft.value) : 0;
      if (!Number.isFinite(sqftVal) || sqftVal < 2500 || sqftVal > 2000000) {
        fail('err-facility-sqft', elSqft, 'Enter roof area between 2,500 and 2,000,000 SQ FT.');
      } else {
        clearFieldError('err-facility-sqft', elSqft);
      }

      const currentMode = modeInput ? modeInput.value : 'audit';
      if (currentMode === 'emergency' && (!elSeverity || !elSeverity.value)) {
        fail('err-leak-severity', elSeverity, 'Select leak urgency level for dispatch routing.');
      } else {
        clearFieldError('err-leak-severity', elSeverity);
      }

      if (!elAuth || !elAuth.checked) {
        fail('err-access-auth', elAuth, 'Authorization confirmation is required before scheduling.');
      } else {
        clearFieldError('err-access-auth', elAuth);
      }

      if (!valid && firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    }

    modeTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFormMode(tab.getAttribute('data-form-mode'));
      });
    });

    [
      ['err-facility-name', elFacilityName],
      ['err-metro-corridor', elMetro],
      ['err-contact-name', elContactName],
      ['err-contact-email', elContactEmail],
      ['err-contact-phone', elContactPhone],
      ['err-facility-sqft', elSqft],
      ['err-leak-severity', elSeverity],
      ['err-access-auth', elAuth]
    ].forEach(function (pair) {
      if (!pair[1]) return;
      const evt = pair[1].tagName === 'SELECT' || pair[1].type === 'checkbox' ? 'change' : 'input';
      pair[1].addEventListener(evt, function () {
        clearFieldError(pair[0], pair[1]);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateMainForm()) return;

      const mode = modeInput ? modeInput.value : 'audit';
      const isEmergency = mode === 'emergency';
      const rows = [
        ['REQUEST TYPE', isEmergency ? '24/7 Emergency Leak Dispatch (2-Hr Response)' : mode === 'maintenance' ? 'Preventative Maintenance Plan Enrollment' : 'Free Commercial Roof Audit'],
        ['PROPERTY', elFacilityName.value.trim()],
        ['METRO AREA', elMetro.value],
        ['CONTACT', elContactName.value.trim() + ' (' + elContactPhone.value.trim() + ')'],
        ['EMAIL', elContactEmail.value.trim()],
        ['ROOF SIZE', formatNumber(Number(elSqft.value)) + ' SQ FT'],
        ['SYSTEM / PLAN', elTargetSystem ? elTargetSystem.value : '']
      ];
      if (isEmergency && elSeverity && elSeverity.value) {
        rows.push(['URGENCY', elSeverity.value]);
      }
      if (elNotes && elNotes.value.trim()) {
        rows.push(['NOTES', elNotes.value.trim()]);
      }

      openConfirmationModal({ mode: mode, rows: rows });
    });

    function prefillAndScroll(opts) {
      if (drawerCtrl && typeof drawerCtrl.closeDrawer === 'function') {
        drawerCtrl.closeDrawer();
      }
      if (opts.mode) setFormMode(opts.mode);
      if (opts.sqft && elSqft) elSqft.value = String(opts.sqft);
      if (opts.system && elTargetSystem) elTargetSystem.value = opts.system;
      if (opts.notes && elNotes) elNotes.value = opts.notes;

      const section = document.getElementById('audit-dispatch');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(function () {
        if (elFacilityName) elFacilityName.focus();
      }, 280);
    }

    document.querySelectorAll('[data-trigger-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.getAttribute('data-trigger-mode');
        const presetSystem = btn.getAttribute('data-preset-system');
        prefillAndScroll({
          mode: mode,
          system: presetSystem || undefined
        });
      });
    });

    setFormMode('audit');

    return {
      setFormMode: setFormMode,
      prefillAndScroll: prefillAndScroll
    };
  }

  /* ========================================================================
     9. Initialize Modules
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    const drawerCtrl = initMobileDrawer();
    initFaqAccordion();
    initCutawayExplorer();
    const formCtrl = initFormsAndModal(drawerCtrl);
    initEstimator(formCtrl);
    initAssetPlans(formCtrl);
  });
})();
