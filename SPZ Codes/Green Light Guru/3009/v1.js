/* #3009 | Greenlight Guru | Contact | Multi-step Form (VARIANT) */
(function () {
  "use strict";

  /* ===== Config ===== */
  const CONFIG = {
    debug: false,
    experiment: "3009",
    urlMatch: "/contact-sales-multi-product",
    bodyClass: "spz_3009_v",
    rootAttr: "data-spz-exp",
    rootClass: "spz-form-section",
    injectSelector: "section.u4m-form-2, section.u4m-form",
    injectPosition: "beforebegin",
    controlHiddenClass: "spz-original-hidden",
    /* Contact page renders the HubSpot form into .u4m-form-2 .form. There is no .form-wrapper. */
    formReadySelector: ".u4m-form-2 .form form, .u4m-form .form form, .form-wrapper form",
    formWrapperSelector: ".form-wrapper",
    formHostSelector: ".u4m-form-2 .form, .u4m-form .form",
    formPrivateSelector: ".hs-form-private",
    formSlotClass: "spz-form-target",
    cardSelector: ".spz-form-card",
    softwareClass: "spz-software",
    nextClass: "spz-3009-form-next",
    backClass: "spz-3009-form-back",
    demoSelectName: "demo_product_dropdown",
    storageKey: "spz_3009_contact_form",
    stepCount: 3,
    homeUrl: "https://www.greenlight.guru/",
    submitText: "SUBMIT",
    inputSelector: "input.hs-input, select.hs-input, textarea.hs-input",
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    waitTimeout: 15000,
    reapplyDelays: [600, 1500],
    errorClass: "spz-error",
    errorClearedClass: "spz-error-cleared"
  };

  /* ===== Content (all copy and per-item data live here) ===== */
  const CONTENT = {
    logoText: "greenlight guru",
    heroTitleAccent: "Improve speed & ensure compliance",
    heroTitleRest: "across the entire medical device lifecycle",
    heroDescription: "Get a product demo. See how to automate audit trails, risk management, product dev, survey data capture, etc. Get pricing & current promotions.",
    formTitle: "Contact Sales",
    formSubtitle: "What software are you interested in?",
    nextText: "Next",
    backText: "Back",
    softwareError: "Please select an option to continue.",
    stepImages: {
      one: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1793806729/greenlightguru/3009/step_6.svg",
      two: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1793806727/greenlightguru/3009/step_5.svg",
      three: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1793806725/greenlightguru/3009/step_4.svg"
    },
    software: [
      { key: "quality", label: "Quality Management Software", iconClass: "spz-software-icon-qms", match: "quality" },
      { key: "clinical", label: "Clinical Data Capture Software", iconClass: "spz-software-icon-cdc", match: "clinical" }
    ],
    logosTitle: "1,100+ of the world\u2019s leading MedTech companies trust Greenlight Guru",
    logos: [
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/mediview.png", alt: "MediView" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/milliken.png", alt: "Milliken" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/puzzle_medical.png", alt: "Puzzle Medical Devices" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/zyris.png", alt: "Zyris" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/c2dx.png", alt: "C2Dx" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/photonicare.png", alt: "PhotoniCare" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/astrego.png", alt: "Astrego Diagnostics" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/canterburry_scientific.png", alt: "Canterbury Scientific" },
      { url: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/3008/glucoset.png", alt: "GlucoSet" }
    ],
    footer: {
      copyright: "© 2026 Greenlight Guru. All rights reserved.",
      legalText: "Legal Info",
      legalHref: "https://www.greenlight.guru/legal",
      social: [
        { name: "Facebook", href: "https://www.facebook.com/greenlightguru" },
        { name: "LinkedIn", href: "https://www.linkedin.com/company/greenlight-guru" },
        { name: "Twitter", href: "https://twitter.com/greenlightguru" }
      ]
    },
    emailError: "Please enter a valid email address.",
    requiredError: "Please complete this required field.",
    fieldLabels: {
      hs_email: "Work Email",
      hs_firstname: "First Name",
      hs_lastname: "Last Name",
      hs_phone: "Phone",
      hs_dropdown_country: "Country",
      hs_company: "Company Name",
      hs_what_describes_your_organization_best_: "Organization Type",
      hs_demo_product_dropdown: "Choose Software for Demo",
      hs_canadian_province: "Province",
      hs_us_state: "State",
      hs_are_you_planning_a_clinical_study__registry__or_a_survey_: "Are You Planing A Clinical Study, Registry, Or A Survey?",
      hs_number_of_products_to_market: "Number of products to market",
      hs_what_types_of_products_does_your_pharmaceutical_company_develop_: "What types of products does your pharmaceutical company develop?",
      hs_what_is_your_role_at_your_academic_institution_: "What is your role at your academic institution?"
    }
  };

  /* Which wizard step each HubSpot field belongs to (by field-wrapper class). */
  const FIELD_STEP_MAP = {
    hs_demo_product_dropdown: 1,
    hs_email: 2,
    hs_firstname: 2,
    hs_lastname: 2,
    hs_what_describes_your_organization_best_: 2,
    hs_are_you_planning_a_clinical_study__registry__or_a_survey_: 2,
    hs_simd_samd_hardware: 2,
    hs_number_of_products_to_market: 2,
    hs_what_types_of_products_does_your_pharmaceutical_company_develop_: 2,
    hs_what_is_your_role_at_your_academic_institution_: 2,
    hs_dropdown_country: 3,
    hs_us_state: 3,
    hs_canadian_province: 3,
    hs_phone: 3,
    hs_company: 3
  };
  const STEP_CLASS_LIST = ["spz-step-1", "spz-step-2", "spz-step-3"];
  const ALWAYS_REQUIRED = ["email", "firstname", "lastname"];

  /* ===== Helpers ===== */
  /* Namespaced logger — flip CONFIG.debug to reveal the full lifecycle. */
  const log = (...args) => {
    if (CONFIG.debug) console.log("[SPZ-3009]", ...args);
  };

  /* Resolves once the selector exists (MutationObserver + timeout fail-safe). */
  const waitForElement = (selector, timeout) =>
    new Promise((resolve, reject) => {
      const existing = document.querySelector(selector);
      if (existing) return resolve(existing);
      const observer = new MutationObserver(() => {
        const found = document.querySelector(selector);
        if (found) {
          observer.disconnect();
          resolve(found);
        }
      });
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
      setTimeout(() => {
        observer.disconnect();
        reject(new Error("timeout: " + selector));
      }, timeout || CONFIG.waitTimeout);
    });

  /* Binds an event/marker only once per element by stamping a dataset key. */
  const boundOnce = (element, key) => {
    const dataKey = "spz3009" + key;
    if (element.dataset[dataKey] === "1") return false;
    element.dataset[dataKey] = "1";
    return true;
  };

  /* ===== HTML builders ===== */
  const heroTopHTML = () => `
      <div class="spz-form-hero">
        <div class="spz-form-hero-inner">
          <a class="spz-form-logo" href="${CONFIG.homeUrl}" aria-label="Greenlight Guru home"><svg xmlns="http://www.w3.org/2000/svg" width="174" height="32" viewBox="0 0 174 32" fill="none">
  <g clip-path="url(#clip0_spz3009_logo)">
    <path d="M22.7235 5.03624C22.0304 5.69506 16.387 10.5666 16.387 10.5666H8.57438L9.29358 6.77553H17.3817L17.1245 8.29082L21.8264 3.96329L18.5107 0L18.271 1.41082H10.7784C7.49848 1.41082 2.86815 3.91153 2.86815 10.4188C2.85395 11.5096 3.11977 12.5866 3.64148 13.552C2.911 13.8212 2.27712 14.2921 1.81761 14.907C1.3581 15.522 1.09294 16.2541 1.05468 17.0136C1.03154 18.0078 1.29618 18.9882 1.81835 19.8428C1.24166 20.7116 0.835248 21.6769 0.619681 22.6899C0.494014 23.3045 0.308414 24.2908 0.094781 25.3299C-0.349886 27.5445 0.663181 31.1445 5.42788 31.1445H15.2753C18.0931 31.1445 19.1062 29.5699 19.5683 27.3986C20.0303 25.2254 20.2623 24.3256 20.5997 22.7078C21.026 20.656 20.3068 16.8056 15.2666 16.8056H9.30228C9.27906 16.4437 9.17934 16.0903 9.00938 15.7675H15.3739C18.3686 15.7675 21.7993 14.1666 22.9555 9.49365C23.0857 8.86369 23.1775 8.22902 23.231 7.58965C23.3731 6.44706 23.3276 5.60753 22.7235 5.03624ZM14.8674 22.0668L13.979 25.8833H5.76525L6.65458 22.0668H14.8674ZM39.1046 22.0847C38.3757 25.5464 35.9494 26.5675 32.7768 26.5675C31.2016 26.6044 29.6369 26.309 28.19 25.7016L29.8256 22.9496C30.6956 23.3214 31.64 23.5012 32.5902 23.4776C33.8256 23.4776 34.4298 23.1228 34.6077 22.3351L34.7043 21.92C34.202 22.0734 33.676 22.1406 33.1499 22.1186C32.6416 22.1396 32.1343 22.0574 31.6603 21.8773C31.1863 21.6972 30.756 21.4232 30.3966 21.0725C30.0371 20.7219 29.7565 20.3023 29.5725 19.8405C29.3885 19.3786 29.3052 18.8845 29.3277 18.3896C29.3892 16.6915 29.9814 15.0521 31.0252 13.6904C32.279 12.1751 34.1804 11.3449 36.803 11.3449C38.3309 11.3193 39.8466 11.6146 41.2467 12.2108L39.1046 22.0847ZM36.0471 13.8447C35.3182 13.8447 34.7943 14.2776 34.3941 15.3421C34.037 16.3559 33.8274 17.4134 33.7715 18.4838C33.7715 19.3496 34.0915 19.7035 34.8474 19.7035C34.9937 19.7054 35.1358 19.6853 35.2737 19.6433L36.4385 13.9228C36.3137 13.8749 36.1812 13.8485 36.0471 13.8447ZM48.3305 14.4094C48.0938 14.2523 47.8267 14.1436 47.5456 14.0899C47.2645 14.0361 46.975 14.0386 46.6949 14.0969L44.9974 22.1449H40.4734L42.5982 12.1675C44.3047 11.5582 46.113 11.2645 47.9303 11.3016C48.5451 11.2941 49.1586 11.3202 49.7708 11.3798L48.3305 14.4094ZM58.8362 17.4805L52.6147 18.2852C52.7569 19.1511 53.5041 19.4278 54.3306 19.4278C55.3502 19.4019 56.3561 19.1935 57.2982 18.8132L57.7081 21.5134C56.3042 22.0988 54.7906 22.3937 53.2634 22.3793C50.1352 22.3793 48.4552 20.5704 48.4552 18.0518C48.4689 16.4877 49.002 14.9699 49.9748 13.7252C50.5623 12.9781 51.3224 12.3765 52.1934 11.969C53.0644 11.5615 54.0218 11.3596 54.9879 11.3798C55.5523 11.3287 56.1213 11.3987 56.6549 11.585C57.1884 11.7712 57.6735 12.0691 58.076 12.4576C58.4785 12.8462 58.7886 13.316 58.9844 13.8339C59.1802 14.3518 59.257 14.9052 59.2094 15.4551C59.175 16.143 59.0496 16.8238 58.8362 17.4805ZM54.3925 13.8381C53.6288 13.8381 53.1213 14.4433 52.8187 15.2565C52.6963 15.5815 52.6164 15.9162 52.579 16.2607L55.0681 15.9059C55.1435 15.6235 55.1842 15.3318 55.1919 15.04C55.103 14.3134 54.899 13.8456 54.348 13.8456L54.3925 13.8381ZM70.2671 17.4805L64.0446 18.2852C64.1867 19.1511 64.9339 19.4278 65.7604 19.4278C66.78 19.4019 67.786 19.1935 68.7281 18.8132L69.138 21.5134C67.734 22.0988 66.2204 22.3937 64.6933 22.3793C61.5651 22.3793 59.8851 20.5704 59.8851 18.0518C59.8988 16.4877 60.4318 14.9699 61.4046 13.7252C61.9921 12.9781 62.7522 12.3765 63.6232 11.969C64.4942 11.5615 65.4517 11.3596 66.4178 11.3798C66.9822 11.3285 67.5514 11.3985 68.085 11.5846C68.6187 11.7708 69.104 12.0687 69.5066 12.4573C69.9092 12.8458 70.2193 13.3157 70.4152 13.8336C70.6111 14.3516 70.6879 14.9051 70.6402 15.4551C70.6059 16.143 70.4805 16.8238 70.2671 17.4805ZM65.7691 13.8456C65.0055 13.8456 64.498 14.4518 64.1964 15.2649C64.0864 15.5874 64.0175 15.9219 63.9914 16.2607L66.4806 15.9059C66.556 15.6235 66.5966 15.3318 66.6043 15.04C66.5695 14.3134 66.3288 13.8456 65.7691 13.8456ZM82.4703 15.1181L80.9497 22.1449H76.4353L77.9463 14.9449C77.9544 14.8585 77.9544 14.7716 77.9463 14.6852C77.9463 14.2871 77.6794 14.0358 77.1197 14.0358C76.9019 14.0433 76.6854 14.0637 76.4701 14.0969L74.7553 22.1449H70.2844L72.4082 12.1675C74.1209 11.58 75.9255 11.287 77.7413 11.3016C81.1188 11.3016 82.5321 12.384 82.5321 14.1751C82.5411 14.4907 82.5205 14.805 82.4703 15.1181ZM86.914 22.1449H82.4084L85.697 6.69835H90.2036L86.914 22.1449ZM92.9576 22.1449H88.4249L90.656 11.5351H95.18L92.9576 22.1449ZM93.1983 10.3849C92.9619 10.4062 92.7235 10.3811 92.4972 10.3113C92.271 10.2414 92.0613 10.1281 91.8807 9.97814C91.7001 9.82814 91.5521 9.64447 91.4455 9.43792C91.3389 9.23138 91.2759 9.00616 91.2601 8.77553C91.3361 8.12565 91.6612 7.5276 92.1703 7.10084C92.6794 6.67408 93.3351 6.45002 94.0064 6.47341C94.2476 6.44608 94.492 6.46712 94.7245 6.53524C94.957 6.60335 95.1728 6.71709 95.3584 6.86946C95.5441 7.02182 95.6957 7.20958 95.804 7.42117C95.9123 7.63277 95.975 7.8637 95.9881 8.09976C95.9076 8.75419 95.5746 9.35435 95.0566 9.77866C94.5386 10.203 93.8743 10.4197 93.1983 10.3849ZM104.673 22.0847C103.944 25.5464 101.517 26.5675 98.3439 26.5675C96.769 26.6042 95.2046 26.3089 93.758 25.7016L95.3936 22.9496C96.2636 23.3214 97.2071 23.5012 98.1583 23.4776C99.3927 23.4776 99.9978 23.1228 100.175 22.3351L100.273 21.92C99.7703 22.0736 99.2437 22.1408 98.717 22.1186C98.1988 22.1489 97.6799 22.0719 97.1946 21.8926C96.7092 21.7132 96.2685 21.4357 95.9014 21.0783C95.5343 20.7209 95.2493 20.2918 95.0651 19.8192C94.8809 19.3467 94.8018 18.8415 94.8329 18.3369C94.8942 16.6389 95.4868 14.9997 96.5314 13.6386C97.7842 12.1233 99.6866 11.2932 102.308 11.2932C103.836 11.2676 105.352 11.5629 106.752 12.1591L104.673 22.0847ZM101.579 13.8456C100.85 13.8456 100.327 14.2786 99.9263 15.3431C99.5631 16.3505 99.3449 17.4021 99.2777 18.4678C99.2777 19.3327 99.5967 19.6875 100.353 19.6875C100.498 19.6894 100.641 19.669 100.78 19.6264L102.015 13.8984C101.875 13.854 101.726 13.8361 101.579 13.8456ZM118.111 14.9195L116.574 22.1365H112.05L113.587 14.8932C113.595 14.8068 113.595 14.7198 113.587 14.6334C113.587 14.2184 113.329 13.9671 112.698 13.9671C112.505 13.9633 112.315 13.9893 112.13 14.0452L110.415 22.128H105.891L109.187 6.68047H113.765L112.673 11.7176C113.412 11.4631 114.189 11.3286 114.973 11.3195C117.24 11.3195 118.227 12.4442 118.227 13.9925C118.22 14.3049 118.181 14.614 118.111 14.9195ZM126.208 14.4348H124.733L123.844 18.5449C123.817 18.6679 123.796 18.7918 123.782 18.9167C123.776 18.9845 123.785 19.0528 123.81 19.1165C123.834 19.1803 123.873 19.2379 123.924 19.2852C123.974 19.3325 124.034 19.3684 124.101 19.3901C124.167 19.4118 124.237 19.4189 124.307 19.4108C124.615 19.4136 124.919 19.3449 125.196 19.2113L124.626 21.9031C123.917 22.1928 123.155 22.34 122.387 22.336C120.183 22.336 119.213 21.1934 119.213 19.6348C119.218 19.3442 119.251 19.0546 119.311 18.7699L120.2 14.4433H119.098L119.702 11.5529H120.876L121.302 9.48423L126.076 8.42071L125.32 11.536H126.795L126.208 14.4348ZM140.767 22.0847C140.038 25.5464 137.612 26.5675 134.439 26.5675C132.864 26.6044 131.299 26.309 129.852 25.7016L131.488 22.9496C132.361 23.3223 133.308 23.5025 134.261 23.4776C135.497 23.4776 136.101 23.1228 136.279 22.3351L136.376 21.92C135.874 22.0735 135.347 22.1407 134.821 22.1186C134.303 22.1489 133.784 22.0719 133.299 21.8926C132.813 21.7132 132.372 21.4357 132.005 21.0783C131.638 20.7209 131.353 20.2918 131.169 19.8192C130.985 19.3467 130.906 18.8415 130.937 18.3369C130.999 16.6391 131.591 15.0001 132.634 13.6386C133.888 12.1233 135.79 11.2932 138.412 11.2932C139.94 11.2676 141.456 11.5629 142.856 12.1591L140.767 22.0847ZM137.674 13.8456C136.946 13.8456 136.421 14.2786 136.021 15.3431C135.657 16.3502 135.439 17.4019 135.373 18.4678C135.373 19.3327 135.692 19.6875 136.448 19.6875C136.594 19.6894 136.736 19.669 136.874 19.6264L138.11 13.8984C137.969 13.854 137.821 13.8361 137.674 13.8456ZM152.669 21.5134C150.962 22.1252 149.153 22.4179 147.336 22.3793C144.341 22.3793 142.687 21.5915 142.687 19.488C142.691 19.0977 142.733 18.7112 142.812 18.3285L144.269 11.5784H148.793L147.274 18.6842C147.266 18.782 147.266 18.8801 147.274 18.9779C147.274 19.2715 147.433 19.4447 147.941 19.4447C148.173 19.4513 148.404 19.4184 148.624 19.3506L150.304 11.5614H154.811L152.669 21.5134ZM161.601 14.4094C161.364 14.2524 161.097 14.1438 160.816 14.0901C160.535 14.0363 160.246 14.0387 159.966 14.0969L158.269 22.1449H153.762L155.886 12.1675C157.592 11.5581 159.401 11.2644 161.219 11.3016C161.834 11.2941 162.447 11.3202 163.058 11.3798L161.601 14.4094ZM171.822 21.5134C170.116 22.1252 168.307 22.4179 166.49 22.3793C163.494 22.3793 161.84 21.5915 161.84 19.488C161.845 19.0984 161.887 18.7118 161.966 18.3285L163.423 11.5784H167.983L166.463 18.6842C166.455 18.782 166.455 18.8801 166.463 18.9779C166.463 19.2715 166.622 19.4447 167.13 19.4447C167.362 19.4513 167.593 19.4184 167.814 19.3506L169.493 11.5614H174L171.822 21.5134Z" fill="#31D57C"/>
  </g>
  <defs>
    <clipPath id="clip0_spz3009_logo">
      <rect width="174" height="32" fill="white"/>
    </clipPath>
  </defs>
</svg></a>
          <div class="spz-hero-copy">
            <h1 class="spz-hero-title"><span>${CONTENT.heroTitleAccent}</span> ${CONTENT.heroTitleRest}</h1>
            <p class="spz-hero-description">${CONTENT.heroDescription}</p>
          </div>
          <div class="spz-form-card" data-spz-step="1">
            <div class="spz-form-steps-wrap">
              <img class="spz-form-steps spz-form-steps-1" src="${CONTENT.stepImages.one}" alt="Step 1 of 3">
              <img class="spz-form-steps spz-form-steps-2" src="${CONTENT.stepImages.two}" alt="Step 2 of 3">
              <img class="spz-form-steps spz-form-steps-3" src="${CONTENT.stepImages.three}" alt="Step 3 of 3">
            </div>
            <div class="spz-form-heading">
              <h2 class="spz-form-title">${CONTENT.formTitle}</h2>
              <p class="spz-form-subtitle">${CONTENT.formSubtitle}</p>
            </div>
            <div class="spz-form-target"></div>
          </div>
        </div>
      </div>`;

  const logosStripHTML = () => {
    const logoImgs = CONTENT.logos.map((logo) => `<img class="spz-social-logo" src="${logo.url}" alt="${logo.alt}">`).join("");
    const logoSet = `<div class="spz-social-set">${logoImgs}</div>`;
    return `
      <div class="spz-social">
        <p class="spz-social-heading">${CONTENT.logosTitle}</p>
        <div class="spz-social-viewport">
          <div class="spz-social-track">${logoSet}${logoSet}${logoSet}${logoSet}</div>
        </div>
      </div>`;
  };

  const socialIconHTML = (item) => `
      <a class="spz-site-footer-icon" href="${item.href}" target="_blank" rel="noopener nofollow" aria-label="${item.name}">
        <span class="spz-icon spz-icon-${item.name.toLowerCase()}"></span>
      </a>`;

  const footerHTML = () => `
      <footer class="spz-site-footer">
        <div class="spz-site-footer-inner">
          <div class="spz-site-footer-legal">
            <span>${CONTENT.footer.copyright}</span>
            <a href="${CONTENT.footer.legalHref}" target="_blank" rel="noopener">${CONTENT.footer.legalText}</a>
          </div>
          <div class="spz-site-footer-social">
            ${CONTENT.footer.social.map(socialIconHTML).join("")}
          </div>
        </div>
      </footer>`;

  const buildSectionHTML = () => `
      <section class="${CONFIG.rootClass}" ${CONFIG.rootAttr}="${CONFIG.experiment}">
        ${heroTopHTML()}
        ${logosStripHTML()}
        ${footerHTML()}
      </section>`;

  /* Step-1 software selection (custom cards that drive the HubSpot demo dropdown). */
  const softwareCardHTML = (item) => `
        <button type="button" class="spz-software-card" data-software="${item.key}" aria-pressed="false">
          <span class="spz-software-radio" aria-hidden="true"></span>
          <span class="spz-software-icon ${item.iconClass}" aria-hidden="true"></span>
          <span class="spz-software-label">${item.label}</span>
        </button>`;

  const softwareStepHTML = () => `
      <div class="${CONFIG.softwareClass}" data-spz-step="1">
        <div class="spz-software-grid">
          ${CONTENT.software.map(softwareCardHTML).join("")}
        </div>
        <p class="spz-software-error" role="alert">${CONTENT.softwareError}</p>
      </div>`;

  const nextButtonHTML = () => `<button type="button" class="${CONFIG.nextClass}">${CONTENT.nextText}</button>`;

  const backButtonHTML = () => `
      <button type="button" class="${CONFIG.backClass}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6.6665 12L2.6665 8L6.6665 4L7.59984 4.96667L5.23317 7.33333H13.3332V8.66667H5.23317L7.59984 11.0333L6.6665 12Z" fill="#46524F"/>
        </svg>        
        <span>${CONTENT.backText}</span>
      </button>`;

  /* ===== Field error helpers (ported from #3011, drive the red states) ===== */
  /* Cache HubSpot / custom error copy so it can persist through focus. */
  const cacheFieldErrorText = (wrap) => {
    const source = wrap.querySelector(".spz-error-msg, .hs-error-msgs .hs-error-msg, .hs-error-msgs label, .hs-error-msgs li");
    const text = source && source.textContent ? source.textContent.trim() : "";
    if (text) wrap.dataset.spz3009ErrorText = text;
  };

  /* If HubSpot drops the error list on focus, keep our copy visible. */
  const persistFieldErrorMessage = (wrap) => {
    if (!wrap.classList.contains(CONFIG.errorClass) && !wrap.classList.contains("spz-invalid")) return;
    if (wrap.querySelector(".hs-error-msgs, :scope > .spz-error-msg")) return;
    const text = wrap.dataset.spz3009ErrorText;
    if (!text) return;
    const msg = document.createElement("p");
    msg.className = "spz-error-msg";
    msg.setAttribute("role", "alert");
    msg.textContent = text;
    wrap.appendChild(msg);
  };

  /* Stamp error class (red border + message stay through hover/focus). */
  const markFieldError = (wrap) => {
    if (!wrap) return;
    delete wrap.dataset.spz3009ErrorDismissed;
    wrap.classList.remove(CONFIG.errorClearedClass);
    wrap.classList.add(CONFIG.errorClass);
    cacheFieldErrorText(wrap);
  };

  /* Clear error visuals once the user starts typing — default states take over. */
  const dismissFieldError = (wrap) => {
    if (!wrap) return;
    wrap.classList.remove(CONFIG.errorClass, "spz-invalid");
    wrap.classList.add(CONFIG.errorClearedClass);
    wrap.dataset.spz3009ErrorDismissed = "1";
    const msg = wrap.querySelector(":scope > .spz-error-msg");
    if (msg) msg.remove();
    const choiceError = wrap.querySelector(":scope > .hs-error-msgs[data-spz3009-choice-error]");
    if (choiceError) choiceError.remove();
  };

  const resetErrorDismissed = (form) => {
    form.querySelectorAll(".hs-form-field").forEach((wrap) => {
      wrap.classList.remove(CONFIG.errorClearedClass);
      delete wrap.dataset.spz3009ErrorDismissed;
    });
  };

  /* Keep .spz-error in sync with HubSpot validation without re-adding after dismiss. */
  const syncErrorStates = (form) => {
    form.querySelectorAll(".hs-form-field").forEach((wrap) => {
      if (wrap.dataset.spz3009ErrorDismissed === "1") return;
      const country = wrap.querySelector('select[name="dropdown_country"]');
      if (country && String(country.value || "").trim()) {
        wrap.querySelectorAll(".hs-error-msgs").forEach((el) => el.remove());
        country.classList.remove("error", "invalid");
        if (wrap.classList.contains(CONFIG.errorClass) || wrap.classList.contains("spz-invalid")) {
          dismissFieldError(wrap);
        }
        return;
      }
      const hasHsError = !!wrap.querySelector(".hs-error-msgs");
      const hasInvalidControl = !!wrap.querySelector(".hs-input.error, .hs-input.invalid");
      if (hasHsError || hasInvalidControl || wrap.classList.contains("spz-invalid")) {
        markFieldError(wrap);
        persistFieldErrorMessage(wrap);
      }
    });
  };

  /* Removes a custom (non-HubSpot) step error from one field. */
  const clearFieldStepError = (input) => {
    if (!input) return;
    const wrap = input.closest(".hs-form-field");
    if (!wrap) return;
    if (wrap.classList.contains(CONFIG.errorClass) || wrap.classList.contains("spz-invalid")) {
      dismissFieldError(wrap);
      return;
    }
    wrap.classList.remove("spz-invalid");
    const msg = wrap.querySelector(":scope > .spz-error-msg");
    if (msg) msg.remove();
  };

  /* Shows a custom step error (skips the message when HubSpot already flagged it). */
  const showFieldStepError = (input, message) => {
    if (!input) return;
    const wrap = input.closest(".hs-form-field");
    if (!wrap || wrap.querySelector(".hs-error-msgs")) {
      if (wrap) markFieldError(wrap);
      return;
    }
    wrap.classList.add("spz-invalid");
    let msg = wrap.querySelector(":scope > .spz-error-msg");
    if (!msg) {
      msg = document.createElement("p");
      msg.className = "spz-error-msg";
      msg.setAttribute("role", "alert");
      wrap.appendChild(msg);
    }
    msg.textContent = message;
    markFieldError(wrap);
  };

  /* ===== Step navigation ===== */
  /* Returns the active step number (1-3). */
  const currentStep = (form) => {
    for (let i = 0; i < STEP_CLASS_LIST.length; i += 1) {
      if (form.classList.contains(STEP_CLASS_LIST[i])) return i + 1;
    }
    return 1;
  };

  /* Switches the visible step and keeps the card header (stepper/subtitle/back) in sync. */
  const goToStep = (form, step) => {
    const clamped = Math.min(Math.max(step, 1), CONFIG.stepCount);
    STEP_CLASS_LIST.forEach((cls) => form.classList.remove(cls));
    form.classList.add("spz-step-" + clamped);
    form.dataset.spz3009Step = String(clamped);
    const card = form.closest(CONFIG.cardSelector);
    if (card) card.setAttribute("data-spz-step", String(clamped));
    /* Showing a step restarts the autofill animation and would otherwise
       mark every filled input as focused. */
    form.querySelectorAll(".hs-form-field.spz-focused").forEach((wrap) => {
      const field = wrap.querySelector(CONFIG.inputSelector);
      if (field && document.activeElement === field) return;
      wrap.classList.remove("spz-focused");
    });
    log("step", clamped);
  };

  /* Re-applies the step class if HubSpot ever re-rendered the form shell. */
  const ensureStepClass = (form) => {
    const present = STEP_CLASS_LIST.some((cls) => form.classList.contains(cls));
    if (!present) goToStep(form, Number(form.dataset.spz3009Step) || 1);
  };

  /* Stamps every field wrapper with the step it belongs to (by field class). */
  const fieldStepFor = (wrap) => {
    const keys = Object.keys(FIELD_STEP_MAP);
    for (let i = 0; i < keys.length; i += 1) {
      if (wrap.classList.contains(keys[i])) return FIELD_STEP_MAP[keys[i]];
    }
    return 2;
  };

  const assignSteps = (form) => {
    form.querySelectorAll(".hs-form-field").forEach((wrap) => {
      wrap.setAttribute("data-spz-step", String(fieldStepFor(wrap)));
    });
  };

  /* HubSpot inserts the follow-up questions during the select's change event.
     Stamp them before paint so they are not left hidden until an outside click. */
  const revealDependentFields = (form) => {
    assignSteps(form);
    addFloatingLabels(form);
    syncFieldStates(form);
  };

  const isFieldVisible = (element) => !!(element && element.getClientRects().length);

  /* A control counts as required if HubSpot marked it or it's always-required. */
  const isFieldRequired = (control) => {
    if (ALWAYS_REQUIRED.indexOf(control.name) !== -1) return true;
    if (control.required || control.getAttribute("required") !== null || control.getAttribute("aria-required") === "true") return true;
    const wrap = control.closest(".hs-form-field");
    return !!(wrap && wrap.querySelector(".hs-form-required"));
  };

  /* Validates one control (email pattern + required), surfacing a field error. */
  const validateControl = (control) => {
    const value = String(control.value || "").trim();
    if (control.name === "email") {
      if (!CONFIG.emailRegex.test(value)) {
        showFieldStepError(control, CONTENT.emailError);
        return false;
      }
      clearFieldStepError(control);
      return true;
    }
    if (isFieldRequired(control) && !value) {
      showFieldStepError(control, CONTENT.requiredError);
      return false;
    }
    clearFieldStepError(control);
    return true;
  };

  /* Checkbox / radio groups keep a value on each input even when none is checked. */
  const validateChoiceGroup = (wrap) => {
    const choices = wrap.querySelectorAll('input[type="checkbox"], input[type="radio"]');
    if (!choices.length) return null;
    const required = isFieldRequired(choices[0]);
    const anyChecked = Array.prototype.some.call(choices, (choice) => choice.checked);
    if (required && !anyChecked) {
      let list = wrap.querySelector(":scope > .hs-error-msgs");
      if (!list) {
        list = document.createElement("ul");
        list.className = "no-list hs-error-msgs inputs-list";
        list.setAttribute("role", "alert");
        list.dataset.spz3009ChoiceError = "1";
        const item = document.createElement("li");
        const label = document.createElement("label");
        label.className = "hs-error-msg hs-main-font-element";
        item.appendChild(label);
        list.appendChild(item);
        wrap.appendChild(list);
      }
      const label = list.querySelector(".hs-error-msg");
      if (label) label.textContent = CONTENT.requiredError;
      showFieldStepError(choices[0], CONTENT.requiredError);
      return false;
    }
    clearFieldStepError(choices[0]);
    return true;
  };

  /* Step 1 gate: a software card must be chosen before advancing. */
  const validateSoftwareStep = (form) => {
    const card = form.closest(CONFIG.cardSelector);
    const container = form.querySelector("." + CONFIG.softwareClass);
    const chosen = card && card.dataset.spz3009Software;
    if (chosen) {
      if (container) container.classList.remove("spz-invalid");
      return true;
    }
    if (container) container.classList.add("spz-invalid");
    return false;
  };

  /* Validates all visible required fields in the given step. */
  const validateStep = (form, step) => {
    if (step === 1) return validateSoftwareStep(form);
    let valid = true;
    form.querySelectorAll('.hs-form-field[data-spz-step="' + step + '"]').forEach((wrap) => {
      if (!isFieldVisible(wrap)) return;
      const choiceResult = validateChoiceGroup(wrap);
      if (choiceResult !== null) {
        if (!choiceResult) valid = false;
        return;
      }
      const control = wrap.querySelector(CONFIG.inputSelector);
      if (!control) return;
      if (!validateControl(control)) valid = false;
    });
    return valid;
  };

  /* After a blocked submit, jump to the earliest step that still has an error. */
  const routeToFirstErrorStep = (form) => {
    const steps = [];
    form.querySelectorAll(".hs-form-field[data-spz-step]").forEach((wrap) => {
      const hasError = wrap.classList.contains(CONFIG.errorClass) || wrap.classList.contains("spz-invalid") || !!wrap.querySelector(".hs-error-msgs");
      if (hasError) steps.push(Number(wrap.getAttribute("data-spz-step")));
    });
    if (!steps.length) return;
    const earliest = Math.min.apply(null, steps);
    if (earliest < currentStep(form)) goToStep(form, earliest);
  };

  const goNext = (form) => {
    const step = currentStep(form);
    if (step >= CONFIG.stepCount) return;
    if (!validateStep(form, step)) return;
    if (step === 1) applySelectedSoftware(form);
    goToStep(form, step + 1);
  };

  const goBack = (form) => goToStep(form, currentStep(form) - 1);

  /* ===== Step-1 software selection wiring ===== */
  /* Maps the chosen card onto the HubSpot demo_product_dropdown option. */
  const setDemoProduct = (form, key) => {
    const select = form.querySelector('select[name="' + CONFIG.demoSelectName + '"]') || form.querySelector(".hs_demo_product_dropdown select");
    if (!select) return;
    const want = key === "quality" ? "quality" : "clinical";
    let option = Array.from(select.options).find((opt) => opt.value && String(opt.textContent || "").toLowerCase().indexOf(want) !== -1);
    if (!option) {
      const filled = Array.from(select.options).filter((opt) => opt.value);
      option = key === "quality" ? filled[0] : filled[1] || filled[0];
    }
    if (!option) return;
    if (select.value === option.value) return;
    select.value = option.value;
    triggerHubSpotChange(select);
  };

  /* Applies the remembered software choice to the live form. */
  const applySelectedSoftware = (form) => {
    const card = form.closest(CONFIG.cardSelector);
    const key = card && card.dataset.spz3009Software;
    if (key) setDemoProduct(form, key);
  };

  /* Click handler for a software card: toggle selection + sync the hidden dropdown. */
  const selectSoftwareCard = (form, key) => {
    const container = form.querySelector("." + CONFIG.softwareClass);
    if (!container) return;
    container.querySelectorAll(".spz-software-card").forEach((card) => {
      const on = card.dataset.software === key;
      card.classList.toggle("is-selected", on);
      card.setAttribute("aria-pressed", on ? "true" : "false");
    });
    container.classList.remove("spz-invalid");
    const cardShell = form.closest(CONFIG.cardSelector);
    if (cardShell) cardShell.dataset.spz3009Software = key;
    setDemoProduct(form, key);
    saveFormState(form);
  };

  /* Injects the software cards as the first grid item (step 1 only). */
  const injectSoftwareStep = (form) => {
    if (form.querySelector("." + CONFIG.softwareClass)) return;
    form.insertAdjacentHTML("afterbegin", softwareStepHTML());
    const container = form.querySelector("." + CONFIG.softwareClass);
    container.querySelectorAll(".spz-software-card").forEach((card) => {
      card.addEventListener("click", () => selectSoftwareCard(form, card.dataset.software));
    });
  };

  /* Injects the custom Next + Back controls after the native submit (once). */
  const injectStepControls = (form) => {
    if (form.querySelector("." + CONFIG.nextClass)) return;
    const submit = form.querySelector(".hs_submit");
    if (submit) submit.insertAdjacentHTML("afterend", nextButtonHTML() + backButtonHTML());
    else form.insertAdjacentHTML("beforeend", nextButtonHTML() + backButtonHTML());
    const next = form.querySelector("." + CONFIG.nextClass);
    const back = form.querySelector("." + CONFIG.backClass);
    if (next) next.addEventListener("click", () => goNext(form));
    if (back) back.addEventListener("click", () => goBack(form));
  };

  /* ===== Pre-population (always open on step 1, but keep prior values) ===== */
  /* Saves the current field values so a refresh can restore them. */
  const saveFormState = (form) => {
    try {
      const data = {};
      form.querySelectorAll("input[name], select[name], textarea[name]").forEach((control) => {
        if (control.type === "hidden" || control.type === "submit" || control.type === "button") return;
        if (control.type === "checkbox" || control.type === "radio") {
          if (control.checked) data[control.name] = control.value;
          return;
        }
        if (control.name && String(control.value || "").length) data[control.name] = control.value;
      });
      const card = form.closest(CONFIG.cardSelector);
      if (card && card.dataset.spz3009Software) data.__software = card.dataset.spz3009Software;
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
    } catch (err) {
      /* storage unavailable — non-fatal */
    }
  };

  /* Restores saved values once (without overwriting HubSpot's own prefill). */
  const restoreFormState = (form) => {
    if (form.dataset.spz3009Restored === "1") return;
    let data = null;
    try {
      data = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "null");
    } catch (err) {
      data = null;
    }
    form.dataset.spz3009Restored = "1";
    if (!data) return;
    Object.keys(data).forEach((name) => {
      if (name === "__software") return;
      const control = form.querySelector('[name="' + name + '"]');
      if (!control || control.type === "hidden") return;
      if (String(control.value || "").trim()) return;
      const optionExists = control.tagName !== "SELECT" || Array.from(control.options).some((opt) => opt.value === data[name]);
      if (!optionExists) return;
      control.value = data[name];
      control.dispatchEvent(new Event("input", { bubbles: true }));
      control.dispatchEvent(new Event("change", { bubbles: true }));
    });
    if (data.__software) selectSoftwareCard(form, data.__software);
    syncFieldStates(form);
  };

  const bindStateSaver = (form) => {
    if (!boundOnce(form, "StateSaver")) return;
    const save = () => saveFormState(form);
    form.addEventListener("input", save);
    form.addEventListener("change", save);
  };

  /* ===== Submit routing ===== */
  /* Blocks native submit until the final step (Enter on a field otherwise advances). */
  const bindSubmitRoute = (form) => {
    if (!boundOnce(form, "SubmitRoute")) return;
    form.addEventListener(
      "submit",
      (event) => {
        if (currentStep(form) >= CONFIG.stepCount) {
          resetErrorDismissed(form);
          protectCountryOnSubmit(form);
          window.setTimeout(() => {
            syncErrorStates(form);
            routeToFirstErrorStep(form);
          }, 60);
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        goNext(form);
      },
      true
    );
  };

  /* Enter inside a text field advances the step (except on the final step). */
  const bindEnterOnNames = (form) => {
    ["email", "firstname", "lastname", "company"].forEach((name) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input || !boundOnce(input, "StepEnter")) return;
      input.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.keyCode !== 13) return;
        if (currentStep(form) >= CONFIG.stepCount) return;
        event.preventDefault();
        goNext(form);
      });
    });
  };

  /* ===== Form layout / field tagging ===== */
  /* Places the country dropdown next to the phone field. */
  const reorderCountry = (form) => {
    if (form.dataset.spz3009CountryLayout === "1") return;
    const country = form.querySelector(".spz_dropdown_country_field");
    const phone = form.querySelector(".spz_phone_country_field");
    if (country && phone && phone.nextElementSibling !== country) {
      phone.insertAdjacentElement("afterend", country);
      form.dataset.spz3009CountryLayout = "1";
    }
  };

  /* Places the US/Canada region field beside Country so they share a row. */
  const reorderRegion = (form) => {
    const country = form.querySelector(".hs_dropdown_country");
    const region = form.querySelector(".hs_us_state, .hs_canadian_province");
    if (!country || !region) return;
    if (country.nextElementSibling === region) return;
    country.insertAdjacentElement("afterend", region);
  };

  /* Tags key fieldsets and keeps the country/region ordering. */
  const markFieldsets = (form) => {
    form.querySelectorAll("fieldset").forEach((fs) => {
      if (fs.querySelector(".hs_email") && !fs.classList.contains("spz_email_field")) fs.classList.add("spz_email_field");
      else if (fs.querySelector(".hs_phone")) fs.classList.add("spz_phone_country_field");
      else if (fs.querySelector(".hs_dropdown_country")) fs.classList.add("spz_dropdown_country_field");
    });
    reorderCountry(form);
    reorderRegion(form);
  };

  /* Blanks native select placeholder text (floating labels replace it). */
  const blankSelectPlaceholders = (form) => {
    form.querySelectorAll("select.hs-input").forEach((select) => {
      if (select.closest(".hs-fieldtype-intl-phone")) return;
      if (select === document.activeElement) return;
      const first = select.querySelector("option:first-child");
      if (first && first.value === "" && first.textContent) first.textContent = "";
    });
  };

  /* HubSpot injects .hs_us_state / .hs_canadian_province only after a country
     change. Geo-IP (VPN) prefills United States / Canada without firing
     change, so the region field is missing until the user toggles country.
     Ported from #3006 — does not run unless US/Canada is already selected
     and the region field is still missing. */
  const REGION_FIELD_SELECTOR = ".hs_us_state, .hs-us_state, .hs_canadian_province, .hs-canadian_province";
  const countryNeedsRegionField = (value) => value === "United States" || value === "Canada";
  const hasCountryRegionField = (form) => !!(form && form.querySelector(REGION_FIELD_SELECTOR));
  const getLiveForm = (form) => document.querySelector("." + CONFIG.formSlotClass + " " + CONFIG.formPrivateSelector) || form;

  const triggerHubSpotChange = (select) => {
    const jq = window.jQuery || window.$;
    if (jq && jq.fn && typeof jq.fn.trigger === "function") {
      jq(select).trigger("change");
      return;
    }
    select.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const getCountrySelect = (form) => form && form.querySelector('select[name="dropdown_country"]');

  /* Autofill / HubSpot can set country without a change event. Remember it so
     a later validation mutation cannot leave the field blank. */
  const rememberCountryValue = (form) => {
    const select = getCountrySelect(form);
    const value = select ? String(select.value || "").trim() : "";
    if (value && form.dataset.spz3009CountryClearedByUser !== "1") {
      form.dataset.spz3009CountryValue = value;
    }
  };

  const restoreCountryValue = (form, notifyHubSpot) => {
    const select = getCountrySelect(form);
    const saved = form.dataset.spz3009CountryValue;
    if (!select || !saved || form.dataset.spz3009CountryClearedByUser === "1") return;
    if (String(select.value || "").trim()) return;
    if (!Array.from(select.options).some((opt) => opt.value === saved)) return;
    select.value = saved;
    if (notifyHubSpot) {
      form.dataset.spz3009PhoneCountrySyncing = "1";
      triggerHubSpotChange(select);
      form.dataset.spz3009PhoneCountrySyncing = "";
    }
    const wrap = select.closest(".hs-form-field");
    if (wrap) dismissFieldError(wrap);
  };

  /* Browser autofill sets the <select> without a change event. True Control
     notifies HubSpot on prefill; without that, submit treats Country as empty. */
  const commitCountryToHubSpot = (form) => {
    const select = getCountrySelect(form);
    rememberCountryValue(form);
    const value = (select && String(select.value || "").trim()) || form.dataset.spz3009CountryValue || "";
    if (!select || !value || form.dataset.spz3009CountryClearedByUser === "1") return false;
    if (!Array.from(select.options).some((opt) => opt.value === value)) return false;
    form.dataset.spz3009PhoneCountrySyncing = "1";
    select.value = value;
    triggerHubSpotChange(select);
    form.dataset.spz3009PhoneCountrySyncing = "";
    form.dataset.spz3009CountryNotified = "1";
    return true;
  };

  const notifyCountryIfFilled = (form) => {
    if (!form || form.dataset.spz3009CountryNotified === "1") return;
    const select = getCountrySelect(form);
    if (!select || !String(select.value || "").trim()) return;
    commitCountryToHubSpot(form);
  };

  const clearFalseCountryError = (form) => {
    const select = getCountrySelect(form);
    if (!select || !String(select.value || "").trim()) return;
    const wrap = select.closest(".hs-form-field");
    if (wrap) {
      wrap.querySelectorAll(".hs-error-msgs").forEach((el) => el.remove());
      select.classList.remove("error", "invalid");
      dismissFieldError(wrap);
    }
    if (!form.querySelector(".hs-form-field .hs-error-msgs, .hs-form-field.spz-error, .hs-form-field.spz-invalid")) {
      form.querySelectorAll(".hs_error_rollup").forEach((el) => el.remove());
    }
  };

  /* Commit Country to HubSpot before it validates, then keep a false blank-error from sticking. */
  const protectCountryOnSubmit = (form) => {
    rememberCountryValue(form);
    form.dataset.spz3009RegionKickDone = "1";
    commitCountryToHubSpot(form);
    window.setTimeout(() => {
      restoreCountryValue(form, true);
      clearFalseCountryError(form);
    }, 50);
    window.setTimeout(() => {
      restoreCountryValue(form, true);
      clearFalseCountryError(form);
    }, 250);
  };

  const formHasValidationErrors = (form) => !!(form && form.querySelector(".hs-error-msgs, .spz-error, .spz-invalid"));

  const ensureCountryStateField = (form) => {
    if (!form) return;
    const select = getCountrySelect(form);
    if (!select || !countryNeedsRegionField(select.value)) return;
    if (hasCountryRegionField(form)) {
      form.dataset.spz3009RegionKickDone = "1";
      return;
    }
    if (form.dataset.spz3009RegionKickDone === "1") return;
    if (formHasValidationErrors(form)) return;
    if (select.dataset.spz3009RegionKicking === "1") return;

    rememberCountryValue(form);
    form.dataset.spz3009RegionKickDone = "1";
    select.dataset.spz3009RegionKicking = "1";
    triggerHubSpotChange(select);

    window.setTimeout(() => {
      const live = getLiveForm(form);
      const liveSelect = getCountrySelect(live);
      if (!liveSelect) return;
      if (hasCountryRegionField(live) || !countryNeedsRegionField(liveSelect.value)) {
        liveSelect.dataset.spz3009RegionKicking = "";
        restoreCountryValue(live);
        return;
      }
      const current = liveSelect.value || form.dataset.spz3009CountryValue || "";
      const other = Array.from(liveSelect.options).find((opt) => opt.value && opt.value !== current);
      form.dataset.spz3009PhoneCountrySyncing = "1";
      if (other) {
        liveSelect.value = other.value;
        triggerHubSpotChange(liveSelect);
        liveSelect.value = current;
        triggerHubSpotChange(liveSelect);
      } else {
        triggerHubSpotChange(liveSelect);
      }
      form.dataset.spz3009PhoneCountrySyncing = "";
      if (!String(liveSelect.value || "").trim()) restoreCountryValue(live);
      window.setTimeout(() => {
        liveSelect.dataset.spz3009RegionKicking = "";
        restoreCountryValue(live);
      }, 50);
    }, 120);
  };

  const watchCountryStateField = (form) => {
    const root = form && (form.closest("[data-hs-forms-root]") || form);
    if (!root || root.dataset.spz3009RegionWatch === "1") return;
    root.dataset.spz3009RegionWatch = "1";
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      const live = getLiveForm(form);
      if (!live) {
        if (attempts >= 40) clearInterval(timer);
        return;
      }
      rememberCountryValue(live);
      notifyCountryIfFilled(live);
      const select = getCountrySelect(live);
      if (hasCountryRegionField(live) || attempts >= 40 || live.dataset.spz3009RegionKickDone === "1") {
        clearInterval(timer);
        return;
      }
      if (formHasValidationErrors(live)) {
        clearInterval(timer);
        return;
      }
      if (select && select.value && !countryNeedsRegionField(select.value)) {
        clearInterval(timer);
        return;
      }
      if (select && countryNeedsRegionField(select.value)) ensureCountryStateField(live);
    }, 200);
  };

  /* Keep the intl-phone country <select> and dropdown_country in sync for
     United States / Canada (both directions). */
  const PHONE_COUNTRY_SYNC = {
    "United States": ["US"],
    Canada: ["CA"]
  };

  const phoneIsoToCountryName = (iso) => {
    const upper = String(iso || "").toUpperCase();
    if (upper === "US") return "United States";
    if (upper === "CA") return "Canada";
    return "";
  };

  const findPhoneCountryOption = (phoneSelect, countryName) => {
    const isos = PHONE_COUNTRY_SYNC[countryName];
    if (!isos || !phoneSelect) return null;
    const nameLower = countryName.toLowerCase();
    return Array.from(phoneSelect.options).find((opt) => {
      const val = String(opt.value || "").trim();
      const text = String(opt.textContent || "")
        .trim()
        .toLowerCase();
      if (isos.some((iso) => val.toUpperCase() === iso)) return true;
      if (val === countryName) return true;
      return text === nameLower || text.startsWith(nameLower + " ") || text.startsWith(nameLower + "+");
    });
  };

  const countryNameFromPhoneSelect = (phoneSelect) => {
    if (!phoneSelect) return "";
    const fromIso = phoneIsoToCountryName(phoneSelect.value);
    if (fromIso) return fromIso;
    const text = String(phoneSelect.selectedOptions[0] && phoneSelect.selectedOptions[0].textContent ? phoneSelect.selectedOptions[0].textContent : "")
      .trim()
      .toLowerCase();
    const val = String(phoneSelect.value || "").trim();
    return (
      Object.keys(PHONE_COUNTRY_SYNC).find((name) => {
        const nameLower = name.toLowerCase();
        return val === name || text === nameLower || text.startsWith(nameLower + " ") || text.startsWith(nameLower + "+");
      }) || ""
    );
  };

  const bindPhoneCountrySync = (form) => {
    const phoneSelect = form.querySelector(".hs_phone .hs-fieldtype-intl-phone select");
    const countrySelect = form.querySelector('select[name="dropdown_country"]');
    if (!phoneSelect || !countrySelect) return;
    if (form.dataset.spz3009PhoneCountrySyncing === "1") return;

    const applyPhoneFromCountry = () => {
      const countryName = countrySelect.value;
      if (!PHONE_COUNTRY_SYNC[countryName]) return;
      const opt = findPhoneCountryOption(phoneSelect, countryName);
      if (!opt || phoneSelect.value === opt.value) return;
      form.dataset.spz3009PhoneCountrySyncing = "1";
      phoneSelect.value = opt.value;
      triggerHubSpotChange(phoneSelect);
      form.dataset.spz3009PhoneCountrySyncing = "";
    };

    const applyCountryFromPhone = () => {
      const countryName = countryNameFromPhoneSelect(phoneSelect);
      if (!countryName || countrySelect.value === countryName) return;
      const opt = Array.from(countrySelect.options).find((o) => o.value === countryName);
      if (!opt) return;
      form.dataset.spz3009PhoneCountrySyncing = "1";
      countrySelect.value = countryName;
      triggerHubSpotChange(countrySelect);
      form.dataset.spz3009PhoneCountrySyncing = "";
    };

    if (boundOnce(phoneSelect, "PhoneCountrySync")) {
      phoneSelect.addEventListener("change", (event) => {
        if (form.dataset.spz3009PhoneCountrySyncing === "1") return;
        if (!countryNameFromPhoneSelect(phoneSelect)) return;
        const countryVal = countrySelect.value;
        const countryIsOther = countryVal && !PHONE_COUNTRY_SYNC[countryVal];
        if (countryIsOther && !event.isTrusted) return;
        applyCountryFromPhone();
      });
    }

    if (boundOnce(countrySelect, "PhoneCountrySync")) {
      countrySelect.addEventListener("change", () => {
        if (form.dataset.spz3009PhoneCountrySyncing === "1") return;
        if (!PHONE_COUNTRY_SYNC[countrySelect.value]) return;
        applyPhoneFromCountry();
      });
    }

    /* One-time settle only. Do not re-apply on every enhance/mutation. */
    if (form.dataset.spz3009PhoneCountrySettled === "1") return;
    if (PHONE_COUNTRY_SYNC[countrySelect.value]) {
      applyPhoneFromCountry();
      form.dataset.spz3009PhoneCountrySettled = "1";
      return;
    }
    if (countrySelect.value && !PHONE_COUNTRY_SYNC[countrySelect.value]) {
      form.dataset.spz3009PhoneCountrySettled = "1";
      return;
    }
    if (!String(countrySelect.value || "").trim() && countryNameFromPhoneSelect(phoneSelect)) {
      applyCountryFromPhone();
      form.dataset.spz3009PhoneCountrySettled = "1";
    }
  };

  /* Toggle US-selected on the HubSpot form when Country is United States or Canada
     (drives the country/state shared row). */
  const bindCountrySelect = (form) => {
    const select = form.querySelector('select[name="dropdown_country"]');
    if (!select) return;
    const hsForm = select.closest("form") || form;
    const toggle = () => {
      const isUSOrCanada = select.value === "United States" || select.value === "Canada";
      hsForm.classList.toggle("US-selected", isUSOrCanada);
    };
    toggle();
    rememberCountryValue(form);
    notifyCountryIfFilled(form);
    if (boundOnce(select, "Country")) {
      select.addEventListener("change", () => {
        toggle();
        if (form.dataset.spz3009PhoneCountrySyncing === "1") return;
        if (select.dataset.spz3009RegionKicking === "1") return;
        const value = String(select.value || "").trim();
        if (value) {
          form.dataset.spz3009CountryValue = value;
          delete form.dataset.spz3009CountryClearedByUser;
        } else {
          form.dataset.spz3009CountryClearedByUser = "1";
        }
      });
    }
    bindPhoneCountrySync(form);
    watchCountryStateField(form);
    ensureCountryStateField(form);
    restoreCountryValue(form);
  };

  /* Flags returning users (HubSpot hides the org field for them). */
  const detectReturningUser = (form) => {
    const org = form.querySelector('[name="what_describes_your_organization_best_"]');
    const wrap = org ? org.closest(".hs-form-field") : null;
    const hidden = wrap && getComputedStyle(wrap).display === "none";
    form.classList.toggle("returning-user", !!hidden);
  };

  /* Injects floating labels once per field. */
  const addFloatingLabels = (form) => {
    Object.keys(CONTENT.fieldLabels).forEach((cls) => {
      const wrap = form.querySelector("." + cls);
      if (!wrap) return;
      const input = wrap.querySelector(CONFIG.inputSelector);
      if (input && input.tagName !== "SELECT" && input.hasAttribute("placeholder")) input.setAttribute("placeholder", "");
      if (wrap.querySelector(":scope > .spz-float-label")) return;
      const label = document.createElement("span");
      label.className = "spz-float-label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = CONTENT.fieldLabels[cls];
      wrap.appendChild(label);
    });
  };

  /* Chrome paints :-webkit-autofill while a suggestion is only hovered. */
  const isAutofillPreview = (field) => {
    if (!field) return false;
    try {
      return field.matches(":-internal-autofill-previewed");
    } catch (err) {
      return false;
    }
  };

  /* Chrome's :autofill / :-webkit-autofill is not queryable in every browser. */
  const isAutofilled = (field) => {
    if (!field || field.tagName === "SELECT") return false;
    if (isAutofillPreview(field)) return false;
    try {
      if (field.matches(":autofill")) return true;
    } catch (err) {
      /* :autofill unsupported */
    }
    try {
      if (field.matches(":-webkit-autofill")) return true;
    } catch (err) {
      /* :-webkit-autofill unsupported */
    }
    try {
      if (field.matches(":-internal-autofill-selected")) return true;
    } catch (err) {
      /* :-internal-autofill-selected unsupported */
    }
    return false;
  };

  /* Keeps the filled/focused classes in sync (re-runs so async HubSpot prefill is caught). */
  const syncFieldStates = (form) => {
    form.querySelectorAll(CONFIG.inputSelector).forEach((field) => {
      const wrap = field.closest(".hs-form-field");
      if (!wrap) return;
      let previewSyncQueued = false;
      const sync = () => {
        if (isAutofillPreview(field)) {
          if (previewSyncQueued) return;
          previewSyncQueued = true;
          const started = Date.now();
          const retry = () => {
            if (isAutofillPreview(field) && Date.now() - started < 10000) {
              window.setTimeout(retry, 60);
              return;
            }
            previewSyncQueued = false;
            if (!isAutofillPreview(field)) sync();
          };
          window.setTimeout(retry, 60);
          return;
        }
        const filled = !!(field.value && String(field.value).trim().length) || isAutofilled(field);
        if (filled || wrap.classList.contains("hs_phone")) {
          wrap.classList.add("spz-filled");
          if (field.tagName === "SELECT") field.classList.remove("is-placeholder");
        } else {
          wrap.classList.remove("spz-filled");
        }
        if (document.activeElement !== field) wrap.classList.remove("spz-focused");
      };
      if (boundOnce(field, "State")) {
        field.addEventListener("focus", () => {
          wrap.classList.add("spz-focused");
          persistFieldErrorMessage(wrap);
        });
        field.addEventListener("blur", () => {
          const started = Date.now();
          const releaseFocus = () => {
            if (document.activeElement === field) return;
            if (isAutofillPreview(field) && Date.now() - started < 10000) {
              window.setTimeout(releaseFocus, 50);
              return;
            }
            wrap.classList.remove("spz-focused");
            sync();
          };
          window.setTimeout(releaseFocus, 250);
        });
        field.addEventListener("input", () => {
          if (field.tagName === "SELECT" && field.closest(".hs-fieldtype-intl-phone")) {
            sync();
            return;
          }
          if (wrap.classList.contains(CONFIG.errorClass) || wrap.classList.contains("spz-invalid")) {
            dismissFieldError(wrap);
          }
          sync();
        });
        field.addEventListener("change", () => {
          if (field.tagName === "SELECT" && field.closest(".hs-fieldtype-intl-phone")) {
            sync();
            return;
          }
          if (field.tagName === "SELECT" && String(field.value || "").trim() && (wrap.classList.contains(CONFIG.errorClass) || wrap.classList.contains("spz-invalid"))) {
            dismissFieldError(wrap);
          }
          sync();
        });
        field.addEventListener("animationstart", (event) => {
          if (event.animationName !== "spz3009autofill") return;
          if (isAutofillPreview(field)) return;
          wrap.classList.add("spz-filled");
          if (document.activeElement !== field) wrap.classList.remove("spz-focused");
        });
      }
      sync();
    });
  };

  /* Renames the native submit button label. */
  const setSubmitLabel = (form) => {
    const submit = form.querySelector('.hs_submit input.hs-button[type="submit"]') || form.querySelector(".hs_submit input.hs-button");
    if (submit && submit.value !== CONFIG.submitText) submit.value = CONFIG.submitText;
  };

  /* The page script clears disabled placeholder options on every select `change`
     by replacing their text nodes. Re-firing change from that rewrite loops forever
     and thrashes an open picker until the tab hangs. */
  const optionTextMutation = (mutation) => {
    const target = mutation.target;
    if (!target || !target.tagName) return false;
    if (target.tagName === "OPTION") return true;
    if (target.tagName !== "SELECT") return false;
    const nodes = [];
    mutation.addedNodes.forEach((node) => nodes.push(node));
    mutation.removedNodes.forEach((node) => nodes.push(node));
    return nodes.length > 0 && nodes.every((node) => node.nodeType === 3 || node.nodeName === "OPTION");
  };

  /* Runs every enhancement; re-runs on mutation + fixed delays for HubSpot's async render. */
  const enhanceForm = (form) => {
    let observer = null;
    let applyQueued = false;
    const apply = () => {
      if (observer) observer.disconnect();
      markFieldsets(form);
      blankSelectPlaceholders(form);
      detectReturningUser(form);
      assignSteps(form);
      injectSoftwareStep(form);
      injectStepControls(form);
      rememberCountryValue(form);
      bindCountrySelect(form);
      setSubmitLabel(form);
      addFloatingLabels(form);
      syncFieldStates(form);
      restoreCountryValue(form);
      syncErrorStates(form);
      bindSubmitRoute(form);
      bindEnterOnNames(form);
      applySelectedSoftware(form);
      ensureStepClass(form);
      if (observer) observer.observe(form, { childList: true, subtree: true });
    };
    const queueApply = () => {
      if (applyQueued) return;
      applyQueued = true;
      window.setTimeout(() => {
        applyQueued = false;
        apply();
      }, 50);
    };
    observer = new MutationObserver((mutations) => {
      if (mutations.every(optionTextMutation)) return;
      queueApply();
    });
    if (boundOnce(form, "DependentReveal")) {
      form.addEventListener("change", (event) => {
        const target = event.target;
        if (!target || target.tagName !== "SELECT") return;
        revealDependentFields(form);
      });
    }
    apply();
    goToStep(form, 1);
    bindStateSaver(form);
    CONFIG.reapplyDelays.forEach((delay) => setTimeout(apply, delay));
    /* Restore once HubSpot's selects have options, and re-sync after geo-detect. */
    setTimeout(() => restoreFormState(form), 700);
    setTimeout(() => bindPhoneCountrySync(form), 1500);
    log("form enhanced");
  };

  /* Relocates the live HubSpot form into the injected card. */
  const moveForm = (formSlot) => {
    const wrapper = document.querySelector(CONFIG.formWrapperSelector);
    if (wrapper && wrapper.querySelector("form") && !formSlot.contains(wrapper)) {
      formSlot.appendChild(wrapper);
      return true;
    }
    const formHost = document.querySelector(CONFIG.formHostSelector);
    if (formHost && formHost.querySelector("form") && !formSlot.contains(formHost)) {
      formSlot.appendChild(formHost);
      return true;
    }
    const formPrivate = document.querySelector(CONFIG.formPrivateSelector) || document.querySelector(".u4m-form-2 form, .u4m-form form");
    const host = formPrivate && (formPrivate.closest(".form") || formPrivate.closest(".hbspt-form") || formPrivate);
    if (host && !formSlot.contains(host)) {
      formSlot.appendChild(host);
      return true;
    }
    return false;
  };

  /* Logo marquee: measure one set in pixels, then start (Safari/Windows safe). */
  const setupSocialMarquee = () => {
    const track = document.querySelector(".spz_3009_v .spz-social-track");
    if (!track || !boundOnce(track, "Marquee")) return;
    const set = track.querySelector(".spz-social-set");
    if (!set) return;

    let resizeTimer = 0;
    let appliedWidth = 0;

    const apply = () => {
      const imgs = set.querySelectorAll("img");
      for (let i = 0; i < imgs.length; i++) {
        if (!imgs[i].complete) return;
      }
      const width = set.offsetWidth;
      if (width < 10 || width === appliedWidth) return;
      appliedWidth = width;
      track.style.setProperty("--spz-marquee-x", "-" + width + "px");
      track.classList.add("spz-marquee-ready");
      track.style.webkitAnimation = "none";
      track.style.animation = "none";
      void track.offsetWidth;
      track.style.removeProperty("-webkit-animation");
      track.style.removeProperty("animation");
    };

    const start = () => {
      requestAnimationFrame(() => requestAnimationFrame(apply));
    };

    const imgs = set.querySelectorAll("img");
    Array.prototype.forEach.call(imgs, (img) => {
      if (img.complete) return;
      img.addEventListener("load", start, { once: true });
      img.addEventListener("error", start, { once: true });
    });

    const imagesReady = Promise.all(
      Array.prototype.map.call(imgs, (img) => {
        if (typeof img.decode === "function") return img.decode().catch(() => { });
        if (img.complete) return Promise.resolve();
        return Promise.resolve();
      })
    );
    imagesReady.then(start);
    setTimeout(start, 2000);
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(start, 150);
    });
  };

  /* ===== Init ===== */
  const alreadyInjected = () => !!document.querySelector(`[${CONFIG.rootAttr}="${CONFIG.experiment}"]`);

  const init = () => {
    log("script start", location.href);
    if (location.pathname.indexOf(CONFIG.urlMatch) === -1) {
      log("url check failed", location.href);
      return;
    }
    if (alreadyInjected()) {
      log("skip: already injected");
      return;
    }
    waitForElement(CONFIG.injectSelector)
      .then((heroSection) => {
        if (alreadyInjected()) return null;
        log("anchor found, waiting for HubSpot form");
        return waitForElement(CONFIG.formReadySelector).then(() => heroSection);
      })
      .then((heroSection) => {
        if (!heroSection || alreadyInjected()) return;
        document.body.classList.add(CONFIG.bodyClass);
        heroSection.insertAdjacentHTML(CONFIG.injectPosition, buildSectionHTML());
        setupSocialMarquee();

        const formSlot = document.querySelector("." + CONFIG.formSlotClass);
        if (!formSlot || !moveForm(formSlot)) {
          log("skip: form not found");
          return;
        }
        const liveForm = formSlot.querySelector("form");
        if (liveForm && !liveForm.classList.contains("hs-form-private")) liveForm.classList.add("hs-form-private");
        heroSection.classList.add(CONFIG.controlHiddenClass);
        log("form relocated, control hidden");
        if (liveForm) enhanceForm(liveForm);
        else log("form element missing after move");
      })
      .catch(() => log("inject selector or form not found"));
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ===== Tracking (downfunnel template — fill-in only, do not touch below the banner) ===== */
(function () {
  //Add the following code of experiment. This code will set the cookie with the experiment name and variant name.

  // Set the value of the squeezePage variable as needed:
  // true  – if you are using a squeeze page (i.e., the page contains a form)
  // false – if you are not using a squeeze page (i.e., the page does not contain a form)
  // 'both' – if you want to set both the cookie and the hidden field value (i.e., the page has a form and you also want to set a cookie)

  const squeezePage = true; // true / false / 'both'
  const expName = "3009"; //experiment name should be 1001, 1002, 1003 etc.
  const variantName = "spz_#3009_variant"; //variantName should be _variant, _true_control etc.
  const clientDomain = ".greenlight.guru"; //domain should be .spiralyze.com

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
  } else if (squeezePage === "both") {
    hiddenValue(expName, variantName);
    window.squeezePageValue = formHiddenValue;
  }
  function hiddenValue(currentExperimentName, currentExperimentValue) {
    function setCookie(name, value, days) {
      var expires = "";
      if (days) {
        var date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        expires = "; expires=" + date.toUTCString();
      }
      document.cookie = name + "=" + (value || "") + expires + ";domain=" + clientDomain + ";path=/";
    }

    function getCookie(name) {
      var nameEQ = name + "=";
      var ca = document.cookie.split(";");
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
      }
      return null;
    }

    var ExistingExperimentName = getCookie("ExperimentName");
    var ExistingExperimentValue = getCookie("ExperimentValue");
    var ExistingExperimentNameList = ExistingExperimentName ? ExistingExperimentName.split(",") : [];

    if (!ExistingExperimentName) {
      setCookie("ExperimentName", currentExperimentName, 1);
      setCookie("ExperimentValue", currentExperimentValue, 1);
    } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) == -1) {
      setCookie("ExperimentName", ExistingExperimentName + "," + currentExperimentName, 1);
      setCookie("ExperimentValue", ExistingExperimentValue + "," + currentExperimentValue, 1);
    } else if (ExistingExperimentNameList.length > 0 && ExistingExperimentNameList.indexOf(currentExperimentName) > -1) {
      var existingNames = ExistingExperimentName.split(",");
      var existingValues = ExistingExperimentValue.split(",");
      var index = existingNames.indexOf(currentExperimentName);
      existingValues[index] = currentExperimentValue;
      setCookie("ExperimentName", existingNames.join(","), 1);
      setCookie("ExperimentValue", existingValues.join(","), 1);
    }
  }
})();