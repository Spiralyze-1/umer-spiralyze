/* ============================================================
 * Spiralyze A/B Test — #1014 | Greenlight Guru | Home | VARIANT
 * PART 1: #1011 base (SPZ Baseline Hero + "Get a demo" modal + #1003 Key Features)
 * Changes vs. live #1011 (marked "1014:"):
 *   - HubSpot form selector scoped to the offer-popup form
 *   - Tracking reports SPZ_#1014_variant
 * ============================================================ */

(function () {
  "use strict";
  /* ---------------------------------------------------------
   * Config
   * ------------------------------------------------------- */
  const CONFIG = {
    bodyClass: "spz_1014_v",
    selectors: {
      injectionTarget: "main > span > div:first-child",
      // 1014: scoped so #1011 only ever takes the offer-popup form (not the #1014 tour form)
      hubspotForm: ".op-wrapper.op-layout-1 .hs-form-private"
    },
    tracking: {
      experimentName: "1014",
      variantValue: "SPZ_#1014_variant",
      clientDomain: ".greenlight.guru",
      squeezePage: "both" // true | false | 'both' — page has form + set cookie
    },
    assets: {
      rating: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1782397111/greenlightguru/1006/g2_stars_rating.svg",
      bulletIcons: [
        "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1782397106/greenlightguru/1006/frame_427319842.svg",
        "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1782397103/greenlightguru/1006/frame_427319840.svg",
        "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1782397104/greenlightguru/1006/frame_427319841.svg"
      ],
      mediaDesktop: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1006/ui-desktop.png",
      mediaTablet: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1006/ui-tablet.png",
      mediaMobile: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1006/ui-mobile.png",
      closeIcon: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1782397125/greenlightguru/1006/frame.svg"
    },
    bullets: [
      {
        lead: "Medical device QMS.",
        rest: " Automate training, CAPA, approvals, and more. Full audit trails. Track docs. FDA & ISO compliant.",
        alt: "Medical device QMS"
      },
      {
        lead: "Design and development.",
        rest: " Generate a full DHF. Sync designs with inputs, outputs, reviews, etc. ISO 14971-compliant risk management.",
        alt: "Design and development"
      },
      {
        lead: "Clinical data management.",
        rest: " Secure EDC platform. Drag-and-drop eCRFs. Mobile surveys. Compliant eConsent. Ad hoc data capture.",
        alt: "Clinical data management"
      }
    ],
    clientLogos: [
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-11.svg", alt: "Endowave" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-10.svg", alt: "Gluco Set" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-09.svg", alt: "MediView" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-08.svg", alt: "Millken" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-07.svg", alt: "Puzzle Medical Devices" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-06.svg", alt: "ZYRIS" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-05.svg", alt: "C2DX" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-04.svg", alt: "Photoni Care" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-03.svg", alt: "Astrego Diagnostics" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-02.svg", alt: "Canterbury Scientific" },
      { img: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1790090373/greenlightguru/1011/logo-01.svg", alt: "Sonavex" }
    ]
  };

  /* ---------------------------------------------------------
   * Utilities
   * ------------------------------------------------------- */
  const isHomepage = () => {
    const path = window.location.pathname.replace(/\/+$/, "");
    return path === "";
  };

  const waitForElement = (selector, callback, timeout = 15000) => {
    const existing = document.querySelector(selector);
    if (existing) {
      callback(existing);
      return;
    }
    const observer = new MutationObserver(() => {
      const found = document.querySelector(selector);
      if (found) {
        observer.disconnect();
        callback(found);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    if (timeout) {
      window.setTimeout(() => observer.disconnect(), timeout);
    }
  };

  /* ---------------------------------------------------------
   * Tracking (cookie + hidden field)
   * 1014: reports this variation as SPZ_#1014_variant. With 'both', the site writes
   * window.squeezePageValue into cro1 on the "Get a demo" modal form; the #1014 tour
   * form gets the same value from PART 2.
   * ------------------------------------------------------- */
  (function () {
    const squeezePage = "both"; // true / false / 'both'
    const expName = "1014"; //experiment name should be 1001, 1002, 1003 etc.
    const variantName = `SPZ_#` + expName + `_variant`; //variantName should be _variant, _true_control etc.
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

  /* ---------------------------------------------------------
   * Markup builders (template literals only)
   * ------------------------------------------------------- */
  const bulletHTML = (bullet, index) => `
      <li class="spz-1011-hero-bullet">
        <img class="spz-1011-hero-bullet-icon" src="${CONFIG.assets.bulletIcons[index]}" alt="${bullet.alt}" aria-hidden="true" width="24" height="24">
        <p class="spz-1011-hero-bullet-text"><strong>${bullet.lead}</strong>${bullet.rest}</p>
      </li>`;

  const logoGroupHTML = (isDuplicate = false) => `
      <div class="spz-hero-logo-slider-group"${isDuplicate ? ' aria-hidden="true"' : ""}>
        ${CONFIG.clientLogos
          .map(
            (logo) => `
          <img class="spz-hero-logo" src="${logo.img}" alt="${logo.alt}"${isDuplicate ? ' aria-hidden="true"' : ""}>
        `
          )
          .join("")}
      </div>`;

  const logoSliderHTML = () => `
      <div class="spz-hero-logo-slider-track">
        ${logoGroupHTML()}
        ${logoGroupHTML(true)}
      </div>`;

  const setupLogoSlider = () => {
    const slider = document.querySelector(".spz-hero-logo-slider");
    const track = slider && slider.querySelector(".spz-hero-logo-slider-track");
    const firstGroup = track && track.querySelector(".spz-hero-logo-slider-group");

    if (!slider || !track || !firstGroup) return;

    const supportsCustomProperties = window.CSS && typeof window.CSS.supports === "function" && window.CSS.supports("(--spz-logo-group-width: 0px)");

    if (!supportsCustomProperties) {
      track.style.animation = "none";
    }

    const updateLogoSlider = () => {
      const groupWidth = firstGroup.getBoundingClientRect().width;
      const sliderWidth = slider.getBoundingClientRect().width;

      if (!groupWidth || !sliderWidth) return;

      // Keep one complete group beyond the viewport while the current group exits.
      const requiredGroupCount = Math.max(2, Math.ceil(sliderWidth / groupWidth) + 1);

      while (track.children.length < requiredGroupCount) {
        track.insertAdjacentHTML("beforeend", logoGroupHTML(true));
      }

      while (track.children.length > requiredGroupCount) {
        track.removeChild(track.lastElementChild);
      }

      track.style.setProperty("--spz-logo-group-width", `${groupWidth}px`);
    };

    Array.prototype.forEach.call(track.querySelectorAll("img"), (image) => {
      if (!image.complete) image.addEventListener("load", updateLogoSlider);
    });

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateLogoSlider, 150);
    };

    const handleLoad = () => {
      updateLogoSlider();
      window.removeEventListener("load", handleLoad);
    };

    updateLogoSlider();
    window.addEventListener("load", handleLoad);
    window.addEventListener("resize", handleResize);
  };

  const heroHTML = () => `
      <section class="spz-1011-hero spz-1011-section">
        <div class="spz-1011-hero-inner">
          <div class="spz-1011-hero-inner-row">
            <div class="spz-1011-hero-content">
              <div class="spz-1011-hero-heading">
                <img class="spz-1011-hero-rating" src="${CONFIG.assets.rating}" alt="Capterra rating 4.7 out of 5" width="255" height="26">
                <h1 class="spz-1011-hero-title"> <span class="spz-1011-hero-accent">50%</span> less time spent on audit prep. Streamline quality management, design & dev, and clinical trials.</h1>
              </div>
              <ul class="spz-1011-hero-bullets">
                ${CONFIG.bullets.map(bulletHTML).join("")}
              </ul>
              <form class="spz-1011-hero-form" novalidate>
                <input type="email" class="spz-1011-hero-input" placeholder="Work email" aria-label="Work email" autocomplete="email">
                <button type="submit" class="spz-1011-hero-cta">Get a Demo</button>
              </form>
            </div>
            <div class="spz-1011-hero-media">
              <button class="spz-1011-hero-modal-cta">
                TAKE A PRODUCT TOUR
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8.34375 5H15V11.6562H13.6875V7.25L5.9375 15L5 14.0625L12.75 6.3125H8.34375V5Z" fill="white"/></svg>
              </button>
              <div class="spz-1011-hero-media-wrap">
              </div>
            </div>
          </div>
        </div>
        <div class="spz-hero-logo-slider" aria-label="Companies using Greenlight Guru">
          <h3 class="spz-hero-logo-slider-title">Trusted by 1000+ Medical Device companies</h3>
          ${logoSliderHTML()}
        </div>
      </section>`;

  const modalHTML = () => `
      <div class="spz-1011-modal-overlay" role="dialog" aria-modal="true" aria-label="Get a demo">
        <div class="spz-1011-modal" data-step="1">
          <button type="button" class="spz-1011-modal-close" aria-label="Close">
            <img src="${CONFIG.assets.closeIcon}" alt="close icon" aria-hidden="true">
          </button>
          <h2 class="spz-1011-modal-title">Get a demo</h2>
          <div class="spz-1011-modal-formhost"></div>
        </div>
      </div>`;

  const productTourModalHTML = () => `
      <div class="spz-1011-product-tour-overlay" role="dialog" aria-modal="true" aria-label="Product tour">
        <div class="spz-1011-product-tour-modal">
          <div class="spz-1011-product-tour-header">
            <button type="button" class="spz-1011-product-tour-close" aria-label="Close">
              EXIT TOUR
            </button>
          </div>
          <div class="spz-1011-product-tour-content">
            <iframe style="display: none" class="spz-1011-product-tour-iframe" src="https://app.storylane.io/demo/ryk5n9yvwlgw?embed=inline"></iframe>

            <div>
              <script src="https://js.storylane.io/js/v1/storylane.js"></script>
              <div class="sl-embed" style="position:relative;padding-bottom:calc(56.33% + 27px);width:100%;height:0;transform:scale(1)">
                <iframe
                  class="sl-demo"
                  src="https://app.storylane.io/demo/ryk5n9yvwlgw?embed=inline"
                  allow="fullscreen"
                  style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </div>`;

  /* ---------------------------------------------------------
   * Modal open / close
   * ------------------------------------------------------- */
  let lockedScrollY = 0;
  let htmlClassObserver = null;

  const openModal = (prefillEmail) => {
    const overlay = document.querySelector(".spz-1011-modal-overlay");
    if (!overlay) return;
    const emailInput = document.querySelector(".spz-1011-modal .hs_email input");
    if (emailInput) {
      const field = emailInput.closest(".hs-form-field");
      if (prefillEmail) {
        emailInput.value = prefillEmail;
        emailInput.dispatchEvent(new Event("input", { bubbles: true }));
        if (field) field.classList.add("focus");
      }
    }
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    const html = document.documentElement;
    const htmlClasses = html.className;
    document.body.style.top = `-${lockedScrollY}px`;
    overlay.classList.add("spz-1011-modal-open");
    document.body.classList.add("spz-1011-no-scroll");
    html.className = htmlClasses;
    htmlClassObserver = new MutationObserver(() => {
      if (html.className !== htmlClasses) html.className = htmlClasses;
    });
    htmlClassObserver.observe(html, { attributes: true, attributeFilter: ["class"] });
  };

  const closeModal = () => {
    const overlay = document.querySelector(".spz-1011-modal-overlay");
    if (!overlay) return;
    if (htmlClassObserver) {
      htmlClassObserver.disconnect();
      htmlClassObserver = null;
    }
    overlay.classList.remove("spz-1011-modal-open");
    document.body.classList.remove("spz-1011-no-scroll");
    document.body.style.top = "";
    window.scrollTo(0, lockedScrollY);
  };

  const openProductTourModal = () => {
    const overlay = document.querySelector(".spz-1011-product-tour-overlay");
    if (!overlay) return;
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    const html = document.documentElement;
    const htmlClasses = html.className;
    document.body.style.top = `-${lockedScrollY}px`;
    overlay.classList.add("spz-1011-product-tour-open");
    document.body.classList.add("spz-1011-no-scroll");
    html.className = htmlClasses;
    htmlClassObserver = new MutationObserver(() => {
      if (html.className !== htmlClasses) html.className = htmlClasses;
    });
    htmlClassObserver.observe(html, { attributes: true, attributeFilter: ["class"] });
  };

  const closeProductTourModal = () => {
    const overlay = document.querySelector(".spz-1011-product-tour-overlay");
    if (!overlay) return;
    if (htmlClassObserver) {
      htmlClassObserver.disconnect();
      htmlClassObserver = null;
    }
    overlay.classList.remove("spz-1011-product-tour-open");
    document.body.classList.remove("spz-1011-no-scroll");
    document.body.style.top = "";
    window.scrollTo(0, lockedScrollY);
  };

  const wireModalEvents = () => {
    const closeButton = document.querySelector(".spz-1011-modal-close");
    if (closeButton) closeButton.addEventListener("click", closeModal);
    const productTourCloseButton = document.querySelector(".spz-1011-product-tour-close");
    if (productTourCloseButton) productTourCloseButton.addEventListener("click", closeProductTourModal);
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (document.querySelector(".spz-1011-product-tour-overlay.spz-1011-product-tour-open")) {
        closeProductTourModal();
      } else {
        closeModal();
      }
    });
  };

  const wireHeroEvents = () => {
    const heroForm = document.querySelector(".spz-1011-hero-form");
    const heroInput = document.querySelector(".spz-1011-hero-input");
    if (heroForm) {
      heroForm.addEventListener("submit", (event) => {
        event.preventDefault();
        openModal(heroInput ? heroInput.value.trim() : "");
      });
    }
    const productTourCta = document.querySelector(".spz-1011-hero-modal-cta");
    if (productTourCta) productTourCta.addEventListener("click", openProductTourModal);
  };

  /* ---------------------------------------------------------
   * HubSpot form: relocate into modal, reorder, style-hooks, steps
   * ------------------------------------------------------- */
  const setupForm = (form) => {
    if (form.dataset.spz1006Ready === "1") return;
    form.dataset.spz1006Ready = "1";

    const formHost = document.querySelector(".spz-1011-modal-formhost");
    if (formHost && form.parentElement !== formHost) {
      formHost.appendChild(document.querySelector(".op-wrapper.op-layout-1"));
    }

    const fieldsetOf = (selector) => {
      const element = form.querySelector(selector);
      return element ? element.closest("fieldset") : null;
    };

    const emailFieldset = fieldsetOf(".hs_email");
    const nameFieldset = fieldsetOf(".hs_firstname");
    const phoneFieldset = fieldsetOf(".hs_phone");
    const companyFieldset = fieldsetOf(".hs_company");
    const orgFieldset = fieldsetOf(".hs_what_describes_your_organization_best_");
    const softwareFieldset = fieldsetOf(".hs_demo_product_dropdown");
    const legalElement = form.querySelector(".legal-consent-container");
    const legalFieldset = legalElement ? legalElement.closest("fieldset") : null;
    const submitWrap = form.querySelector(".hs_submit");

    /* Group the country dropdown into the phone fieldset -> 2-column row */
    const countryField = form.querySelector(".hs_dropdown_country");
    if (phoneFieldset && countryField) {
      const countryWrap = countryField.closest(".hs-dependent-field") || countryField;
      const countryOriginalFieldset = countryField.closest("fieldset");
      phoneFieldset.appendChild(countryWrap);
      phoneFieldset.classList.remove("form-columns-1");
      phoneFieldset.classList.add("form-columns-2");
      if (countryOriginalFieldset && countryOriginalFieldset !== phoneFieldset && !countryOriginalFieldset.querySelector(".hs-form-field")) {
        countryOriginalFieldset.remove();
      }
    }

    /* Visual order: email, name(2), phone+country(2), company, org, software, legal */
    [emailFieldset, nameFieldset, phoneFieldset, companyFieldset, orgFieldset, softwareFieldset, legalFieldset].forEach((fieldset) => {
      if (fieldset && submitWrap) form.insertBefore(fieldset, submitWrap);
    });

    /* Fields only revealed on step 2 */
    [phoneFieldset, companyFieldset, orgFieldset, softwareFieldset].forEach((fieldset) => {
      if (fieldset) fieldset.classList.add("spz-1011-hidden-step");
    });

    /* Relabel to match design */
    const relabel = (selector, text) => {
      const label = form.querySelector(selector + " label span:first-child");
      if (label) label.textContent = text;
    };
    relabel(".hs_phone", "Phone");
    relabel(".hs_company", "Company Name");
    relabel(".hs_what_describes_your_organization_best_", "Organization Type");
    relabel(".hs_demo_product_dropdown", "Choose Software for Demo");
    relabel(".hs_dropdown_country", "Country");

    /* Empty out disabled placeholder options so floating labels act as placeholders */
    const clearDisabledOptions = () => {
      form.querySelectorAll("select option[disabled]").forEach((option) => {
        option.textContent = "";
      });
    };

    clearDisabledOptions();

    /* Floating-label state handling — delegated so HubSpot-injected fields
         (e.g. .hs_us_state after country select) also get focus/typing */
    const isFloatingInput = (element) => element && element.matches && element.matches("input.hs-input, select.hs-input") && element.type !== "hidden" && element.type !== "submit";

    const refreshField = (element) => {
      const field = element.closest(".hs-form-field");
      if (!field) return;
      const hasValue = element.value != null && String(element.value).trim() !== "";
      if (hasValue) {
        field.classList.add("focus");
        field.classList.remove("typing");
      } else {
        field.classList.remove("focus", "typing");
      }
    };

    const refreshAllFloatingFields = () => {
      form.querySelectorAll("input.hs-input, select.hs-input").forEach((element) => {
        if (isFloatingInput(element)) refreshField(element);
      });
    };

    form.addEventListener(
      "focus",
      (event) => {
        if (!isFloatingInput(event.target)) return;
        const field = event.target.closest(".hs-form-field");
        if (field) field.classList.add("focus", "typing");
      },
      true
    );
    form.addEventListener(
      "blur",
      (event) => {
        if (!isFloatingInput(event.target)) return;
        refreshField(event.target);
      },
      true
    );
    form.addEventListener("input", (event) => {
      if (!isFloatingInput(event.target)) return;
      refreshField(event.target);
    });
    form.addEventListener("change", (event) => {
      if (event.target && event.target.matches && event.target.matches("select")) {
        window.setTimeout(() => {
          clearDisabledOptions();
          refreshAllFloatingFields();
        }, 50);
      }
      if (!isFloatingInput(event.target)) return;
      refreshField(event.target);
    });

    refreshAllFloatingFields();

    const formObserver = new MutationObserver(() => {
      clearDisabledOptions();
      refreshAllFloatingFields();
    });
    formObserver.observe(form, { childList: true, subtree: true });

    /* Auto-advance to step 2 as soon as the shown step-1 fields are filled
         (email + first name + last name), without needing a submit click */
    const maybeAdvanceToStepTwo = () => {
      const modal = document.querySelector(".spz-1011-modal");
      if (!modal || modal.getAttribute("data-step") === "2") return;
      const emailInput = form.querySelector(".hs_email input");
      const firstInput = form.querySelector(".hs_firstname input");
      const lastInput = form.querySelector(".hs_lastname input");
      const stepOneInputs = [emailInput, firstInput, lastInput].filter(Boolean);
      const allComplete =
        stepOneInputs.length === 3 &&
        stepOneInputs.every((input) => {
          const value = input.value != null ? String(input.value).trim() : "";
          return value !== "" && input.checkValidity();
        });
      if (allComplete) modal.setAttribute("data-step", "2");
    };

    [form.querySelector(".hs_email input"), form.querySelector(".hs_firstname input"), form.querySelector(".hs_lastname input")].filter(Boolean).forEach((input) => {
      input.addEventListener("input", maybeAdvanceToStepTwo);
      input.addEventListener("change", maybeAdvanceToStepTwo);
      input.addEventListener("blur", maybeAdvanceToStepTwo);
    });

    /* 1014: open step 2 when the modal form is already filled (HubSpot prefill for known
       contacts, browser autofill, Back-button restore). HubSpot prefills asynchronously, so
       check now, on every form change, on autofill, and in a few sweeps. Step 2 never closes again. */
    const expandModalIfPrefilled = () => {
      refreshAllFloatingFields();
      maybeAdvanceToStepTwo();
    };
    expandModalIfPrefilled();
    form.addEventListener("change", expandModalIfPrefilled);
    const prefillObserver = new MutationObserver(expandModalIfPrefilled);
    prefillObserver.observe(form, { childList: true, subtree: true, attributes: true, attributeFilter: ["value"] });
    form.addEventListener("animationstart", (event) => {
      if (event.animationName === "spz1014AutofillStart") expandModalIfPrefilled();
    });
    [300, 1000, 2500, 5000].forEach((delay) => window.setTimeout(expandModalIfPrefilled, delay));
    window.setTimeout(() => prefillObserver.disconnect(), 6000);
    // Also re-check whenever the modal is opened (values may have arrived since).
    const heroFormEl = document.querySelector(".spz-1011-hero-form");
    if (heroFormEl) heroFormEl.addEventListener("submit", () => window.setTimeout(expandModalIfPrefilled, 0));

    /* Custom submit button controlling the 2-step flow */
    const handleModalSubmit = () => {
      const modal = document.querySelector(".spz-1011-modal");
      if (!modal) return;
      if (modal.getAttribute("data-step") !== "2") {
        const emailInput = form.querySelector(".hs_email input");
        const firstInput = form.querySelector(".hs_firstname input");
        const lastInput = form.querySelector(".hs_lastname input");
        const stepOneInputs = [emailInput, firstInput, lastInput].filter(Boolean);
        const invalidInput = stepOneInputs.find((input) => !input.checkValidity());
        if (invalidInput) {
          invalidInput.reportValidity();
          return;
        }
        modal.setAttribute("data-step", "2");
      } else {
        const nativeSubmit = form.querySelector('.hs_submit input[type="submit"]');
        if (nativeSubmit) nativeSubmit.click();
      }
    };

    const submitContainer = (submitWrap && submitWrap.querySelector(".actions")) || submitWrap;
    if (submitContainer && !form.querySelector(".spz-1011-modal-submit")) {
      const submitButton = document.createElement("button");
      submitButton.type = "button";
      submitButton.className = "spz-1011-modal-submit";
      submitButton.textContent = "Submit";
      submitContainer.appendChild(submitButton);
      submitButton.addEventListener("click", handleModalSubmit);
    }

    const nativeSubmit = form.querySelector('.hs_submit input[type="submit"], .hs_submit input.hs-button');
    if (nativeSubmit) {
      nativeSubmit.value = "Submit";
      nativeSubmit.classList.add("spz1006_v");
      const submitLabelObserver = new MutationObserver(() => {
        if (nativeSubmit.value !== "Submit") nativeSubmit.value = "Submit";
      });
      submitLabelObserver.observe(nativeSubmit, { attributes: true, attributeFilter: ["value"] });

      nativeSubmit.addEventListener("click", () => {
        const formHost = document.querySelector(".spz-1011-modal-formhost");
        if (!formHost) return;
        const successObserver = new MutationObserver(() => {
          if (formHost.querySelector(".submitted-message")) {
            successObserver.disconnect();
            closeModal();
          }
        });
        successObserver.observe(formHost, { childList: true, subtree: true });
      });
    }
  };

  /* ---------------------------------------------------------
   * Init
   * ------------------------------------------------------- */
  const init = (target) => {
    if (document.querySelector(".spz-1011-section")) return; // duplicate-injection guard
    target.innerHTML = heroHTML(); // replaceHTML — swap existing hero for the new one
    setupLogoSlider();
    if (!document.querySelector(".spz-1011-modal-overlay")) {
      document.body.insertAdjacentHTML("beforeend", modalHTML());
    }
    if (!document.querySelector(".spz-1011-product-tour-overlay")) {
      document.body.insertAdjacentHTML("beforeend", productTourModalHTML());
    }
    wireModalEvents();
    wireHeroEvents();
    waitForElement(CONFIG.selectors.hubspotForm, setupForm);
  };

  if (!isHomepage()) return;

  waitForElement("body", (body) => {
    // body.classList.add(CONFIG.bodyClass);
    init1003();
  });

  waitForElement(CONFIG.selectors.injectionTarget, init);

  //browser detection
  let userAgent = navigator.userAgent;
  let browser;
  if (userAgent.match(/edg/i)) {
    browser = "edge";
  } else if (userAgent.match(/firefox|fxios/i)) {
    browser = "firefox";
  } else if (userAgent.match(/opr\//i)) {
    browser = "opera";
  } else if (userAgent.match(/chrome|chromium|crios/i)) {
    browser = "chrome";
  } else if (userAgent.match(/safari/i)) {
    browser = "safari";
  }
  if (browser) document.querySelector("body").classList.add(browser);
})();

function init1003() {
  const bodyInterval1003 = setInterval(function () {
    if (document.querySelector("body")) {
      clearInterval(bodyInterval1003);
      const loadJS = (url, implementationCode, location) => {
        var scriptTag = document.createElement("script");
        scriptTag.src = url;

        scriptTag.onload = implementationCode;
        scriptTag.onreadystatechange = implementationCode;

        location.appendChild(scriptTag);
      };

      document.querySelector(" .u4m-content-cards").insertAdjacentHTML(
        "beforebegin",
        `
          <div class="section-1-1003">
            <div class="wrapper-1003">
              <div class="title">Key Features</div>
              <div class="carousel-section">
                <div class="text">
                  <div class="child active" data-index="1">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Design and development</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Digitally manage your DDF with built-in traceability between design inputs, outputs, verifications, and product risk controls.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Design and development" class="spz1003_design_development_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                      <div class="mobile-image">
                        <picture>
                        <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_13.webp">
                        <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-1.jpg" alt="Design and development" width="689" height="491">
                      </picture>
                      </div>
                    </div>
                  </div>
                  <div class="child" data-index="2">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Compliance and risk management</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Track and manage operational risk across your QMS – from regulatory requirements to audit readiness and CAPA trends.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Compliance and risk management" class="spz1003_compliance_risk_mgmt_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                      <div class="mobile-image">
                        <picture>
                        <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_17.webp">
                        <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-2.jpg" alt="Compliance and risk management" width="689" height="491">
                      </picture>
                      </div>
                    </div>
                  </div>
                  <div class="child" data-index="3">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Documents and training management</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Control documents, changes, and training in one place – with automated routing, audit trails, and role-based access.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Documents and training management" class="spz1003_document_training_mgmt_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                        <div class="mobile-image">
                        <picture>
                          <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_12.webp">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-3.jpg" alt="Documents and training management" width="689" height="491">
                        </picture>
                        </div>
                    </div>
                  </div>
                  <div class="child" data-index="4">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Post-market quality events</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Log, track, and resolve quality events in a connected system that links CAPAs, training, and documentation.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Post-market quality events" class="spz1003_quality_processes_events_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                        <div class="mobile-image">
                          <picture>
                          <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_16.webp">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-4.jpg" alt="Post-market quality events" width="689" height="491">
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div class="child" data-index="5">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Clinical data management</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Capture compliant, audit-ready clinical data across every phase of your study - from first-in-human to post-market.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Clinical data management" class="spz1003_clinical_data_mgmt_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                        <div class="mobile-image">
                          <picture>
                          <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_15.webp">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-5.jpg" alt="Clinical data management" width="689" height="491">
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div class="child" data-index="6">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>AI built for medtech</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Automatically research across your QMS, summarize docs, draft change orders, verify requirements, and more.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="AI built for medtech" class="spz1003_clinical_data_mgmt_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                        <div class="mobile-image">
                          <picture>
                          <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-mobile-6.jpg">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-tablet-6.jpg" alt="AI built for medtech" width="689" height="491">
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div class="child" data-index="7">
                    <div class="bar"><div class="line"></div></div>
                    <div class="carousel-title">
                      <span>Software development and traceability</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M18 15.5L12 9.5L6 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div class="content">
                      <p>Manage IEC 62304, trace requirements to code commits and test results so compliance builds alongside development, not after it.</p>
                      <div class="button-wrapper">
                        <a tabindex="-1" href="https://www.greenlight.guru/medical-device-software-demo" data-section="Software development and traceability" class="spz1003_clinical_data_mgmt_cta spz1003_v-section1-getdemo-cta">get a demo</a>
                      </div>
                        <div class="mobile-image">
                          <picture>
                          <source media="(max-width:599.98px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-mobile-7.png">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_19.png" alt="Software development and traceability" width="689" height="491">
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="image">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-1.jpg" class="reference" alt="Design and development" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-1.jpg" class="hero active" data-index="1" alt="Design and development" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-2.jpg" class="hero" data-index="2" alt="Compliance and risk management" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-3.jpg" class="hero" data-index="3" alt="Documents and training management" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-4.jpg" class="hero" data-index="4" alt="Post-market quality events" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-5.jpg" class="hero" data-index="5" alt="Clinical data management" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/new-image-6.jpg" class="hero" data-index="6" alt="AI built for medtech" width="776" height="553">
                  <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1003/img-container_18.png" class="hero" data-index="7" alt="Software development and traceability" width="776" height="553">
                </div>
              </div>
            </div>
          </div>
        `
      );
      loadJS("https://res.cloudinary.com/spiralyze/raw/upload/v1759817061/greenlightguru/script/smooth-scroll.min.js", function () {}, document.body);

      const carouselTimer = 8000;
      let time = carouselTimer;
      let carouselInterval;
      let i = 0;
      let mouseLeaveTimeout;
      let initialPlay = true;
      let nextActive;
      const isSectionInView = (section) => {
        const rect = section.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0 && rect.left < window.innerWidth && rect.right > 0;
      };
      const isSectionTopAt50Percent = (section) => {
        const rect = section.getBoundingClientRect();
        const halfScreen = window.innerHeight / 2;
        return rect.top <= halfScreen && rect.bottom > 0;
      };
      const closedCarouselAnimation = (curActiveElement) => {
        const curHeight = document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').offsetHeight;
        document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').classList.remove("active");
        document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').removeAttribute("style");
        const afterHeight = document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').offsetHeight;
        document.querySelector(' .section-1-1003 .carousel-section .hero[data-index="' + curActiveElement + '"]').classList.remove("active");
        document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').style.height = curHeight + "px";
        // adding tabindex to current button
        document
          .querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]')
          .querySelector(".button-wrapper a")
          .setAttribute("tabindex", "-1");
        setTimeout(function () {
          document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').style.height = afterHeight + "px";
        }, 1);
        setTimeout(function () {
          document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').removeAttribute("style");
        }, 501);
      };
      const playNextCarousel = () => {
        const curActiveElement = parseInt(document.querySelector(" .section-1-1003 .carousel-section .text .active").getAttribute("data-index"));
        // to add animation when closed
        closedCarouselAnimation(curActiveElement);

        if (curActiveElement < 7) {
          nextActive = curActiveElement + 1;
        } else {
          nextActive = 1;
        }
        document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + nextActive + '"]').classList.add("active");
        document.querySelector(' .section-1-1003 .carousel-section .hero[data-index="' + nextActive + '"]').classList.add("active");
        playCarousel();
      };
      const adjustContentHeight = () => {
        const curActiveElementIndex = document.querySelector(" .section-1-1003 .carousel-section .text .active").getAttribute("data-index");
        const curActiveElement = document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElementIndex + '"]');
        const fullHeight = curActiveElement.offsetHeight;
        curActiveElement.classList.remove("active");
        const prevHeight = curActiveElement.offsetHeight;
        curActiveElement.classList.add("active");
        curActiveElement.style.height = prevHeight + "px";
        setTimeout(function () {
          curActiveElement.style.height = fullHeight + "px";
        }, 1);
        // removing tabindex from current button
        curActiveElement.querySelector(".button-wrapper a").removeAttribute("tabindex");
      };

      const setHeightOnResize = () => {
        const curActiveElementIndex = document.querySelector(" .section-1-1003 .carousel-section .text .active").getAttribute("data-index");
        const curActiveElement = document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElementIndex + '"]');
        const prevHeight = curActiveElement.offsetHeight;
        curActiveElement.removeAttribute("style");
        const fullHeight = curActiveElement.offsetHeight;
        curActiveElement.style.height = prevHeight + "px";
        setTimeout(function () {
          curActiveElement.style.height = fullHeight + "px";
        }, 1);
      };
      const playCarousel = () => {
        const curActiveElement = document.querySelector(" .section-1-1003 .carousel-section .text .active").getAttribute("data-index");
        document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.opacity = 1;
        if (initialPlay == false) {
          adjustContentHeight();
        }
        initialPlay = false;
        carouselInterval = setInterval(function () {
          document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.width = "" + (i / time) * 100 + "%";
          // reach end
          if (i > time) {
            clearInterval(carouselInterval);
            document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.opacity = 0;
            document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.width = "0px";
            i = 0;
            playNextCarousel();
          }
          i += 200;
        }, 200);
      };

      //event listener
      document.querySelector(" .section-1-1003 .carousel-section").addEventListener("mouseenter", function () {
        if (!navigator.maxTouchPoints) {
          clearInterval(carouselInterval);
          clearTimeout(mouseLeaveTimeout);
        }
      });

      document.querySelector(" .section-1-1003 .carousel-section").addEventListener("mouseleave", function () {
        if (!navigator.maxTouchPoints && !document.querySelector(" .section-1-1003 .clicked")) {
          mouseLeaveTimeout = setTimeout(function () {
            if (document.querySelector(" .section-1-1003 .carousel-section .child.clicked")) {
              document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.opacity = 0;
              document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.width = "0px";
              document.querySelector(" .section-1-1003 .carousel-section .child.clicked").classList.remove("clicked");
              i = 0;
              playNextCarousel();
            } else {
              playCarousel();
            }
          }, 1000);
        }
      });

      document.querySelector(" .section-1-1003 .carousel-section .text").addEventListener("click", function (e) {
        if (e.target.closest(".carousel-title") && !e.target.closest(".clicked")) {
          clearInterval(carouselInterval);
          //remove active
          const curActiveElement = document.querySelector(" .section-1-1003 .carousel-section .text .active").getAttribute("data-index");
          document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.opacity = 0;
          if (e.target.closest(".child").getAttribute("data-index") != curActiveElement) {
            document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"] .bar .line').style.width = "0px";
          }
          document.querySelector(' .section-1-1003 .carousel-section .child[data-index="' + curActiveElement + '"]').classList.remove("clicked");

          // to add animation when closed
          if (curActiveElement != e.target.closest(".child").getAttribute("data-index")) {
            closedCarouselAnimation(curActiveElement);
          }

          // add active
          e.target.closest(".child").classList.add("clicked", "active");
          e.target.closest(".child").querySelector(".bar .line").style.opacity = 1;
          e.target.closest(".child").querySelector(".bar .line").style.width = "100%";
          document.querySelector(' .section-1-1003 .carousel-section .hero[data-index="' + e.target.closest(".child").getAttribute("data-index") + '"]').classList.add("active");
          if (curActiveElement != e.target.closest(".active").getAttribute("data-index")) {
            adjustContentHeight();
          }

          // auto scroll on mobile
          if (window.matchMedia("(max-width: 1024.98px)").matches && document.querySelector(" .section-1-1003 .carousel-section .child.clicked")) {
            document.querySelector(" .section-1-1003 .carousel-section").classList.add("mobile-clicked");
            setTimeout(function () {
              document.querySelector(" .section-1-1003 .carousel-section.mobile-clicked").classList.remove("mobile-clicked");
            }, 1003);
            let headerHeight = document.querySelector(" header").offsetHeight;
            setTimeout(function () {
              let scroll = new SmoothScroll();
              scroll.animateScroll(document.querySelector(" .section-1-1003 .carousel-section .text .active").getBoundingClientRect().y + scrollY - headerHeight, null, {
                easing: "easeOutQuad",
                speed: 500,
                speedAsDuration: true
              });
            }, 502);
          }
        }
      });
      document.querySelector("body").addEventListener("click", function (e) {
        if (
          !e.target.closest(" .section-1-1003 .carousel-section") &&
          navigator.maxTouchPoints &&
          document.querySelector(" .section-1-1003 .carousel-section .child.clicked") &&
          !document.querySelector(" .section-1-1003 .clicked")
        ) {
          document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.opacity = 0;
          document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.width = "0px";
          document.querySelector(" .section-1-1003 .carousel-section .child.clicked").classList.remove("clicked");
          i = 0;
          playNextCarousel();
        }
      });

      // 1. Debounce helper
      const debounce = (func, delay) => {
        let timeoutId;
        return (...args) => {
          clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            func.apply(null, args);
          }, delay);
        };
      };

      // 2. State management
      let lastWidth = window.innerWidth;
      let isExecuting = false;
      const targetSelector = "body";

      // 3. Resize logic
      const handleResize = (entries) => {
        if (isExecuting) return;

        const newWidth = entries[0].contentRect.width;

        // Only trigger if the width has changed significantly (ignoring sub-pixel noise)
        if (Math.round(newWidth) !== Math.round(lastWidth)) {
          isExecuting = true;
          lastWidth = newWidth;

          setHeightOnResize();

          setTimeout(() => {
            isExecuting = false;
          }, 100);
        }
      };

      // 4. Wrap and observe
      const debouncedResize = debounce(handleResize, 100);
      const observer = new ResizeObserver(debouncedResize);
      const targetElement = document.querySelector(targetSelector);

      if (targetElement) {
        observer.observe(targetElement);
      }

      window.addEventListener("scroll", function () {
        if (!document.querySelector(".mobile-clicked") && !document.querySelector(" .section-1-1003 .clicked")) {
          if (isSectionInView(document.querySelector(" .section-1-1003 .carousel-section")) && isSectionTopAt50Percent(document.querySelector(" .section-1-1003"))) {
            if (!document.querySelector(" .section-1-1003 .carousel-section.in-view")) {
              document.querySelector(" .section-1-1003 .carousel-section").classList.add("in-view");
              if (document.querySelector(" .section-1-1003 .carousel-section .child.clicked")) {
                document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.opacity = 0;
                document.querySelector(" .section-1-1003 .carousel-section .child.clicked .bar .line").style.width = "0px";
                document.querySelector(" .section-1-1003 .carousel-section .child.clicked").classList.remove("clicked");
                i = 0;
                playNextCarousel();
              } else {
                playCarousel();
              }
            }
          }
          if (!isSectionInView(document.querySelector(" .section-1-1003 .carousel-section"))) {
            clearInterval(carouselInterval);
            clearTimeout(mouseLeaveTimeout);
            document.querySelector(" .section-1-1003 .carousel-section").classList.remove("in-view");
          }
        }
      });
      window.dispatchEvent(new Event("scroll"));
      let calculateHeightIndex = 0;
      const calculateHeightInterval = setInterval(function () {
        setHeightOnResize();
        calculateHeightIndex++;
        if (calculateHeightIndex > 40) {
          clearInterval(calculateHeightInterval);
        }
      }, 100);
    }
    setTimeout(function () {
      clearInterval(bodyInterval1003);
    }, 7000);
  }, 20);
}

