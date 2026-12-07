/* =========================================================================
 * Experiment #14003 | BILL | AC PDP — Full Redesign (VARIANT)
 * Hides the control hero, injects the redesigned hero + logo ribbon,
 * and moves BILL's Console Signup form into a CTA-triggered modal.
 * ========================================================================= */
(function () {
  'use strict';

  /* ===== Config ===== */
  const CONFIG = {
    experiment: '14003',
    debug: false,
    urlMatch: '/for-accountants',          // run only on the AC PDP
    bodyClass: 'spz_14003_v',
    rootAttr: 'data-spz-exp',              // duplicate-guard + teardown hook
    controlHeroSelector: '#formjump',      // control hero (also holds the form)
    insertPosition: 'beforebegin',         // new hero goes directly BEFORE the control hero
    formSelector: '#wf-form-Console-Signup-Small',
    formWrapSelector: '.signup-console',   // wrapper to MOVE (keeps handlers/state)
    modalEmailSelector: '#wf-form-Console-Signup-Small [name="email"]',
    formWaitTimeout: 10000,                // give BILL's form up to ~10s to render
    pollInterval: 100,
    cardAutoScrollMs: 5000,                // card carousel advances one card every 5s
    cardSettleMs: 150,                     // idle time after a scroll before recentering the loop
    // Two-step (slide) modal form — step 1 = name + email/phone, step 2 = the rest
    stepTwoClass: 'spz-step-2',
    stepTwoOpenClass: 'spz-step-2-open',   // added after the slide so nothing is clipped
    stepTwoSlideMs: 500,
    advancedFieldClass: 'spz-advanced-field',
    fieldRowSelector: '.form-field-columns',
    firmOptionsSelector: '.form-options',  // outer group: radios + divider + #form-panel-3
    dividerClass: 'form-line-divider'
  };

  /* ===== Content ===== (all copy / assets — edit here, no logic below needs touching) */
  const IMAGE_BASE = 'https://res.cloudinary.com/spiralyze/image/upload/f_auto/bill/14003/';
  const LOGO_BASE = 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794831159/bill/14003/';

  const CONTENT = {
    heroBg: IMAGE_BASE + 'hero-bg.png',
    eyebrow: 'BILL for accounting firms',
    titleLead: 'Serve more clients. ',
    titleAccent: 'Reduce admin tasks.',
    subhead: 'Manage client payables, receivables, expenses, and more. Track invoices, processed bills, approvals, and reminders. Access product training and certifications to upskill your team and scale.',
    emailPlaceholder: 'Work Email',
    ctaLabel: 'Get Started',
    termsUrl: 'https://www.bill.com/legal/terms-of-service',
    privacyUrl: 'https://www.bill.com/privacy',
    modalTitle: 'Request a demo to get started',
    prevLabel: 'Previous card',
    nextLabel: 'Next card',
    cards: [
      { title: 'Client management', image: IMAGE_BASE + 'image-client_management_1.png', desc: 'Manage expenses, AP, and AR across clients. Easily toggle between accounts. Cut admin tasks.' },
      { title: 'Onboarding', image: IMAGE_BASE + 'image-onboarding_1.png', desc: 'Easily enroll clients into new services. Assign staff, set permissions, and sign docs.' },
      { title: 'Reporting', image: IMAGE_BASE + 'image-reporting_1.png', desc: 'Track invoices, approval times, processed bills, reminders, and more. Speed up close.' },
      { title: 'Education & certification', image: IMAGE_BASE + 'image-education_1.png', desc: 'Access certifications, product training, etc. NASBA accredited. Get growth strategies.' },
      { title: '2-way accounting sync', image: IMAGE_BASE + 'image-accounting_sync_1.png', desc: 'Two-way sync with QuickBooks, Xero, Intacct, NetSuite, Workday, etc.' }
    ],
    logos: [
      { src: LOGO_BASE + 'bdo-logo_1.svg', alt: 'BDO' },
      { src: LOGO_BASE + 'wipfli-logo_1.svg', alt: 'Wipfli' },
      { src: LOGO_BASE + 'cla-logo_1.svg', alt: 'CLA' },
      { src: LOGO_BASE + 'armanino-logo_1.svg', alt: 'Armanino' },
      { src: LOGO_BASE + 'aprio-logo_1.svg', alt: 'Aprio' },
      { src: LOGO_BASE + 'eide_bailly-logo_1.svg', alt: 'Eide Bailly' },
      { src: LOGO_BASE + 'eisneramper-logo_1.svg', alt: 'EisnerAmper' },
      { src: LOGO_BASE + 'withum-logo_1.svg', alt: 'Withum' },
      { src: LOGO_BASE + 'bakertilly-logo_1.svg', alt: 'Baker Tilly' },
      { src: LOGO_BASE + 'rsm-logo_1.svg', alt: 'RSM' }
    ]
  };

  const CLOSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><g><path d="M10.0001 11.0606L4.03039 17.0303L2.96973 15.9696L8.9394 9.99993L2.96974 4.03026L4.0304 2.9696L10.0001 8.93927L15.9697 2.9696L17.0304 4.03026L11.0607 9.99993L17.0304 15.9696L15.9697 17.0303L10.0001 11.0606Z" fill="#584F4B"></path></g></svg>';

  // Carousel arrow carets (white, 32x32).
  const ARROW_BASE = 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1796125362/bill/14003/';
  const ARROW_PREV_ICON = `<img src="${ARROW_BASE}caret-left-20px.svg" alt="" width="32" height="32" draggable="false">`;
  const ARROW_NEXT_ICON = `<img src="${ARROW_BASE}caret-right-20px.svg" alt="" width="32" height="32" draggable="false">`;

  /* ===== Helpers ===== */
  // Namespaced logger — flip CONFIG.debug to trace the full lifecycle in console.
  const log = (...args) => { if (CONFIG.debug) console.log('[SPZ-14003]', ...args); };

  // True only on the AC PDP control URL.
  const isTargetUrl = () => location.pathname.indexOf(CONFIG.urlMatch) !== -1;

  // Already injected? (guards against double runs — matches modal OR hero)
  const alreadyInjected = () => !!document.querySelector('[' + CONFIG.rootAttr + '="' + CONFIG.experiment + '"]');

  // Resolve when `selector` exists; reject after `timeout` (100ms polling).
  const waitForElement = (selector, timeout) => new Promise((resolve, reject) => {
    const found = document.querySelector(selector);
    if (found) { resolve(found); return; }
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const element = document.querySelector(selector);
      if (element) { clearInterval(timer); resolve(element); return; }
      if (Date.now() - startedAt >= timeout) { clearInterval(timer); reject(new Error('timeout')); }
    }, CONFIG.pollInterval);
  });

  /* ===== HTML builders ===== */
  // Hero disclaimer line with linked Terms / Privacy.
  const disclaimerHTML = () => `By continuing, you agree to BILL's <a class="spz-hero-disclaimer-link" href="${CONTENT.termsUrl}" rel="noopener">Terms of Service</a> and acknowledge our <a class="spz-hero-disclaimer-link" href="${CONTENT.privacyUrl}" rel="noopener">Privacy Notice</a>.`;

  // One feature card (non-interactive); duplicates are aria-hidden for the loop.
  const cardHTML = (card, isDuplicate = false) => `
    <article class="spz-features-card"${isDuplicate ? ' aria-hidden="true"' : ''}>
      <img class="spz-features-image" src="${card.image}" alt="${card.title}" draggable="false">
      <div class="spz-features-copy">
        <h3 class="spz-features-title">${card.title}</h3>
        <p class="spz-features-desc">${card.desc}</p>
      </div>
    </article>`;

  // One marquee logo.
  const logoHTML = (logo) => `<img class="spz-logos-item" src="${logo.src}" alt="${logo.alt}" loading="lazy">`;

  // Full redesigned hero section (root wrapper carries data-spz-exp).
  // Cards are rendered THREE times (aria-hidden copy | original | aria-hidden copy) so the
  // carousel always has a full set of cards on both sides and loops in both directions.
  // The arrows sit OUTSIDE .spz-hero-cards so clicking them never starts a drag.
  const heroHTML = () => `
    <section id="formjump" class="spz-hero-section" ${CONFIG.rootAttr}="${CONFIG.experiment}">
      <div class="spz-hero-inner">
        <div class="spz-hero-copy">
          <div class="spz-hero-headline">
            <p class="spz-hero-eyebrow">${CONTENT.eyebrow}</p>
            <h1 class="spz-hero-title">${CONTENT.titleLead}<span class="spz-hero-title-accent">${CONTENT.titleAccent}</span></h1>
          </div>
          <p class="spz-hero-subhead">${CONTENT.subhead}</p>
          <div class="spz-hero-cta-wrap">
            <div class="spz-hero-capture">
              <input type="email" class="spz-hero-email" placeholder="${CONTENT.emailPlaceholder}" aria-label="${CONTENT.emailPlaceholder}">
              <button type="button" class="spz-14003-hero-cta spz14003_hero_cta">${CONTENT.ctaLabel}</button>
            </div>
            <p class="spz-hero-disclaimer">${disclaimerHTML()}</p>
          </div>
        </div>
        <div class="spz-hero-carousel">
          <button type="button" class="spz-hero-arrow spz-hero-arrow-prev" aria-label="${CONTENT.prevLabel}">${ARROW_PREV_ICON}</button>
          <div class="spz-hero-cards">
            ${CONTENT.cards.map((card) => cardHTML(card, true)).join('')}
            ${CONTENT.cards.map((card) => cardHTML(card)).join('')}
            ${CONTENT.cards.map((card) => cardHTML(card, true)).join('')}
          </div>
          <button type="button" class="spz-hero-arrow spz-hero-arrow-next" aria-label="${CONTENT.nextLabel}">${ARROW_NEXT_ICON}</button>
        </div>
      </div>
    </section>`;

  // Scrolling client-logo ribbon (track duplicated for a seamless loop).
  const logosSectionHTML = () => {
    const group = CONTENT.logos.map(logoHTML).join('');
    return `
    <section class="spz-logos-section">
      <div class="spz-logos-marquee">
        <div class="spz-logos-track">
          <div class="spz-logos-group">${group}</div>
          <div class="spz-logos-group" aria-hidden="true">${group}</div>
        </div>
      </div>
    </section>`;
  };

  // Modal shell — BILL's form is appended into .spz-modal-body (never rebuilt).
  // Starts on step 1; the advanced fields stay collapsed until "Get Started".
  const modalHTML = () => `
    <div class="spz-modal spz-step-1" ${CONFIG.rootAttr}="${CONFIG.experiment}" aria-hidden="true">
      <div class="spz-modal-overlay"></div>
      <div class="spz-modal-dialog" role="dialog" aria-modal="true" aria-label="${CONTENT.modalTitle}">
        <button type="button" class="spz-modal-close" data-spz-close aria-label="Close dialog">${CLOSE_ICON}</button>
        <h2 class="spz-modal-title">${CONTENT.modalTitle}</h2>
        <div class="spz-modal-body"></div>
      </div>
    </div>`;

  /* ===== Behavior / wiring ===== */
  // Insert the (hidden) modal shell at the end of <body>.
  const injectModalShell = () => {
    document.body.insertAdjacentHTML('beforeend', modalHTML());
    log('modal shell injected');
  };

  // Remove the modal shell (fail-safe when the form never appears).
  const removeModalShell = () => {
    const modal = document.querySelector('.spz-modal');
    if (modal) modal.remove();
  };

  // MOVE (not clone) BILL's form wrapper into the modal body so handlers survive.
  const moveFormIntoModal = (form) => {
    const wrapper = form.closest(CONFIG.formWrapSelector);
    const body = document.querySelector('.spz-modal-body');
    if (!wrapper || !body) { log('cannot move form — wrapper/body missing'); return false; }
    body.appendChild(wrapper);
    log('form wrapper moved into modal');
    return true;
  };

  // Two-step slide: step 1 collects name + email/phone; the first "Get Started"
  // reveals the remaining fields instead of submitting.
  const setupTwoStepForm = (form) => {
    const modal = document.querySelector('.spz-modal');
    if (!modal) return;

    updatePhonePlaceholder(form);
    wrapFormInputs(form);

    document.querySelector('.spz-modal .button-signup-2').classList.add('spz_14003_v_form_cta');

    // Direct children only: #form-panel-3 sits INSIDE the outer .form-options,
    // so collapsing the outer group covers the radios, divider and product checkboxes.
    const fieldRows = form.querySelectorAll(':scope > ' + CONFIG.fieldRowSelector);
    const firmOptions = form.querySelector(':scope > ' + CONFIG.firmOptionsSelector);
    const divider = firmOptions ? firmOptions.previousElementSibling : null;
    const advancedGroups = [
      fieldRows[2],                                                                // Company Name / Number Of Employees
      divider && divider.classList.contains(CONFIG.dividerClass) ? divider : null, // line above "I'm with a(n):"
      firmOptions                                                                  // radios + product checkboxes
    ].filter(Boolean);

    // Collapse the advanced groups and defer their `required` so step 1 validates clean.
    const deferredRequired = [];
    advancedGroups.forEach((group) => {
      group.classList.add(CONFIG.advancedFieldClass);
      group.querySelectorAll('[required]').forEach((control) => {
        deferredRequired.push(control);
        control.removeAttribute('required');
      });
    });

    let currentStep = 1;

    // Store email validation listeners so we can disable them in step 2
    const emailValidationListeners = new WeakMap();

    // Reveal the advanced groups (CSS slide) and restore validation. `moveFocus` is
    // false for auto-advance so the visitor's cursor is never pulled out of a field.
    const goToStepTwo = (moveFocus = true) => {
      if (currentStep !== 1) return;
      currentStep = 2;

      // Disable custom email validation by removing listeners
      if (emailField) {
        const listeners = emailValidationListeners.get(emailField);
        if (listeners) {
          emailField.removeEventListener('blur', listeners.onBlur);
          emailField.removeEventListener('input', listeners.onInput);
        }
        emailField.classList.remove('spz-email-error');
        const errorMsg = emailField.closest('.spz-input-wrapper')?.querySelector('.spz-error-message');
        if (errorMsg) errorMsg.remove();
      }

      deferredRequired.forEach((control) => control.setAttribute('required', 'required'));
      modal.classList.remove('spz-step-1');
      modal.classList.add(CONFIG.stepTwoClass);
      setTimeout(() => modal.classList.add(CONFIG.stepTwoOpenClass), CONFIG.stepTwoSlideMs);
      const nextField = form.querySelector('[name="name"]');
      if (moveFocus && nextField) nextField.focus({ preventScroll: true });
      log('modal form advanced to step 2', moveFocus ? '(button)' : '(auto)');
    };

    // Email validation: must have @ and period+2chars after @ (e.g., farouk@spiralyze.co)
    const isEmailValid = (email) => {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return pattern.test(email);
    };

    // Auto-advance:
    // - Non-email fields: any character counts (no validation until step 2)
    // - Email field: must match pattern (name@domain.xx)
    // Reveal happens even if individual fields are invalid, as long as conditions are met.
    const stepOneFields = Array.from(fieldRows).slice(0, 2)
      .flatMap((row) => Array.from(row.querySelectorAll('input')));

    const emailField = stepOneFields.find(field => field.classList.contains('spz-email-field'));
    const nonEmailFields = stepOneFields.filter(field => !field.classList.contains('spz-email-field'));

    const stepOneComplete = () => {
      // All non-email fields must have some value (any character counts)
      const nonEmailsFilled = nonEmailFields.length === 0 ||
        nonEmailFields.every((field) => field.value.trim() !== '');

      // Email field must match the custom pattern
      const emailValid = !emailField || isEmailValid(emailField.value.trim());

      return nonEmailsFilled && emailValid;
    };

    const autoAdvance = () => { if (currentStep === 1 && stepOneComplete()) goToStepTwo(false); };

    stepOneFields.forEach((field) => {
      field.addEventListener('input', autoAdvance);
      field.addEventListener('change', autoAdvance);

      // Email field: show error on blur if invalid but has content
      if (field.classList.contains('spz-email-field')) {
        const onBlur = () => {
          const value = field.value.trim();
          const isValid = !value || isEmailValid(value);

          if (!isValid && value.length > 0) {
            field.classList.add('spz-email-error');
            const errorMsg = field.closest('.spz-input-wrapper')?.querySelector('.spz-error-message');
            if (!errorMsg) {
              const error = document.createElement('div');
              error.className = 'spz-error-message';
              error.textContent = 'Valid email required.';
              field.closest('.spz-input-wrapper')?.appendChild(error);
            }
          } else {
            field.classList.remove('spz-email-error');
            const errorMsg = field.closest('.spz-input-wrapper')?.querySelector('.spz-error-message');
            if (errorMsg) errorMsg.remove();
          }
        };

        // Clear error on input
        const onInput = () => {
          field.classList.remove('spz-email-error');
          const errorMsg = field.closest('.spz-input-wrapper')?.querySelector('.spz-error-message');
          if (errorMsg) errorMsg.remove();
        };

        field.addEventListener('blur', onBlur);
        field.addEventListener('input', onInput);

        // Store listeners so we can remove them in step 2
        emailValidationListeners.set(field, { onBlur, onInput });
      }
    });

    autoAdvance(); // values the browser restored before the script ran

    // Step 1 is caught on WINDOW in the capture phase: that is the first stop of every
    // submit (button click, Enter key, requestSubmit), so it doesn't depend on the button
    // element and runs before BILL's handler (form.onsubmit), webflow.js and the
    // conversion trackers (document listeners). The browser has already validated the
    // step-1 fields before this event fires (step-2 `required` is deferred), so an
    // invalid step 1 never gets here. Step 2 falls through to BILL's normal submission.
    const onSubmitCapture = (event) => {
      if (event.target !== form || currentStep !== 1) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      goToStepTwo();
    };
    window.addEventListener('submit', onSubmitCapture, true);
    log('two-step modal form wired');
  };

  // Wrap all input fields (except radio/checkbox) with spz-input-wrapper and add labels.
  const wrapFormInputs = (form) => {
    if (!form) return;
    const inputs = form.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]):not([type="hidden"]):not([type="submit"])');
    inputs.forEach((input) => {
      if (input.closest('.spz-input-wrapper')) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'spz-input-wrapper';

      input.parentNode.insertBefore(wrapper, input);
      wrapper.appendChild(input);

      // Mark email inputs for special validation
      if (input.type === 'email' || input.name === 'email') {
        input.classList.add('spz-email-field');
      }

      const labelText = input.placeholder || input.name || '';
      if (labelText) {
        const label = document.createElement('label');
        label.className = 'spz-input-label';
        label.textContent = labelText;
        wrapper.appendChild(label);
      }
    });
    log('form inputs wrapped with labels');
  };

  // Replace placeholder text "Phone" with "Phone Number" in the form.
  const updatePhonePlaceholder = (form) => {
    if (!form) return;
    const phoneInputs = form.querySelectorAll('input[type="email"], input[type="text"], input[type="tel"], input[type="number"]');
    phoneInputs.forEach((input) => {
      if (input.placeholder === 'Phone') {
        input.placeholder = 'Phone Number';
      }
      // if (input.placeholder === 'Number Of Employees') {
      //   input.placeholder = 'Number of Employees';
      // }
    });
    log('phone placeholder updated');
  };

  // Copy the hero email into the modal form so the typed value carries over.
  const transferEmail = (value) => {
    if (!value) return;
    const target = document.querySelector(CONFIG.modalEmailSelector);
    if (!target) return;
    target.value = value;
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.dispatchEvent(new Event('change', { bubbles: true }));
    log('email transferred to modal form');
  };

  // Open the modal + lock body scroll.
  const openModal = () => {
    const modal = document.querySelector('.spz-modal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('spz-modal-open');
    const firstField = modal.querySelector('input:not([type=hidden]):not([type=checkbox]):not([type=radio])');
    if (firstField) firstField.focus();
    log('modal opened');
  };

  // Close the modal + restore scroll (form stays in the DOM to keep typed values).
  const closeModal = () => {
    const modal = document.querySelector('.spz-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('spz-modal-open');
    log('modal closed');
  };

  // Trap focus within the modal when tabbing.
  const FOCUSABLE = "button, [href], input, select, textarea, [tabindex]";

  const getFocusable = (root) =>
    Array.from(root.querySelectorAll(FOCUSABLE)).filter(
      (el) => el.tabIndex !== -1 && el.offsetWidth > 0 && el.offsetHeight > 0 && !el.disabled && window.getComputedStyle(el).display !== "none" && window.getComputedStyle(el).visibility !== "hidden"
    );

  const trapModalTab = (e) => {
    if (e.key !== "Tab") return;
    const popup = document.querySelector(".spz-modal-dialog");
    if (!popup) return;
    const focusableElements = getFocusable(popup);
    if (!focusableElements.length) {
      e.preventDefault();
      popup.focus();
      return;
    }
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];

    if (document.activeElement === popup || !popup.contains(document.activeElement)) {
      e.preventDefault();
      if (e.shiftKey) lastFocusableElement.focus();
      else firstFocusableElement.focus();
      return;
    }

    if (e.shiftKey) {
      if (document.activeElement === firstFocusableElement) {
        lastFocusableElement.focus();
        e.preventDefault();
      }
    } else if (document.activeElement === lastFocusableElement) {
      firstFocusableElement.focus();
      e.preventDefault();
    }
  };

  // Hero CTA + email field open the modal (prefilling email when present).
  const wireHero = () => {
    const ctaButton = document.querySelector('.spz-14003-hero-cta');
    const emailInput = document.querySelector('.spz-hero-email');
    const openWithEmail = () => { if (emailInput) transferEmail(emailInput.value); openModal(); };
    if (ctaButton) ctaButton.addEventListener('click', openWithEmail);
    if (emailInput) emailInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') { event.preventDefault(); openWithEmail(); }
    });

    // Handle clicks on links with href="#formjump"
    document.querySelectorAll('a[href="#formjump"]').forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        openWithEmail();
      });
    });
  };

  // Close on ✕ button, overlay click, and Esc.
  const wireModal = () => {
    const modal = document.querySelector('.spz-modal');
    if (!modal) return;
    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-spz-close]')) closeModal();
    });
    modal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
      else if (event.key === "Tab") trapModalTab(event);
    });
  };

  // Auto-advancing card carousel that loops infinitely in BOTH directions.
  // Three identical card sets are rendered (A | B | C) and the scroll position is kept
  // inside the middle set (B), so there is always a full set of cards to the left and
  // to the right. Any jump by one set width is invisible because the sets are identical.
  // Steps one card to the right every CONFIG.cardAutoScrollMs, starts the first time the
  // strip enters the viewport, pauses while the mouse hovers the carousel (cards or
  // arrows) and while a card is pressed/held, supports grab-to-scroll with the mouse,
  // and has prev/next arrow buttons.
  const setupCardCarousel = (track) => {
    if (!track) return;
    const originalCount = CONTENT.cards.length; // one card set
    let autoTimer = null;
    let settleTimer = null;
    let isPointerHeld = false;
    let isHovered = false;      // mouse is over the carousel (cards or arrows)
    let hasStarted = false;
    let pointerKind = 'mouse';
    let pressX = 0;
    let pressScroll = 0;

    // Width of one card + the flex gap, and of one full card set.
    const measure = () => {
      const firstCard = track.querySelector('.spz-features-card');
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 0;
      return { step, groupWidth: step * originalCount };
    };

    // Jump without animation, even if the CSS sets scroll-behavior: smooth.
    const jumpTo = (left) => track.scrollTo({ left, behavior: 'instant' });

    // Map any position into the middle set [G, 2G).
    const intoMiddle = (x, G) => G + ((((x - G) % G) + G) % G);

    // Move the scroll position back into the middle set (invisible jump).
    const recenter = () => {
      const { groupWidth } = measure();
      if (groupWidth <= 0) return;
      const target = intoMiddle(track.scrollLeft, groupWidth);
      if (Math.abs(target - track.scrollLeft) > 1) jumpTo(target);
    };

    // Edge guard: if a swipe, wheel or trackpad scroll reaches either end, jump one set
    // back toward the middle so scrolling never stops. Recenter once scrolling settles.
    const onScroll = () => {
      const { groupWidth } = measure();
      if (groupWidth <= 0) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft <= 1) jumpTo(track.scrollLeft + groupWidth);
      else if (track.scrollLeft >= maxScroll - 1) jumpTo(track.scrollLeft - groupWidth);
      clearTimeout(settleTimer);
      if (!isPointerHeld) settleTimer = setTimeout(recenter, CONFIG.cardSettleMs);
    };
    track.addEventListener('scroll', onScroll, { passive: true });

    // Move one card left (-1) or right (+1). Snapping to the nearest card index keeps
    // rapid clicks aligned even if a previous smooth scroll is still in flight.
    const moveCards = (dir) => {
      const { step } = measure();
      if (step <= 0) return;
      recenter();
      const index = Math.round(track.scrollLeft / step);
      track.scrollTo({ left: (index + dir) * step, behavior: 'smooth' });
    };

    // Auto-scroll always advances one card to the right.
    const advanceOneCard = () => moveCards(1);

    // Never (re)start while a card is held or the mouse is hovering the carousel.
    const startAuto = () => {
      if (autoTimer || isPointerHeld || isHovered) return;
      autoTimer = setInterval(advanceOneCard, CONFIG.cardAutoScrollMs);
    };
    const stopAuto = () => { clearInterval(autoTimer); autoTimer = null; };

    // Start in the middle set, and recenter whenever the layout changes
    // (card images loading, viewport resize, breakpoint change).
    recenter();
    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(() => { if (!isPointerHeld) recenter(); });
      resizeObserver.observe(track);
      const firstCard = track.querySelector('.spz-features-card');
      if (firstCard) resizeObserver.observe(firstCard);
    } else {
      window.addEventListener('resize', recenter);
    }
    window.addEventListener('load', recenter);

    // Begin auto-scrolling the first time the strip scrolls into view.
    const startOnView = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasStarted) { hasStarted = true; recenter(); startAuto(); }
      });
    }, { threshold: 0.25 });
    startOnView.observe(track);

    // Arrows: step one card, then restart the auto-scroll timer so it doesn't
    // jump again right after a click (startAuto stays paused while hovered).
    const carousel = track.closest('.spz-hero-carousel');
    const onArrow = (dir) => () => {
      moveCards(dir);
      stopAuto();
      if (hasStarted) startAuto();
    };
    if (carousel) {
      const prevButton = carousel.querySelector('.spz-hero-arrow-prev');
      const nextButton = carousel.querySelector('.spz-hero-arrow-next');
      if (prevButton) prevButton.addEventListener('click', onArrow(-1));
      if (nextButton) nextButton.addEventListener('click', onArrow(1));
    }

    // Hover (mouse only) pauses the auto-scroll; leaving resumes it.
    // Listening on the whole carousel means hovering the arrows pauses it too.
    // Touch is ignored so a tap can never leave the carousel stuck paused.
    const hoverTarget = carousel || track;
    hoverTarget.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      isHovered = true;
      stopAuto();
    });
    hoverTarget.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      isHovered = false;
      if (hasStarted) startAuto();
    });

    // Press-and-hold (or long-press) also pauses the auto-scroll.
    const onPointerDown = (event) => {
      isPointerHeld = true;
      pointerKind = event.pointerType;
      clearTimeout(settleTimer);
      recenter(); // a full card set of room on both sides before the drag/swipe begins
      pressX = event.pageX;
      pressScroll = track.scrollLeft;
      stopAuto();
      track.classList.add('is-dragging');
    };

    // Manual drag is mouse-only; touch keeps native momentum scrolling (edge guard covers it).
    const onPointerMove = (event) => {
      if (!isPointerHeld || event.pointerType !== 'mouse') return;
      const { groupWidth } = measure();
      let target = pressScroll - (event.pageX - pressX);
      if (groupWidth > 0) target = intoMiddle(target, groupWidth); // wraps left AND right
      jumpTo(target);
    };

    // Release resumes auto-scroll (unless the mouse is still hovering);
    // touch waits for momentum to finish before recentering.
    const endHold = () => {
      if (!isPointerHeld) return;
      isPointerHeld = false;
      track.classList.remove('is-dragging');
      if (pointerKind === 'mouse') recenter();
      else settleTimer = setTimeout(recenter, CONFIG.cardSettleMs);
      startAuto();
    };
    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('pointermove', onPointerMove);
    track.addEventListener('pointerup', endHold);
    track.addEventListener('pointerleave', endHold);
    track.addEventListener('pointercancel', endHold);
  };

  // Form is ready: move it, wire the slide, inject the redesign, then swap control -> variant.
  const activateExperiment = (form) => {
    localStorage.setItem('bdcAbTest15', '14003-v1')
    log('form found — activating variant');
    const controlHero = document.querySelector(CONFIG.controlHeroSelector);
    if (!controlHero) { log('control hero missing — abort, remove shell'); removeModalShell(); return; }
    if (!moveFormIntoModal(form)) { removeModalShell(); return; }
    setupTwoStepForm(form);
    controlHero.insertAdjacentHTML(CONFIG.insertPosition, heroHTML() + logosSectionHTML());
    document.body.classList.add(CONFIG.bodyClass); // hides #formjump via CSS, scopes styles
    wireHero();
    wireModal();
    setupCardCarousel(document.querySelector('.spz-hero-cards'));
    log('variant injected');
  };

  /* ===== Init ===== */
  const init = () => {
    log('script start', location.href);
    if (!isTargetUrl()) { log('url check failed — skip', location.href); return; }
    if (alreadyInjected()) { log('already injected — skip'); return; }
    injectModalShell();
    log('waiting for form', CONFIG.formSelector);
    waitForElement(CONFIG.formSelector, CONFIG.formWaitTimeout)
      .then(activateExperiment)
      .catch(() => { log('form never appeared — leave control hero visible'); removeModalShell(); });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());