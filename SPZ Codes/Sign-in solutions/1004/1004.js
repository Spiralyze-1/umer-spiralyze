/* #1004 | Sign In Solutions | Free Trial | Split Screen Bento (VARIANT) */
(function () {
  'use strict';

  /* ===== Config ===== */
  const CONFIG = {
    debug: false,
    experimentId: '1004',
    bodyClass: 'spz_1004_v',
    rootAttr: 'data-spz-exp',
    hostMatch: 'trial.signinapp.com',
    pathMatch: /^\/$/,
    // Class added to the original React root; CSS hides it while our section (a body child) stays visible.
    hostClass: 'spz-1004-host',
    assets: {
      bgDesktop: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794264853/sign-insolutions/1004/bg-desktop_1.svg',
      bgTablet: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794264852/sign-insolutions/1004/bg-tablet_1.svg',
      bgMobile: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794264853/sign-insolutions/1004/bg-mobile_1.svg',
      reviewG2: 'https://res.cloudinary.com/spiralyze/image/upload/sign-insolutions/1004/horizontal_reviews_summary_trustpilot_g2_capterra_generic_sp_png.png',
      review119: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827474/sign-insolutions/1004/frame_2095584810.svg',
      everfoxLogo: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827451/sign-insolutions/1004/image_774_vectorized.svg',
      profileRachel: 'https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/profile_image_1.png',
      avatar: 'https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/profile_image.png',
      cellSlack: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827503/sign-insolutions/1004/cell.svg',
      cellSalesforce: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827514/sign-insolutions/1004/cell_5.svg',
      cellGoogle: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1795777137/sign-insolutions/1004/symbolsvg_2.svg',
      cellWorkday: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827512/sign-insolutions/1004/cell_4.svg',
      cellMicrosoft: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827508/sign-insolutions/1004/cell_2.svg',
      cellDocusign: 'https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1794827506/sign-insolutions/1004/cell_1.svg'
    }
  };

  /* ===== Content (all copy / data a dev can edit without reading logic) ===== */
  const CONTENT = {
    logoText: 'Sign In App',
    headline: 'Get a free trial',
    subhead: 'No credit card required',
    // Label shown on the native submit button (mockup copy).
    ctaLabel: 'Instant access',
    // Floating-label copy, in the mockup's row order.
    fields: {
      name: 'Your name',
      company: 'Company',
      email: 'Work email',
      country: 'Country',
      region: 'Data store region',
      language: 'Language',
      phone: 'Phone',
      source: 'How\u2019d you find us?',
      marketing: 'I want to receive email marketing from Sign In App (optional).',
      regionNote: '*Please make sure you select the correct region. Once an account is created this cannot be changed.'
    },
    // PM to supply the final alt-tag value for the static image panel.
    imageAlt: 'Sign In App dashboard, customer reviews and an Everfox customer testimonial.',
    image: {
      cardTitle: ['Streamline check-ins, security, and ', 'compliance'],
      everfox: {
        stat: '50%',
        statLabel: 'Faster check-ins',
        quote: '\u201CSign In Solutions puts everything in one place. With workflows, we finally have our time back.\u201D',
        name: 'Rachel',
        role: 'Security Manager'
      },
      cells: [
        { url: CONFIG.assets.cellSlack, name: 'Slack' },
        { url: CONFIG.assets.cellSalesforce, name: 'Salesforce' },
        { url: CONFIG.assets.cellGoogle, name: 'Google' },
        { url: CONFIG.assets.cellWorkday, name: 'Workday' },
        { url: CONFIG.assets.cellMicrosoft, name: 'Microsoft' },
        { url: CONFIG.assets.cellDocusign, name: 'Docusign' }
      ]
    }
  };

  /* ===== Helpers ===== */
  // Namespaced logger — ships silent; flip CONFIG.debug to reveal the full lifecycle.
  const log = (...args) => { if (CONFIG.debug) console.log('[SPZ-1004]', ...args); };

  // True only on the targeted free-trial URL.
  const urlMatches = () => location.hostname.indexOf(CONFIG.hostMatch) !== -1 && CONFIG.pathMatch.test(location.pathname);

  // The form React last rendered. Autofill updates this node; copies parked on body are not it.
  let liveForm = null;
  // Digits Chrome wrote on the phone field React is about to throw away.
  let pendingPhone = '';
  const reactOwned = (node) => !!node && Object.keys(node).some((key) => key.startsWith('__reactFiber') || key.startsWith('__reactProps'));

  // Find the live React control form. Skip form copies parked on <body> by the marketing pixel.
  const findControlForm = () => {
    const forms = [];
    document.querySelectorAll('form').forEach((form) => {
      if (!(form.querySelector('input[name="name"]') && form.querySelector('input[name="email"]'))) return;
      if (form.parentElement === document.body) return;
      forms.push(form);
    });
    const owned = forms.filter(reactOwned);
    const pool = owned.length ? owned : forms;
    return pool.find((form) => form.closest('.spz-hero-form-mount')) || pool[0] || null;
  };

  // Climb to the direct child of <body> (the React root) so we can hide the original page.
  const getPageRoot = (node) => {
    let current = node;
    while (current.parentElement && current.parentElement !== document.body) current = current.parentElement;
    return current;
  };

  /* ===== HTML builders ===== */
  const BRAND_LOGO = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="26" viewBox="0 0 140 26" fill="none">
  <g clip-path="url(#clip0_31277_232)">
    <path d="M6.51099 4.36726L15.3996 13.209C16.8888 14.6909 16.8888 17.0916 15.3996 18.5734C13.9103 20.0553 11.4948 20.0553 10.0055 18.5734L1.11696 9.73165C-0.372321 8.24975 -0.372321 5.84914 1.11696 4.36726C2.60625 2.88539 5.0217 2.88539 6.51099 4.36726Z" fill-rule="evenodd" clip-rule="evenodd" fill="#58E3D0"/>
    <path d="M15.3894 18.5734L24.2781 9.73165C25.7674 8.24975 25.7674 5.84914 24.2781 4.36726C22.7888 2.88539 20.3733 2.88539 18.8841 4.36726L9.99541 13.209C8.50609 14.6909 8.50609 17.0916 9.99541 18.5734C11.4847 20.0553 13.9001 20.0553 15.3894 18.5734Z" fill-rule="evenodd" clip-rule="evenodd" fill="#70D955"/>
    <path d="M12.6974 19.6847C13.673 19.6847 14.6461 19.3142 15.3895 18.5733L15.4686 18.4942C16.8837 17.0074 16.8615 14.6636 15.3969 13.2089L12.6949 10.5217L9.99301 13.2089C8.5284 14.6636 8.50866 17.0074 9.9214 18.4942L10.0004 18.5733C10.7438 19.3118 11.7194 19.6822 12.6925 19.6847H12.6974Z" fill-rule="evenodd" clip-rule="evenodd" fill="#52C441"/>
    <path d="M44.1483 3.96876L43.9888 5.45015C43.9888 5.45015 40.8209 5.06271 39.499 5.06271C37.2656 5.06271 36.0804 5.86038 36.0804 7.63807C36.0804 9.68921 37.1743 10.0311 39.9321 10.6464C43.0772 11.3529 44.4674 12.1278 44.4674 14.8855C44.4674 18.3725 42.5529 19.7399 39.4307 19.7399C37.5618 19.7399 34.4395 19.2385 34.4395 19.2385L34.6218 17.7799C34.6218 17.7799 37.7213 18.1902 39.3395 18.1902C41.5729 18.1902 42.7125 17.2102 42.7125 15.0222C42.7125 13.2446 41.7781 12.7432 39.2027 12.2418C35.9437 11.5353 34.3027 10.7604 34.3027 7.75203C34.3027 4.69806 36.3083 3.51294 39.3851 3.51294C41.2539 3.51294 44.1483 3.96876 44.1483 3.96876Z" fill="black"/>
    <path d="M47.2021 19.5348V8.13947H48.9114V19.5348H47.2021ZM47.2021 5.56409V3.5813H48.9114V5.56409H47.2021Z" fill="black"/>
    <path d="M56.5863 24.8907C52.9853 24.8907 51.6863 24.093 51.6863 21.4493C51.6863 20.1274 52.3016 19.5121 53.4867 18.6232C53.0765 18.3497 52.8486 17.7572 52.8486 17.0507C52.8486 16.6177 53.6235 15.2502 53.6235 15.2502C52.6663 14.8172 51.823 13.9056 51.823 11.8088C51.823 9.00558 53.5551 7.91162 56.0849 7.91162C57.2244 7.91162 58.4551 8.20786 58.4551 8.20786L61.8281 8.11672V9.57531L59.663 9.52974C60.096 9.96276 60.4151 10.6009 60.4151 11.8088C60.4151 14.7716 58.9337 15.6604 56.0165 15.6604C55.7886 15.6604 55.1504 15.6148 54.8998 15.5693C54.8998 15.5693 54.4895 16.5721 54.4895 16.8683C54.4895 17.7799 54.6718 17.9167 57.2471 17.9167C60.4835 17.9167 61.6458 18.5548 61.6458 21.2669C61.6458 23.8423 59.7998 24.8907 56.5863 24.8907ZM57.1104 19.4209C56.3128 19.4209 54.649 19.3069 54.649 19.3069C53.6918 20.0134 53.3728 20.4237 53.3728 21.3126C53.3728 22.8851 54.0337 23.4548 56.609 23.4548C58.8881 23.4548 59.9137 22.8395 59.9137 21.3353C59.9137 19.6032 59.1844 19.4209 57.1104 19.4209ZM56.0849 14.293C57.9993 14.293 58.7058 13.6093 58.7058 11.8088C58.7058 10.0083 57.9993 9.30182 56.0849 9.30182C54.3071 9.30182 53.5323 10.0083 53.5323 11.8088C53.5323 13.6093 54.3071 14.293 56.0849 14.293Z" fill="black"/>
    <path d="M65.6039 19.5348H63.8945V8.13954H65.581V8.93719C65.581 8.93719 67.4271 7.91162 69.1136 7.91162C72.259 7.91162 72.9653 9.46135 72.9653 13.5181V19.5348H71.279V13.5637C71.279 10.5553 70.9367 9.4386 68.8174 9.4386C67.1764 9.4386 65.6039 10.2818 65.6039 10.2818V19.5348Z" fill="black"/>
    <path d="M81.4395 19.5348V3.76367H83.1944V19.5348H81.4395Z" fill="black"/>
    <path d="M88.4611 19.5348H86.7517V8.13954H88.4387V8.93719C88.4387 8.93719 90.2846 7.91162 91.9709 7.91162C95.116 7.91162 95.8223 9.46135 95.8223 13.5181V19.5348H94.136V13.5637C94.136 10.5553 93.7944 9.4386 91.6748 9.4386C90.034 9.4386 88.4611 10.2818 88.4611 10.2818V19.5348Z" fill="black"/>
    <path d="M102.907 19.5348L107.237 3.76367H111.066L115.396 19.5348H113.664L112.524 15.4781H105.778L104.639 19.5348H102.907ZM108.559 5.26786L106.166 13.9056H112.137L109.744 5.26786H108.559Z" fill="black"/>
    <path d="M117.577 24.5944V8.13954H119.264V8.95994C119.264 8.95994 120.996 7.91162 122.682 7.91162C125.554 7.91162 126.808 9.66645 126.808 13.7004C126.808 18.1674 125.349 19.7628 121.839 19.7628C120.768 19.7628 119.606 19.5804 119.286 19.5121V24.5944H117.577ZM122.431 9.4386C120.882 9.4386 119.286 10.3502 119.286 10.3502V18.0307C119.583 18.0763 120.768 18.2814 121.748 18.2814C124.255 18.2814 125.075 16.9823 125.075 13.7004C125.075 10.5781 124.095 9.4386 122.431 9.4386Z" fill="black"/>
    <path d="M129.596 24.5944V8.13954H131.282V8.95994C131.282 8.95994 133.015 7.91162 134.701 7.91162C137.572 7.91162 138.826 9.66645 138.826 13.7004C138.826 18.1674 137.367 19.7628 133.858 19.7628C132.787 19.7628 131.624 19.5804 131.305 19.5121V24.5944H129.596ZM134.45 9.4386C132.901 9.4386 131.305 10.3502 131.305 10.3502V18.0307C131.601 18.0763 132.787 18.2814 133.767 18.2814C136.273 18.2814 137.094 16.9823 137.094 13.7004C137.094 10.5781 136.114 9.4386 134.45 9.4386Z" fill="black"/>
  </g>
  <defs>
    <clipPath id="clip0_31277_232">
      <rect width="140" height="28" fill="white"/>
    </clipPath>
  </defs>
</svg>`;

  const CHECK_SVG = `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 8.5l3 3 6-7" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // Left (interactive) column: logo + headline + an empty mount the real control form is moved into.
  const formColumnHTML = () => `
    <div class="spz-hero-form-col">
      <div class="spz-hero-form-inner">
        <div class="spz-hero-logo">${BRAND_LOGO}</div>
        <div class="spz-hero-form-center">
          <div class="spz-hero-head">
            <h1 class="spz-hero-title">${CONTENT.headline}</h1>
            <p class="spz-hero-subtitle">${CONTENT.subhead}</p>
          </div>
          <div class="spz-hero-form-mount"></div>
        </div>
      </div>
    </div>`;

  const DASH_LOGO = `<svg viewBox="0 0 26 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 11l6 6L18 4" stroke="#58E3D0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11l6 6L24 4" stroke="#70D955" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // CSS reconstruction of the "Streamline" dashboard card.
  const dashboardCardHTML = () => `
    <div class="spz-hero-card spz-hero-card--dash">
      <h2 class="spz-hero-dash-title">${CONTENT.image.cardTitle[0]}<span class="spz-hero-accent">${CONTENT.image.cardTitle[1]}</span></h2>
      <div class="spz-hero-dash">
        <div class="spz-dash-image">
          <picture>
            <source media="(max-width: 767.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/frame_1171275855.webp">
            <source media="(max-width: 1023.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/frame_2095584818.webp">
            <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/frame_2095584817.webp" alt="Visitor Management Dashboard"> 
         </picture>
        </div>
      </div>
    </div>`;

  const reviewsCardHTML = () => `
    <div class="spz-hero-card spz-hero-card--reviews">
      <img src="${CONFIG.assets.reviewG2}" alt="G2 logo">
      <img src="${CONFIG.assets.review119}" alt="Capterra lopo">
    </div>`;

  const integrationsCardHTML = () => `
    <div class="spz-hero-card spz-hero-card--cells">
      ${CONTENT.image.cells.map((cell) => `<span class="spz-hero-cell"><img src="${cell.url}" alt="${cell.name}"></span>`).join('')}
    </div>`;

  const everfoxCardHTML = () => {
    const data = CONTENT.image.everfox;
    return `
    <div class="spz-hero-card spz-hero-card--everfox">
      <img class="spz-hero-everfox-logo" src="${CONFIG.assets.everfoxLogo}" alt="Everfox">
      <p class="spz-hero-everfox-stat"><span>${data.stat}</span> ${data.statLabel}</p>
      <p class="spz-hero-everfox-quote">${data.quote}</p>
      <div class="spz-hero-everfox-person">
        <strong>${data.name}</strong>
        <span>${data.role}</span>
      </div>
      <img class="spz-hero-everfox-photo" src="${CONFIG.assets.profileRachel}" alt="Rachel">
    </div>`;
  };

  // CSS reconstruction of the phone "Book a Visit" card.
  const phoneCardHTML = () => `
    <div class="spz-hero-card spz-hero-card--phone">
      <div class="spz-hero-phone">
        <picture>
          <source media="(max-width: 767.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/bottom_1.webp">
          <source media="(max-width: 1023.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/bottom_1.webp">
          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/frame_1171276393.webp" alt="Visitor Booking">
        </picture>
      </div>
      <div class="spz-hero-phone-pop">
        <picture>
          <source media="(max-width: 767.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/top.webp">
          <source media="(max-width: 1023.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/top.webp">
          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/sign-insolutions/1004/top.webp" alt="Visitor ID">
        </picture>
      </div>
    </div>`;

  // Right (static image) column — marked as one image for assistive tech.
  const imageColumnHTML = () => `
    <div class="spz-hero-image-col" role="img" aria-label="${CONTENT.imageAlt}">
      <picture class="spz-hero-bg">
        <source media="(max-width: 767.98px)" srcset="${CONFIG.assets.bgMobile}">
        <source media="(max-width: 1023.98px)" srcset="${CONFIG.assets.bgTablet}">
        <img src="${CONFIG.assets.bgDesktop}" alt="">
      </picture>
      <div class="spz-hero-image-inner">
        <div class="spz-hero-cards">
          <div class="spz-hero-col-main">
            ${dashboardCardHTML()}
            ${reviewsCardHTML()}
            ${integrationsCardHTML()}
          </div>
          <div class="spz-hero-col-side">
            ${everfoxCardHTML()}
            ${phoneCardHTML()}
          </div>
        </div>
      </div>
    </div>`;

  const sectionHTML = () => `
    <section class="spz-hero-section" ${CONFIG.rootAttr}="${CONFIG.experimentId}">
      ${formColumnHTML()}
      ${imageColumnHTML()}
    </section>`;

  /* ===== Behavior / event wiring (operates on the real control form) ===== */
  // Tag each data field wrapper so the floating-label CSS can target the native inputs/selects.
  const tagFields = (formElement) => {
    const controls = formElement.querySelectorAll('input[name], select[name]');
    controls.forEach((control) => {
      const wrapper = control.closest('.flex.flex-col');
      if (!wrapper) return;
      wrapper.classList.add('spz-field');
      if (control.tagName === 'SELECT') wrapper.classList.add('spz-field--select');
      if (control.name === 'phone_number') wrapper.classList.add('spz-field--phone');
    });
  };

  // Filled floats the label. Valid adds the check. Region has no name, so it is not a constraint field.
  const markFieldState = (field, control) => {
    if (!field || !control) return;
    const value = (control.value || '').trim();
    const dialOnly = control.name === 'phone_number' && /^\+\d{1,4}$/.test(value.replace(/\s/g, ''));
    const filled = !!value;
    let valid = filled && !dialOnly && control.getAttribute('aria-invalid') !== 'true' && !field.querySelector('[role="alert"], .text-red-600');
    if (valid && (control.type === 'email' || control.name === 'email')) {
      valid = !!control.validity && control.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    } else if (valid && control.willValidate && control.validity) {
      valid = control.validity.valid;
    }
    field.classList.toggle('spz-filled', filled);
    field.classList.toggle('spz-valid', valid);
  };

  // Floating-label animation: labels sit inside the field and float up once the field is focused or filled.
  const wireFloatingLabels = (formElement) => {
    formElement.querySelectorAll('.spz-field').forEach((field) => {
      const control = field.querySelector('input, select');
      if (!control) return;
      const refresh = () => markFieldState(field, control);
      if (control.dataset.spzWired === '1') { refresh(); return; }
      control.dataset.spzWired = '1';
      control.addEventListener('focus', () => field.classList.add('spz-focused'));
      control.addEventListener('blur', () => { field.classList.remove('spz-focused'); refresh(); });
      control.addEventListener('input', refresh);
      control.addEventListener('change', refresh);
      refresh();
    });
  };

  // Field wrapper that owns a native control (label + input/select, or the phone widget).
  const fieldOf = (formElement, selector) => {
    const control = formElement.querySelector(selector);
    return control ? control.closest('.spz-field, .flex.flex-col') : null;
  };

  const setFieldLabel = (field, text) => {
    if (!field) return;
    const label = field.querySelector(':scope > label');
    if (label && label.textContent !== text) label.textContent = text;
  };

  // Put a node at a fixed index without moving it when it is already there.
  const placeAt = (parent, node, index) => {
    if (!node || !parent) return;
    if (node.parentElement === parent) {
      if (parent.children[index] === node) return;
      if (!parent.children[index] && node === parent.lastElementChild) return;
    }
    const anchor = parent.children[index];
    if (anchor) parent.insertBefore(node, anchor);
    else parent.appendChild(node);
  };

  const rowAt = (fields, index) => {
    const rows = fields.querySelectorAll(':scope > .spz-field-row');
    if (rows[index]) return rows[index];
    const row = document.createElement('div');
    row.className = 'spz-field-row';
    const anchor = fields.querySelector(':scope > .spz-region-note, :scope > .spz-consent');
    if (anchor) fields.insertBefore(row, anchor);
    else fields.appendChild(row);
    return row;
  };

  // Dropdown stand-in for the native region radio cards. Choosing an option clicks the real radio.
  const regionFieldOf = (formElement) => {
    const region = formElement.querySelector('[role="radiogroup"]');
    let field = formElement.querySelector('.spz-field--region');
    if (!region) return field;
    if (!field) {
      field = document.createElement('div');
      field.className = 'spz-field spz-field--select spz-field--region';
      const label = document.createElement('label');
      label.textContent = CONTENT.fields.region;
      const select = document.createElement('select');
      select.className = 'spz-region-select';
      select.setAttribute('aria-label', CONTENT.fields.region);
      const blank = document.createElement('option');
      blank.value = '';
      blank.textContent = '';
      blank.disabled = true;
      select.appendChild(blank);
      region.querySelectorAll('button[role="radio"]').forEach((radio) => {
        const option = document.createElement('option');
        option.value = radio.value;
        option.textContent = (radio.textContent || '').replace(/\s+/g, ' ').trim();
        select.appendChild(option);
      });
      select.addEventListener('change', () => {
        const radio = region.querySelector('button[role="radio"][value="' + CSS.escape(select.value) + '"]');
        if (radio) radio.click();
        markFieldState(field, select);
      });
      field.appendChild(label);
      field.appendChild(select);
    }
    region.classList.add('spz-region');
    region.hidden = true;
    return field;
  };

  const syncRegionSelect = (formElement) => {
    const region = formElement.querySelector('[role="radiogroup"]');
    const select = formElement.querySelector('.spz-region-select');
    if (!region || !select) return;
    const checked = region.querySelector('button[role="radio"][data-state="checked"], button[role="radio"][aria-checked="true"]');
    if (checked && select.value !== checked.value) select.value = checked.value;
    markFieldState(select.closest('.spz-field'), select);
  };

  // Mockup rows: name|company, email|country, region|language, phone|source. Consent sits under the grid.
  const arrangeFields = (formElement) => {
    const name = fieldOf(formElement, 'input[name="name"]');
    const company = fieldOf(formElement, 'input[name="company"]');
    const email = fieldOf(formElement, 'input[name="email"]');
    const country = fieldOf(formElement, 'select[name="country"]');
    const language = fieldOf(formElement, 'select[name="locale"]');
    const source = fieldOf(formElement, 'select[name="hdyfu"]');
    const phone = fieldOf(formElement, 'input[name="phone_number"]');
    const regionField = regionFieldOf(formElement);
    if (!name || !email) return;

    setFieldLabel(name, CONTENT.fields.name);
    setFieldLabel(company, CONTENT.fields.company);
    setFieldLabel(email, CONTENT.fields.email);
    setFieldLabel(country, CONTENT.fields.country);
    setFieldLabel(language, CONTENT.fields.language);
    setFieldLabel(phone, CONTENT.fields.phone);
    setFieldLabel(source, CONTENT.fields.source);

    const sourceBlank = source && source.querySelector('option[value=""]');
    if (sourceBlank && sourceBlank.textContent !== '') sourceBlank.textContent = '';

    let fields = formElement.querySelector(':scope > .spz-fields');
    if (!fields) {
      fields = document.createElement('div');
      fields.className = 'spz-fields';
      formElement.insertBefore(fields, formElement.firstChild);
    }

    const pairs = [[name, company], [email, country], [regionField, language], [phone, source]];
    pairs.forEach((pair, index) => {
      const row = rowAt(fields, index);
      placeAt(row, pair[0], 0);
      placeAt(row, pair[1], 1);
    });

    let consent = fields.querySelector(':scope > .spz-consent');
    if (!consent) {
      consent = document.createElement('div');
      consent.className = 'spz-consent';
      fields.appendChild(consent);
    }
    let note = fields.querySelector(':scope > .spz-region-note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'spz-region-note';
      fields.insertBefore(note, consent);
    }
    if (note.textContent !== CONTENT.fields.regionNote) note.textContent = CONTENT.fields.regionNote;
    if (note.nextElementSibling !== consent) fields.insertBefore(note, consent);
    formElement.querySelectorAll(':scope > .flex.flex-col').forEach((block) => {
      if (!block.querySelector('[role="checkbox"]') || block.parentElement === consent) return;
      consent.appendChild(block);
    });
    const boxes = formElement.querySelectorAll('[role="checkbox"]');
    const marketing = boxes[1] && boxes[1].closest('label') && boxes[1].closest('label').querySelector('p');
    if (marketing && marketing.textContent !== CONTENT.fields.marketing) marketing.textContent = CONTENT.fields.marketing;

    // Leave Radix bubble inputs alone. Hiding them makes React replace them in a loop and the checkbox click is lost.
    // Also leave validation alerts and the form error banner. Hiding those drops "The email already exists."
    [...formElement.children].forEach((child) => {
      if (child === fields || child.matches('button[type="submit"], p, input, [role="alert"]')) return;
      if (child.classList.contains('bg-red-600')) return;
      if (child.querySelector('[role="checkbox"], [role="alert"]')) return;
      if (!child.hidden) child.hidden = true;
    });
  };

  // Country autofill rebuilds the phone widget. Hand the number Chrome already typed to the new one.
  const restorePhone = (formElement) => {
    if (!formElement) return;
    const inputs = [...formElement.querySelectorAll('input[name="phone_number"]')];
    if (inputs.length > 1) {
      const stale = inputs.find((input) => input.closest('.spz-fields')) || inputs[0];
      const live = inputs.find((input) => input !== stale);
      const compact = (stale.value || '').replace(/\s/g, '');
      if (!/^\+\d{0,4}$/.test(compact)) pendingPhone = stale.value;
      const staleField = stale.closest('.flex.flex-col');
      const liveField = live && live.closest('.flex.flex-col');
      if (liveField && staleField && staleField.parentElement) staleField.parentElement.insertBefore(liveField, staleField);
      if (staleField) staleField.remove();
    }
    if (!pendingPhone) return;
    const input = formElement.querySelector('input[name="phone_number"]');
    const saved = pendingPhone;
    pendingPhone = '';
    if (!input) return;
    if ((input.value || '').replace(/\s/g, '') === saved.replace(/\s/g, '')) return;
    const tracker = input._valueTracker;
    if (tracker) tracker.setValue('+');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, saved);
    if (tracker) tracker.setValue('+');
    input.dispatchEvent(new InputEvent('input', {
      bubbles: true,
      cancelable: true,
      inputType: 'insertReplacementText',
      data: saved
    }));
  };

  // React re-renders (country change rebuilds the phone field) put controls back. Re-apply without looping.
  const watchForm = (formElement) => {
    let framing = false;
    let queued = false;
    const apply = () => {
      if (!formElement.isConnected || framing) return;
      framing = true;
      arrangeFields(formElement);
      tagFields(formElement);
      wireFloatingLabels(formElement);
      syncRegionSelect(formElement);
      restyleSubmit(formElement);
      restorePhone(formElement);
      framing = false;
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; apply(); });
    };
    apply();
    if (formElement.dataset.spzArranged === '1') return;
    formElement.dataset.spzArranged = '1';
    const observer = new MutationObserver((mutations) => {
      const affectsLayout = mutations.some((mutation) => {
        if (mutation.type !== 'childList') return false;
        const target = mutation.target;
        if (target.nodeType === 1 && target.closest('.spz-consent, [role="checkbox"], button[type="submit"], [role="alert"], .react-international-phone-country-selector')) return false;
        const changed = [...mutation.addedNodes, ...mutation.removedNodes].filter((node) => node.nodeType === 1);
        if (changed.length && changed.every((node) => node.matches('input'))) return false;
        return true;
      });
      if (affectsLayout) schedule();
    });
    observer.observe(formElement, { childList: true, subtree: true });
    const region = formElement.querySelector('[role="radiogroup"]');
    if (region) {
      const regionObserver = new MutationObserver(() => syncRegionSelect(formElement));
      regionObserver.observe(region, { attributes: true, subtree: true, attributeFilter: ['data-state', 'aria-checked'] });
    }
  };

  // Keep React's button node. textContent() detaches its text node, so the submit update throws,
  // the error alert never renders, and React wipes .spz-1004-form-cta.
  const restyleSubmit = (formElement) => {
    const button = formElement.querySelector('button[type="submit"]');
    if (!button) return;
    const apply = () => {
      if (!button.classList.contains('spz-1004-form-cta')) button.classList.add('spz-1004-form-cta');
      const label = [...button.childNodes].find((node) => node.nodeType === 3 && node.textContent.trim());
      if (label && label.nodeValue !== CONTENT.ctaLabel) label.nodeValue = CONTENT.ctaLabel;
    };
    apply();
    if (button.dataset.spzCtaWatched === '1') return;
    button.dataset.spzCtaWatched = '1';
    const observer = new MutationObserver(apply);
    observer.observe(button, { attributes: true, attributeFilter: ['class'], childList: true, characterData: true, subtree: true });
  };

  // Move the real control form into our styled column so its native validation + submission keep working.
  const relocateControlForm = (root, controlForm) => {
    const mount = root.querySelector('.spz-hero-form-mount');
    if (!mount) return;
    [...mount.querySelectorAll(':scope > form')].forEach((node) => {
      if (node !== controlForm) node.remove();
    });
    controlForm.classList.add('spz-hero-form');
    liveForm = controlForm;
    mount.appendChild(controlForm);
    restyleSubmit(controlForm);
    watchForm(controlForm);
    log('control form relocated into variant layout');
  };

  const sectionSelector = () => `[${CONFIG.rootAttr}="${CONFIG.experimentId}"]`;
  const mountedSection = () => document.querySelector(sectionSelector());
  const variantIsMounted = (form) => {
    const section = mountedSection();
    return !!(section && form && section.contains(form));
  };

  // The section is a body child, outside the React root, so a client render cannot delete it.
  const executeTest = (controlForm) => {
    if (variantIsMounted(controlForm)) { log('already injected — skip'); return; }
    const stale = mountedSection();
    if (stale) stale.remove();
    const pageRoot = getPageRoot(controlForm);
    log('host page root', pageRoot);
    if (pageRoot && pageRoot !== document.body) pageRoot.classList.add(CONFIG.hostClass);
    document.body.insertAdjacentHTML('afterbegin', sectionHTML());
    relocateControlForm(mountedSection(), controlForm);
    document.body.classList.add(CONFIG.bodyClass);
    log('injected');
  };

  const teardownVariant = () => {
    const section = mountedSection();
    if (section) section.remove();
    document.body.classList.remove(CONFIG.bodyClass);
    document.querySelectorAll('.' + CONFIG.hostClass).forEach((node) => node.classList.remove(CONFIG.hostClass));
  };

  // Client-side route changes and React commits can drop the variant. Put it back whenever the trial form is on screen.
  let syncing = false;
  let syncQueued = false;
  const syncVariant = () => {
    if (syncing) return;
    if (!urlMatches()) {
      if (document.body.classList.contains(CONFIG.bodyClass) || mountedSection()) teardownVariant();
      return;
    }
    const form = findControlForm();
    if (!form) return;
    const section = mountedSection();
    const host = getPageRoot(form);
    if (host && host !== document.body && host !== section) watchHost(host);
    document.querySelectorAll('.' + CONFIG.hostClass).forEach(watchHost);
    if (section && section.contains(form)) {
      if (!document.body.classList.contains(CONFIG.bodyClass)) document.body.classList.add(CONFIG.bodyClass);
      return;
    }
    syncing = true;
    try {
      // Move the live form back. Removing the section here destroys the node under the cursor and the click lands on body.
      if (section) {
        relocateControlForm(section, form);
        if (!document.body.classList.contains(CONFIG.bodyClass)) document.body.classList.add(CONFIG.bodyClass);
      } else {
        executeTest(form);
      }
    } finally { syncing = false; }
  };
  const scheduleSync = () => {
    if (syncQueued) return;
    syncQueued = true;
    requestAnimationFrame(() => { syncQueued = false; syncVariant(); });
  };
  // Only the React root. Consent clicks and the rest of the page are outside this node.
  const watchedHosts = new WeakSet();
  const watchHost = (host) => {
    if (!host || host === document.body || watchedHosts.has(host)) return;
    watchedHosts.add(host);
    const observer = new MutationObserver(scheduleSync);
    observer.observe(host, { childList: true, subtree: true });
  };

  // React still owns the moved form. Autofill makes it insert or remove those nodes from the old parent,
  // which throws and React then rewrites <body>. Keep the nodes in our column.
  const guardRelocatedForm = () => {
    if (Node.prototype.removeChild.__spz1004) return;
    const originalRemove = Node.prototype.removeChild;
    const originalInsert = Node.prototype.insertBefore;
    const originalAppend = Node.prototype.appendChild;
    const originalReplace = Node.prototype.replaceChild;
    const inHost = (node) => !!(node && node.nodeType === 1 && node.closest && node.closest('.' + CONFIG.hostClass));
    const guarded = (node) => !!(liveForm && node && (node === liveForm || liveForm.contains(node)));
    const phoneInputIn = (node) => {
      if (!node || node.nodeType !== 1) return null;
      if (node.matches && node.matches('input[name="phone_number"]')) return node;
      return node.querySelector ? node.querySelector('input[name="phone_number"]') : null;
    };
    const remove = function (node) {
      if (node !== liveForm && guarded(node) && node.parentNode && node.parentNode !== this) {
        const phone = phoneInputIn(node);
        if (phone && node.contains(phone)) {
          const compact = (phone.value || '').replace(/\s/g, '');
          if (!/^\+\d{0,4}$/.test(compact)) pendingPhone = phone.value;
          originalRemove.call(node.parentNode, node);
          return node;
        }
        return node;
      }
      if (guarded(node) && node.parentNode !== this) return node;
      return originalRemove.call(this, node);
    };
    const insert = function (node, ref) {
      if (guarded(node) && inHost(this)) return node;
      return originalInsert.call(this, node, ref);
    };
    const append = function (node) {
      if (guarded(node) && inHost(this)) return node;
      return originalAppend.call(this, node);
    };
    const replace = function (node, oldNode) {
      if (guarded(oldNode) && oldNode.parentNode !== this) return oldNode;
      if (guarded(node) && inHost(this)) return oldNode;
      return originalReplace.call(this, node, oldNode);
    };
    remove.__spz1004 = true;
    Node.prototype.removeChild = remove;
    Node.prototype.insertBefore = insert;
    Node.prototype.appendChild = append;
    Node.prototype.replaceChild = replace;
  };

  const startSpaWatch = () => {
    if (document.documentElement.dataset.spz1004Watch === '1') return;
    document.documentElement.dataset.spz1004Watch = '1';
    guardRelocatedForm();
    // Direct children of body only: the variant section and the React root. Ignore every other body child.
    const observer = new MutationObserver((mutations) => {
      let classLost = false;
      const relevant = mutations.some((mutation) => {
        if (mutation.target !== document.body) return false;
        if (mutation.type === 'attributes') {
          if (mutation.attributeName === 'class' && urlMatches() && mountedSection() && !document.body.classList.contains(CONFIG.bodyClass)) classLost = true;
          return false;
        }
        return [...mutation.addedNodes, ...mutation.removedNodes].some((node) => {
          if (node.nodeType !== 1 || node.tagName === 'FORM') return false;
          if (node.matches(sectionSelector()) || node.classList.contains(CONFIG.hostClass)) return true;
          if (node.querySelector('form input[name="name"]') && node.querySelector('form input[name="email"]')) {
            watchHost(node);
            return true;
          }
          return false;
        });
      });
      if (classLost) document.body.classList.add(CONFIG.bodyClass);
      if (relevant) scheduleSync();
    });
    observer.observe(document.body, { childList: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('popstate', scheduleSync);
    ['pushState', 'replaceState'].forEach((method) => {
      const original = history[method];
      if (typeof original !== 'function' || original.__spz1004) return;
      const wrapped = function () {
        const result = original.apply(this, arguments);
        scheduleSync();
        return result;
      };
      wrapped.__spz1004 = true;
      history[method] = wrapped;
    });
  };

  /* ===== Init ===== */
  const init = () => {
    log('script start', location.href);
    startSpaWatch();
    scheduleSync();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}());

/* ===== Tracking (variant) — DO NOT modify below the DO-NOT-TOUCH banner ===== */
(function () {
  //Add the following code of experiment. This code will set the cookie with the experiment name and variant name.

  // Set the value of the squeezePage variable as needed:
  // true  – if you are using a squeeze page (i.e., the page contains a form)
  // false – if you are not using a squeeze page (i.e., the page does not contain a form)
  // 'both' – if you want to set both the cookie and the hidden field value (i.e., the page has a form and you also want to set a cookie)

  const squeezePage = true; // true / false / 'both'
  const expName = '1004'; //experiment name should be 1001, 1002, 1003 etc.
  const variantName = `#` + expName + `_variant`; //variantName should be _variant, _true_control etc.
  const clientDomain = '.signinapp.com'; //domain should be .spiralyze.com


  /***********************************
  ************************************
  DO NOT TOUCH
  BEYOND THIS LINE
  ******************************
  ******************************/
  const formHiddenValue = variantName;
  if (squeezePage === true) {
    window.squeezePageValue = formHiddenValue;
  } else if (squeezePage === false) {
    hiddenValue(expName, variantName);
  } else if (squeezePage === 'both') {
    hiddenValue(expName, variantName);
    window.squeezePageValue = formHiddenValue;
  }
  function hiddenValue(currentExperimentName, currentExperimentValue) {
    function setCookie(name, value, days) {
      var expires = "";
      if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
      }
      document.cookie = name + "=" + (value || "") + expires + ";domain=" + clientDomain + ";path=/";
    }

    function getCookie(name) {
      var nameEQ = name + "=";
      var ca = document.cookie.split(';');
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
      }
      return null;
    }

    var ExistingExperimentName = getCookie('ExperimentName');
    var ExistingExperimentValue = getCookie('ExperimentValue');
    var ExistingExperimentNameList = ExistingExperimentName ? ExistingExperimentName.split(',') : [];

    if (!ExistingExperimentName) {
      setCookie('ExperimentName', currentExperimentName, 1);
      setCookie('ExperimentValue', currentExperimentValue, 1);
    } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) == -1) {
      setCookie('ExperimentName', ExistingExperimentName + ',' + currentExperimentName, 1);
      setCookie('ExperimentValue', ExistingExperimentValue + ',' + currentExperimentValue, 1);
    } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) > -1) {
      var existingNames = ExistingExperimentName.split(',');
      var existingValues = ExistingExperimentValue.split(',');
      var index = existingNames.indexOf(currentExperimentName);
      existingValues[index] = currentExperimentValue;
      setCookie('ExperimentName', existingNames.join(','), 1);
      setCookie('ExperimentValue', existingValues.join(','), 1);
    }
  }
}());