/* ============================================================
 * #1014 | Greenlight Guru | Home | Interactive Tour Section (VARIANT)
 * PART 2: #1014 tour section (runs after PART 1 above).
 * #1011 supplies the hero, the "Get a demo" modal and Key Features (init1003);
 * this adds the "Take a Product Tour" section above Key Features.
 * It renders its OWN HubSpot form instance and never touches the shared
 * offer-popup form that #1011 moves into its modal.
 * Tracking comes from the PART 1 tracking block (SPZ_#1014_variant);
 * this part only writes cro1 onto its own form.
 * ============================================================ */
(function () {
  "use strict";

  /* ===== Config ===== */
  const CONFIG = {
    debug: false,
    bodyClass: "spz_1014_v",
    // The tour section goes right above Key Features (.section-1-1003). That section is
    // injected by the TC's init1003 directly before .u4m-content-cards, which is native to
    // the page. So: anchor on Key Features when it exists, otherwise on the content cards.
    // If Key Features is added later, it lands between us and the cards, so the order holds.
    injectionSelector: ".section-1-1003, .u4m-content-cards",
    keyFeaturesSelector: ".section-1-1003",
    contentCardsSelector: ".u4m-content-cards",
    injectionPosition: "beforebegin",
    guardSelector: '[data-spz-exp="1014"]',
    hubspot: {
      script: "/_hcms/forms/v2.js",
      region: "na1",
      portalId: "495719",
      formId: "ed3e533e-40c2-419f-ba0d-003c771ea176",
      formInstanceId: "1014", // must differ from the shared form's 7079 (input ids / label "for")
      hsFormKey: "4ffc6a389f5abebde79564695b83657c",
      contentType: "standard-page",
      target: ".spz-tour-formhost"
    },
    trackingField: 'input[name="cro1"]',
    trackingValue: "SPZ_#1014_variant",
    stepTwoSelectors: [".hs_phone", ".hs_company", ".hs_what_describes_your_organization_best_", ".hs_demo_product_dropdown"],
    waitTimeout: 20000
  };

  /* ===== Content ===== */
  const CONTENT = {
    title: "Take a Product Tour",
    formTitle: "See How to 2x Employee Efficiency",
    ctaText: "Instant Online Tour",
    storylaneUrl: "https://app.storylane.io/demo/ryk5n9yvwlgw?embed=inline",
    storylaneScript: "https://js.storylane.io/js/v1/storylane.js",
    media: {
      // Animated background behind the form card; the desktop image is its poster (shown until the video plays).
      video: "https://res.cloudinary.com/spiralyze/video/upload/v1785173342/greenlightguru/2007/greenlight-guru-2007.mp4",
      desktop: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1014/ui-bg-1440_1.webp",
      tablet: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1014/ui-bg-768_1.webp",
      mobile: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/greenlightguru/1014/ui-bg-360_1.webp"
    },
    fieldLabels: {
      ".hs_email": "Work Email",
      ".hs_firstname": "First Name",
      ".hs_lastname": "Last Name",
      ".hs_phone": "Phone",
      ".hs_company": "Company Name",
      ".hs_what_describes_your_organization_best_": "Organization Type",
      ".hs_demo_product_dropdown": "Choose Software for Demo",
      ".hs_dropdown_country": "Country"
    }
  };

  /* ===== Helpers ===== */
  const log = (...args) => {
    if (CONFIG.debug) console.log("[SPZ-1014]", ...args);
  };

  const isHomepage = () => window.location.pathname.replace(/\/+$/, "") === "";

  // Resolve a selector now or when it appears. onTimeout runs if it never does.
  const waitForElement = (selector, callback, timeout = CONFIG.waitTimeout, onTimeout) => {
    const existing = document.querySelector(selector);
    if (existing) {
      callback(existing);
      return;
    }
    let done = false;
    const observer = new MutationObserver(() => {
      const found = document.querySelector(selector);
      if (found && !done) {
        done = true;
        observer.disconnect();
        callback(found);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    if (timeout) {
      window.setTimeout(() => {
        if (done) return;
        done = true;
        observer.disconnect();
        if (onTimeout) onTimeout();
      }, timeout);
    }
  };

  const fieldsetOf = (form, selector) => {
    const element = form.querySelector(selector);
    return element ? element.closest("fieldset") : null;
  };

  /* ===== Markup ===== */
  const sectionHTML = () => `
    <section class="spz-tour-section" data-spz-exp="1014">
      <div class="spz-tour-inner">
        <h2 class="spz-tour-title">${CONTENT.title}</h2>
        <div class="spz-tour-container">
          <div class="spz-tour-design">
            <video class="spz-tour-media background-video" autoplay muted loop playsinline preload="auto" poster="${CONTENT.media.desktop}" aria-hidden="true">
              <source src="${CONTENT.media.video}" type="video/mp4">
            </video>
            <picture class="spz-tour-media background-image">
              <source srcset="https://res.cloudinary.com/spiralyze/image/upload/greenlightguru/1014/ui-bg-360_3.webp" media="(max-width: 767px)">
              <source srcset="https://res.cloudinary.com/spiralyze/image/upload/greenlightguru/1014/ui-bg-768_3.webp" media="(max-width: 1023px)">
              <img src="https://res.cloudinary.com/spiralyze/image/upload/greenlightguru/1014/ui-bg-1440_3.webp" alt="Green Light Guru Tour Background" class="spz-tour-media background-image" loading="lazy">
            </picture>
          </div>
          <div class="spz-tour-card" data-step="1">
            <h3 class="spz-tour-card-title">${CONTENT.formTitle}</h3>
            <div class="spz-tour-formhost"></div>
          </div>
        </div>
      </div>
    </section>`;

  const storylaneEmbedHTML = () => `
    <div class="spz-tour-inline">
      <div class="spz-tour-sl-embed">
        <iframe class="spz-tour-sl-iframe sl-demo" src="${CONTENT.storylaneUrl}" allow="fullscreen" allowfullscreen name="sl-embed"></iframe>
      </div>
    </div>`;

  /* ===== Inline tour ===== */
  const formCard = () => document.querySelector(".spz-tour-card");

  // The TC already loads Storylane (v1 + v2); only add it if no Storylane script exists.
  const loadStorylaneScript = () => {
    if (document.querySelector('script[src*="js.storylane.io"]')) return;
    const script = document.createElement("script");
    script.src = CONTENT.storylaneScript;
    script.async = true;
    script.setAttribute("data-spz-storylane", "1014");
    document.body.appendChild(script);
  };

  const startInlineTour = () => {
    const container = document.querySelector(".spz-tour-container");
    if (!container || container.classList.contains("spz-tour-playing")) return;
    container.insertAdjacentHTML("beforeend", storylaneEmbedHTML());
    container.classList.add("spz-tour-playing");
    loadStorylaneScript();
    container.scrollIntoView({ behavior: "smooth", block: "center" });
    log("tour started inline");
  };

  /* ===== Form structure ===== */
  const groupCountryIntoPhone = (form) => {
    const phoneFieldset = fieldsetOf(form, ".hs_phone");
    const countryField = form.querySelector(".hs_dropdown_country");
    if (!phoneFieldset || !countryField) return;
    const countryWrap = countryField.closest(".hs-dependent-field") || countryField;
    const originalFieldset = countryField.closest("fieldset");
    phoneFieldset.appendChild(countryWrap);
    phoneFieldset.classList.remove("form-columns-1");
    phoneFieldset.classList.add("form-columns-2");
    if (originalFieldset && originalFieldset !== phoneFieldset && !originalFieldset.querySelector(".hs-form-field")) {
      originalFieldset.remove();
    }
  };

  const orderFields = (form) => {
    const submitWrap = form.querySelector(".hs_submit");
    if (!submitWrap) return;
    [".hs_email", ".hs_firstname", ".hs_phone", ".hs_company", ".hs_what_describes_your_organization_best_", ".hs_demo_product_dropdown"].forEach((selector) => {
      const fieldset = fieldsetOf(form, selector);
      if (fieldset) form.insertBefore(fieldset, submitWrap);
    });
    const legal = form.querySelector(".legal-consent-container");
    const legalFieldset = legal ? legal.closest("fieldset") : null;
    if (legalFieldset) form.insertBefore(legalFieldset, submitWrap);
  };

  const hideStepTwoFields = (form) => {
    CONFIG.stepTwoSelectors.forEach((selector) => {
      const fieldset = fieldsetOf(form, selector);
      if (fieldset) fieldset.classList.add("spz-tour-step-hidden");
    });
  };

  const relabelFields = (form) => {
    Object.keys(CONTENT.fieldLabels).forEach((selector) => {
      const label = form.querySelector(selector + " label span:first-child");
      if (label && label.textContent !== CONTENT.fieldLabels[selector]) label.textContent = CONTENT.fieldLabels[selector];
    });
  };

  // Empty disabled placeholder options so the floating label is the placeholder.
  // Only writes when needed, so the form observer does not re-trigger itself.
  const clearDisabledOptions = (form) => {
    form.querySelectorAll("select option[disabled]").forEach((option) => {
      if (option.textContent !== "") option.textContent = "";
    });
  };

  /* ===== Tracking (our form only) ===== */
  const setTrackingValue = (form) => {
    const input = form.querySelector(CONFIG.trackingField);
    if (!input || input.value === CONFIG.trackingValue) return;
    input.value = CONFIG.trackingValue;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    log("cro1 set on 1014 form");
  };

  /* ===== Floating labels ===== */
  const isFloatingInput = (element) =>
    element && element.matches && element.matches("input.hs-input, select.hs-input") && element.type !== "hidden" && element.type !== "submit";

  const refreshFloatingField = (element) => {
    const field = element.closest(".hs-form-field");
    if (!field) return;
    const hasValue = element.value != null && String(element.value).trim() !== "";
    if (hasValue) {
      field.classList.add("focus");
      field.classList.remove("typing");
    } else {
      field.classList.remove("focus", "typing");
    }
  };

  const refreshAllFloatingFields = (form) => {
    form.querySelectorAll("input.hs-input, select.hs-input").forEach((element) => {
      if (isFloatingInput(element)) refreshFloatingField(element);
    });
  };

  const wireFloatingLabels = (form) => {
    form.addEventListener(
      "focus",
      (event) => {
        if (!isFloatingInput(event.target)) return;
        const field = event.target.closest(".hs-form-field");
        if (field) field.classList.add("focus", "typing");
      },
      true
    );
    form.addEventListener(
      "blur",
      (event) => {
        if (isFloatingInput(event.target)) refreshFloatingField(event.target);
      },
      true
    );
    form.addEventListener("input", (event) => {
      if (isFloatingInput(event.target)) refreshFloatingField(event.target);
    });
    form.addEventListener("change", (event) => {
      if (event.target && event.target.matches && event.target.matches("select")) {
        window.setTimeout(() => {
          clearDisabledOptions(form);
          refreshAllFloatingFields(form);
        }, 50);
      }
      if (isFloatingInput(event.target)) refreshFloatingField(event.target);
    });
    refreshAllFloatingFields(form);
    // HubSpot re-renders dependent fields (state, checkbox group) and prefills values.
    const observer = new MutationObserver(() => {
      clearDisabledOptions(form);
      relabelFields(form);
      refreshAllFloatingFields(form);
    });
    observer.observe(form, { childList: true, subtree: true });
  };

  /* ===== No redirect ===== */
  // Keeps any site / Chili Piper "hsvalidatedsubmit" handler out of OUR submit only.
  const blockChiliPiperRedirect = (form) => {
    form.addEventListener("hsvalidatedsubmit", (event) => {
      event.stopPropagation();
      log("hsvalidatedsubmit stopped at 1014 form");
    });
  };

  /* ===== 2-step flow ===== */
  const stepOneInputs = (form) =>
    [form.querySelector(".hs_email input"), form.querySelector(".hs_firstname input"), form.querySelector(".hs_lastname input")].filter(Boolean);

  const isStepOneComplete = (form) => {
    const inputs = stepOneInputs(form);
    return inputs.length === 3 && inputs.every((input) => String(input.value || "").trim() !== "" && input.checkValidity());
  };

  const advanceToStepTwo = (form) => {
    const card = formCard();
    if (card && card.getAttribute("data-step") !== "2" && isStepOneComplete(form)) {
      card.setAttribute("data-step", "2");
      log("advanced to step 2");
    }
  };

  const handleCtaClick = (form) => {
    const card = formCard();
    if (!card) return;
    if (card.getAttribute("data-step") !== "2") {
      const invalid = stepOneInputs(form).find((input) => !input.checkValidity());
      if (invalid) {
        invalid.reportValidity();
        return;
      }
      card.setAttribute("data-step", "2");
      return;
    }
    setTrackingValue(form);
    const nativeSubmit = form.querySelector('.hs_submit input[type="submit"], .hs_submit input.hs-button');
    if (nativeSubmit) nativeSubmit.click();
  };

  const wireStepFlow = (form) => {
    const submitWrap = form.querySelector(".hs_submit");
    const container = (submitWrap && submitWrap.querySelector(".actions")) || submitWrap;
    if (container && !form.querySelector(".spz-1014-tour-cta")) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "spz-1014-tour-cta";
      button.textContent = CONTENT.ctaText;
      container.appendChild(button);
      button.addEventListener("click", () => handleCtaClick(form));
    }
    stepOneInputs(form).forEach((input) => {
      ["input", "change", "blur"].forEach((eventName) => input.addEventListener(eventName, () => advanceToStepTwo(form)));
    });
  };

  /* ===== Prefilled form → open step 2 =====
   * Known contacts (HubSpot prefill), browser autofill, or values restored by the Back button
   * can fill email + first + last name without any typing. HubSpot prefills asynchronously
   * after onFormReady, so check now, on every form change, on autofill, and in a few sweeps.
   * Never closes step 2 again once it is open. */
  const expandIfPrefilled = (form) => {
    const check = () => {
      refreshAllFloatingFields(form);
      advanceToStepTwo(form);
    };
    check();
    // HubSpot sets prefilled values with change events or DOM updates.
    form.addEventListener("change", check);
    const observer = new MutationObserver(check);
    observer.observe(form, { childList: true, subtree: true, attributes: true, attributeFilter: ["value"] });
    // Chrome autofill: fires an animation on :-webkit-autofill fields (see variation.css keyframes).
    form.addEventListener("animationstart", (event) => {
      if (event.animationName === "spz1014AutofillStart") check();
    });
    // Late HubSpot prefill / restored values: a few sweeps, then stop watching.
    [300, 1000, 2500, 5000].forEach((delay) => window.setTimeout(check, delay));
    window.setTimeout(() => observer.disconnect(), 6000);
  };

  const setupForm = (form) => {
    if (!form || form.dataset.spz1014Ready === "1") return;
    if (form.dataset.spz1006Ready === "1") log("warning: TC (#1011) also set up this form");
    form.dataset.spz1014Ready = "1";
    groupCountryIntoPhone(form);
    orderFields(form);
    hideStepTwoFields(form);
    relabelFields(form);
    clearDisabledOptions(form);
    setTrackingValue(form);
    wireFloatingLabels(form);
    wireStepFlow(form);
    blockChiliPiperRedirect(form);
    expandIfPrefilled(form);
    log("1014 form set up");
  };

  /* ===== HubSpot: our own instance ===== */
  // HubSpot passes a jQuery-like object or a raw element depending on version.
  const toFormElement = ($form) => {
    const el = $form && ($form[0] || $form);
    if (el && el.tagName === "FORM") return el;
    return document.querySelector(CONFIG.hubspot.target + " form");
  };

  const hubspotReady = () => !!(window.hbspt && window.hbspt.forms && window.hbspt.forms.create);

  const V2_SELECTOR = 'script[src*="/_hcms/forms/v2.js"], script[src*="js.hsforms.net/forms/v2.js"]';

  // Run callback once hbspt.forms.create exists. Reuses the site's own v2.js (waiting for its
  // tag if the page is still parsing); only loads a copy if the site never adds one.
  const whenHubSpotReady = (callback) => {
    if (hubspotReady()) {
      callback();
      return;
    }
    let called = false;
    const once = () => {
      if (called || !hubspotReady()) return;
      called = true;
      callback();
    };
    const listenTo = (tag) => tag.addEventListener("load", once);
    const existing = document.querySelector(V2_SELECTOR);
    if (existing) {
      listenTo(existing);
    } else {
      waitForElement(V2_SELECTOR, listenTo);
      const loadOwnIfMissing = () => {
        if (hubspotReady() || document.querySelector(V2_SELECTOR)) return;
        const script = document.createElement("script");
        script.src = CONFIG.hubspot.script;
        script.addEventListener("load", once);
        document.body.appendChild(script);
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadOwnIfMissing, { once: true });
      else loadOwnIfMissing();
    }
    window.addEventListener("load", once, { once: true });
  };

  let formCreated = false;
  const createTourForm = () => {
    if (formCreated || document.querySelector(CONFIG.hubspot.target + " form")) return;
    if (!document.querySelector(CONFIG.hubspot.target)) return;
    formCreated = true;
    const hs = CONFIG.hubspot;
    window.hbspt.forms.create({
      region: hs.region,
      portalId: hs.portalId,
      formId: hs.formId,
      formInstanceId: hs.formInstanceId,
      hsFormKey: hs.hsFormKey,
      contentType: hs.contentType,
      target: hs.target,
      css: "",
      onFormReady: ($form) => setupForm(toFormElement($form)),
      // Per-instance callback. A window "message" listener would also fire for the
      // #1011 modal form, which has the same form GUID.
      onFormSubmitted: () => {
        log("1014 form submitted");
        startInlineTour();
      }
    });
    log("hbspt.forms.create called");
  };

  // PART 1 only ever takes the offer-popup form (scoped selector), so there is no race:
  // render the tour form as soon as HubSpot's forms script is ready.
  const createFormNow = () => whenHubSpotReady(createTourForm);

  // Injected markup: set muted as a property too (autoplay on iOS/Safari needs it), then play.
  // If autoplay is still blocked, the poster image stays visible.
  const playBackgroundVideo = () => {
    const video = document.querySelector(".spz-tour-section .spz-tour-media");
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(() => log("background video autoplay blocked; poster shown"));
  };

  /* ===== Injection ===== */
  const injectSection = () => {
    if (document.querySelector(CONFIG.guardSelector)) return;
    const anchor = document.querySelector(CONFIG.keyFeaturesSelector) || document.querySelector(CONFIG.contentCardsSelector);
    if (!anchor) return;
    anchor.insertAdjacentHTML(CONFIG.injectionPosition, sectionHTML());
    playBackgroundVideo();
    log("section injected before", anchor.className.split(" ")[0]);
    createFormNow();
  };

  /* ===== Init =====
   * Starts immediately (no DOMContentLoaded wait): the MutationObserver in waitForElement
   * fires while the page is still parsing, as soon as Key Features or the content cards exist. */
  const init = () => {
    if (!isHomepage()) return;
    waitForElement("body", (body) => body.classList.add(CONFIG.bodyClass));
    waitForElement(CONFIG.injectionSelector, injectSection);
  };

  init();
})();