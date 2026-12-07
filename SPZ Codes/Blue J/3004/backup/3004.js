/* #3004 — true control hero (redesigned banner + purchase form). Testimonial slider is injected below it. */
function postWingifyMessageToIframe(iframe) {
  function sendLoadMessage() {
    if (iframe && iframe.contentWindow) {
      var targetOrigin = iframe.src.indexOf("purchase.bluej.com") !== -1 ? "https://purchase.bluej.com" : "https://purchase.askbluej.com";

      iframe.contentWindow.postMessage(
        {
          type: "LOAD_WINGIFY"
        },
        targetOrigin
      );

      console.log("WINGIFY LOAD message sent", targetOrigin);
    } else {
      retryCount++;

      if (retryCount < maxRetries) {
        console.log("Purchase iframe not found. Retrying...");

        setTimeout(sendLoadMessage, retryDelay);
      } else {
        console.log("Purchase iframe not found after retries");
      }
    }
  }

  var retryCount = 0;
  var maxRetries = 10;
  var retryDelay = 500;

  sendLoadMessage();
}

function spz3001() {
  waitForElement('iframe[title="Purchase Form"]')
    .then(() => {
      postWingifyMessageToIframe(document.querySelector('iframe[title="Purchase Form"]'));
    })
    .catch((error) => {
      console.error(error);
    });
  if (!document.querySelector("body").classList.contains("spz_3001_v")) {
    document.querySelector("body").classList.add("spz_3001_v");

    var formWrapper = document.querySelector("#purchase-container");

    // iFrame logic
    // add the query parameter to the iframe URL
    const iframe = formWrapper.querySelector("iframe");
    if (iframe) {
      const url = new URL(iframe.src);
      url.searchParams.set("spz3001", "true");
      iframe.src = url.toString();
      postWingifyMessageToIframe(iframe);
      iframe.addEventListener("load", function () {
        postWingifyMessageToIframe(iframe);
      });
    }

    function sendParentWidth() {
      if (!iframe || !iframe.contentWindow) return;

      iframe.contentWindow.postMessage(
        {
          type: "parentWidth",
          width: window.innerWidth
        },
        "*"
      );
    }

    // Wait until iframe confirms it is ready
    window.addEventListener("message", (event) => {
      if (event.source !== iframe.contentWindow) return;
      if (event.data.type !== "iframeReady") return;

      sendParentWidth();
    });

    // Send updated width on resize
    window.addEventListener("resize", sendParentWidth);

    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 500);
    // iFrame logic end

    // Rest of the AB test code.
    document.querySelector("main").insertAdjacentHTML(
      "afterbegin",
      `
      <section class="bluej-hero">
          <div class="w-layout-blockcontainer container-7 w-container">
              <div class="hero-eyebrow">AI-POWERED TAX RESEARCH</div>
              <h1>Get defensible answers with sources in seconds</h1>
              <div class="hero-benefits">
                  <div class="benefit-item">
                      <div class="benefit-icon benefit-icon--speed">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_svg/bluej/3001/gauge.svg" alt="Grow your practice">
                      </div>
                      <p>Grow your practice</p>
                  </div>
                  <div class="benefit-item">
                      <div class="benefit-icon">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_svg/bluej/3001/briefcase-03.svg" alt="Spend 75% less time on research">
                      </div>
                      <p>Spend 75% less time<br> on research</p>
                  </div>
                  <div class="benefit-item">
                      <div class="benefit-icon">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_svg/bluej/3001/brain-02.svg" alt="Answer clients faster">
                      </div>
                      <p>Answer clients faster</p>
                  </div>
              </div>
              <div class="feature-cards">
                  <div class="feature-card">
                      <h4><span>1</span> Ask complex tax questions</h4>
                      <div class="feature-card-image">
                          <picture>
                              <source media="(max-width: 767px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-1-mobile_2.png">
                              <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-1-desktop_2.png" alt="Blue J AI Prompt Box">
                          </picture>
                      </div>
                  </div>
                  <div class="feature-card">
                      <h4><span>2</span> Get answers with cited sources</h4>
                      <div class="feature-card-image">
                          <picture>
                              <source media="(max-width: 767px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-2-mobile_1.png">
                              <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-2-desktop_1.png" alt="Cited Sources List">
                          </picture>
                      </div>
                  </div>
                  <div class="feature-card">
                      <h4><span>3</span> Create client-ready responses</h4>
                      <div class="feature-card-image">
                          <picture>
                              <source media="(max-width: 767px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-3-mobile_1.png">
                              <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/card-3-desktop_1.png" alt="Generated Client Email">
                          </picture>
                      </div>
                  </div>
              </div>
              <div class="trusted-section">
                  <p>Trusted by over 6,000 firms</p>
                  <div class="company-logos">
                      <picture>
                          <source media="(max-width: 767px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/container_3.png">
                          <source media="(max-width: 991px)" srcset="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/container_5.png">
                          <img src="https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3001/container_4.png" alt="Client logos">
                      </picture>
                  </div>
              </div>
          </div>
      </section>`
    );

    // move form after ".hero-benefits".
    var heroBenefits = document.querySelector(".hero-benefits");
    if (heroBenefits && formWrapper) {
      heroBenefits.insertAdjacentElement("afterend", formWrapper);
    }

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.querySelector("main.section-18").scrollTop = 0;
    }, 500);
  }
}

function waitForElement(selector, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const interval = setInterval(() => {
      const elements = document.querySelectorAll(selector);
      if (elements.length > 0) {
        clearInterval(interval);
        resolve(elements[0]);
      }
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      reject(new Error(`Element not found: ${selector}`));
    }, timeout);
  });
}

waitForElement("#form-wrapper")
  .then(() => {
    if (typeof spz3001 === "function") {
      setTimeout(() => {
        spz3001();
      }, 100);
    }
  })
  .catch((error) => {
    console.error(error);
  });

/* #3004 | Blue J | Paid Trial | Testimonials — VARIANT 1 (vertical cards) */
(function () {
  "use strict";

  /* ===== Config ===== */
  const CONFIG = {
    experiment: "3004",
    variant: "v1",
    bodyClass: "spz_3004_v1",
    targetPath: "/free-trial",
    injectSelector: ".testimonial-slider-large",
    injectPosition: "afterend",
    guardSelector: '[data-spz-exp="3004"]',
    splideJsUrl: "https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/js/splide.min.js",
    slideGap: "24px", // horizontal gap between cards (matches Figma itemSpacing)
    // Cards in view → pages = slides - visible + 1 (desktop 2 dots, mobile 4).
    // Tablet uses one dot per slide (4) so slides 2 and 3 can center individually.
    visibleCards: { desktop: 3, tablet: 2, mobile: 1 },
    debug: false
  };

  const MQ_MOBILE = window.matchMedia("(max-width: 767.98px)");
  // Include 1024px (iPad landscape / iPad Pro portrait) in tablet so it
  // matches the 768px centered-card layout instead of desktop.
  const MQ_TABLET = window.matchMedia("(max-width: 1024px)");

  /* ===== Content (copy, images, logos — change here, no logic edits needed) ===== */
  const ASSET = "https://res.cloudinary.com/spiralyze/image/upload/f_auto/donotusespiralmetricspatterns-automationuseonly/3004/";
  const LOGO = {
    sorren: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/donotusespiralmetricspatterns-automationuseonly/3004/sorren_logo.png",
    mmb: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3004/mmbco_logo.png",
    mbe: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/donotusespiralmetricspatterns-automationuseonly/3004/mbe-cpa_logo.png",
    pearce: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3004/pearce-bevill_logo.png"
  };
  const TESTIMONIALS = [
    {
      quote: "“Something that historically would have taken me 4 to 5 hours, I can get done in 15 minutes.”",
      name: "Joe Fullerton",
      role: "Tax Partner",
      company: "Sorren",
      alt: "Joe Fullerton",
      logoKey: "sorren",
      imageDesktop: `${ASSET}vertical-card-1-desktop.png`,
      imageMobile: `${ASSET}vertical-card-1-mobile.png`
    },
    {
      quote: "“The time that has freed up to focus on areas where we should be focusing is just in abundance.”",
      name: "Kristina Stamatis",
      role: "Partner",
      company: "MMB+CO",
      alt: "Kristina Stamatis",
      logoKey: "mmb",
      imageDesktop: `${ASSET}vertical-card-2-desktop.png`,
      imageMobile: `${ASSET}vertical-card-2-mobile.png`
    },
    {
      quote: "“We have literally 30-year national tax professionals that just love going to Blue J.”",
      name: "Tim Moy",
      role: "Managing Partner",
      company: "MBE CPAs",
      alt: "Tim Moy",
      logoKey: "mbe",
      imageDesktop: `${ASSET}vertical-card-3-desktop.png`,
      imageMobile: `${ASSET}vertical-card-3-mobile.png`
    },
    {
      quote: "“Blue J gave us easy, great results when it came to any type of challenging tax-related issues.”",
      name: "Tim Robertson",
      role: "Senior Accountant",
      company: "Pearce, Bevill, Leesburg, Moore, P.C.",
      alt: "Tim Robertson",
      logoKey: "pearce",
      imageDesktop: `${ASSET}vertical-card-4-desktop.png`,
      imageMobile: `${ASSET}vertical-card-4-mobile.png`
    }
  ];

  const PREV_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="20" viewBox="0 0 10 20" fill="none"><path d="M9.7223 0V19.4444L0 9.7222L9.7223 0Z" fill="white"></path></svg>`;
  const NEXT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="20" viewBox="0 0 10 20" fill="none"><path d="M0 19.4445V0L9.7223 9.7222L0 19.4445Z" fill="white"></path></svg>`;

  /* ===== Helpers ===== */
  // Namespaced logger — flip CONFIG.debug to trace the full lifecycle.
  const log = (...args) => {
    if (CONFIG.debug) console.log("[SPZ-3004-v1]", ...args);
  };

  // Resolve a selector once it exists (100ms polling + timeout) — matches client dev pattern.
  const waitForElement = (selector, timeout = 10000) =>
    new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        const found = document.querySelector(selector);
        if (found) {
          clearInterval(interval);
          resolve(found);
        }
      }, 100);
      setTimeout(() => {
        clearInterval(interval);
        reject(new Error(`not found: ${selector}`));
      }, timeout);
    });

  // True only on the free-trial page (tolerates a trailing slash).
  const isTargetUrl = () => location.pathname.replace(/\/+$/, "") === CONFIG.targetPath;

  // Load the Splide library from the CDN once; resolve as soon as window.Splide is ready.
  const loadSplide = () =>
    new Promise((resolve, reject) => {
      if (window.Splide) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = CONFIG.splideJsUrl;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Splide failed to load"));
      document.head.appendChild(script);
    });

  /* ===== HTML builders ===== */
  // One vertical testimonial card: full-bleed photo + overlaid quote/author/logo.
  const cardHTML = (item) => `
        <div class="spz-3004-v1-card">
          <picture class="spz-3004-v1-card-media">
            <source media="(max-width: 767.98px)" srcset="${item.imageMobile}">
            <img src="${item.imageDesktop}" alt="${item.alt}" draggable="false">
          </picture>
          <div class="spz-3004-v1-card-content">
            <p class="spz-3004-v1-quote">${item.quote}</p>
            <div class="spz-3004-v1-author">
              <span class="spz-3004-v1-author-text">
                <span class="spz-3004-v1-name">${item.name}</span>
                <span class="spz-3004-v1-role">${item.role} · ${item.company}</span>
              </span>
              <img class="spz-3004-v1-logo spz-3004-v1-logo--${item.logoKey}" src="${LOGO[item.logoKey]}" alt="${item.company}" draggable="false">
            </div>
          </div>
        </div>`;

  // One Splide slide wrapping a card.
  const slideHTML = (item) => `
        <li class="splide__slide">
          ${cardHTML(item)}
        </li>`;

  const isTablet = () => MQ_TABLET.matches && !MQ_MOBILE.matches;

  // Visible cards at the current breakpoint (matches Figma: desktop 3, tablet 2, mobile 1).
  const visibleCards = () => {
    if (MQ_MOBILE.matches) return CONFIG.visibleCards.mobile;
    if (MQ_TABLET.matches) return CONFIG.visibleCards.tablet;
    return CONFIG.visibleCards.desktop;
  };

  // Desktop: 2 dots. Tablet: 4 dots (one per slide). Mobile: 4 dots.
  const pageCount = () => (isTablet() ? TESTIMONIALS.length : Math.max(1, TESTIMONIALS.length - visibleCards() + 1));
  const slideToPage = (slideIndex) => (isTablet() ? slideIndex : Math.min(slideIndex, pageCount() - 1));

  // Pagination dots (one per page, first active).
  const dotsHTML = () => Array.from({ length: pageCount() }, (_, index) => `<span class="spz-3004-v1-dot${index === 0 ? " is-active" : ""}"></span>`).join("");

  // Full injected section (Splide markup + custom nav).
  const sectionHTML = () => `
        <section class="spz-testimonials-section spz-3004-v1-section is-at-start" data-spz-exp="3004" aria-roledescription="carousel" aria-label="Customer testimonials">
          <div class="spz-3004-v1-carousel right-shadow">
            <div class="splide spz-3004-v1-splide">
              <div class="splide__track">
                <ul class="splide__list">
                  ${TESTIMONIALS.map(slideHTML).join("")}
                </ul>
              </div>
              <div class="spz-fade spz-fade-right" aria-hidden="true"></div>
              <div class="spz-fade spz-fade-left" aria-hidden="true"></div>
            </div>
            <div class="spz-3004-v1-nav">
              <button type="button" class="spz-3004-v1-arrow spz-3004-v1-arrow--prev" aria-label="Previous testimonial">${PREV_ICON}</button>
              <div class="spz-3004-v1-dots">${dotsHTML()}</div>
              <button type="button" class="spz-3004-v1-arrow spz-3004-v1-arrow--next" aria-label="Next testimonial">${NEXT_ICON}</button>
            </div>
          </div>
        </section>`;

  /* ===== Carousel behavior (Splide) ===== */
  // No auto-scroll. Desktop: arrows only. Mobile: swipe + arrows. Left arrow always returns to start.
  const buildSlider = (root) => {
    const carousel = root.querySelector(".spz-3004-v1-carousel");
    const splideElement = root.querySelector(".spz-3004-v1-splide");
    const dotsWrap = root.querySelector(".spz-3004-v1-dots");
    const prevButton = root.querySelector(".spz-3004-v1-arrow--prev");
    const nextButton = root.querySelector(".spz-3004-v1-arrow--next");
    let dots = [];

    const slider = new window.Splide(splideElement, {
      type: "slide",
      autoWidth: true,
      perMove: 1,
      gap: CONFIG.slideGap,
      arrows: false,
      pagination: false,
      drag: false,
      flickMaxPages: 1,
      speed: 500,
      padding: { left: "80px", right: "56px" },
      breakpoints: {
        // Splide breakpoints are max-width. Default (above 1500) uses 60px.
        1500: {
          padding: { left: "80px", right: "80px" }
        },
        // Tablet: center the active card; trimSpace keeps start left-aligned
        // and the last card 40px from the right in one move.
        1024: {
          padding: { left: "40px", right: "40px" },
          drag: true,
          focus: "center",
          trimSpace: "move"
        },
        767: {
          padding: { left: "16px", right: "16px" },
          drag: true,
          focus: 0,
          trimSpace: true
        }
      }
    });

    const lastSlideIndex = () => TESTIMONIALS.length - 1;

    const endIndex = () => {
      const controller = slider.Components.Controller;
      return controller ? controller.getEnd() : lastSlideIndex();
    };

    // Desktop only: skip the flush-edge index and land on the true end.
    const shouldSnapToEnd = (index) => !isTablet() && index + visibleCards() - 1 >= lastSlideIndex();

    const goNext = () => {
      if (isTablet()) {
        slider.go(">");
        return;
      }
      slider.go(shouldSnapToEnd(slider.index + 1) ? endIndex() : ">");
    };

    const goToPage = (page) => {
      if (isTablet()) {
        slider.go(page);
        return;
      }
      slider.go(page >= pageCount() - 1 ? endIndex() : page);
    };

    const syncUi = (index) => {
      const page = slideToPage(index);
      const atStart = index === 0;
      const atEnd = index >= lastSlideIndex() || shouldSnapToEnd(index);
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === page));
      root.classList.toggle("is-at-start", atStart);
      root.classList.toggle("is-at-middle", !atStart && !atEnd);
      // Slide 1: right-shadow. Slides 2–3: both. Last slide: left-shadow.
      carousel.classList.toggle("right-shadow", !atEnd);
      carousel.classList.toggle("left-shadow", !atStart);
    };

    const bindDots = () => {
      dots = Array.from(dotsWrap.querySelectorAll(".spz-3004-v1-dot"));
      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => goToPage(index));
      });
    };

    const refreshDots = () => {
      dotsWrap.innerHTML = dotsHTML();
      bindDots();
      slider.refresh();
      syncUi(slider.index);
    };

    slider.on("move", (newIndex) => syncUi(newIndex));
    slider.on("moved", (index) => {
      if (shouldSnapToEnd(index) && index < endIndex()) {
        slider.go(endIndex());
      }
    });
    slider.mount();

    nextButton.addEventListener("click", goNext);
    prevButton.addEventListener("click", () => slider.go(0));
    bindDots();
    MQ_MOBILE.addEventListener("change", refreshDots);
    MQ_TABLET.addEventListener("change", refreshDots);

    syncUi(0);
  };

  // Loads Splide (once) then builds the slider.
  const initCarousel = (root) => {
    loadSplide()
      .then(() => buildSlider(root))
      .catch((error) => log("splide load failed:", error.message));
  };

  // Continue the hero gradient under the testimonials so the section edge is not a hard cut.
  const watchHeroBackdrop = () => {
    const hero = document.querySelector(".bluej-hero");
    const section = document.querySelector(CONFIG.guardSelector);
    if (!hero || !section || hero.dataset.spzBgBound) return false;
    hero.dataset.spzBgBound = "1";

    const layer = document.createElement("div");
    layer.className = "spz-hero-bg-extend";
    layer.setAttribute("aria-hidden", "true");
    hero.appendChild(layer);

    const cache = {};
    let frame = 0;

    const toPx = (raw, container, image) => (String(raw).endsWith("%") ? (container - image) * (parseFloat(raw) / 100) : parseFloat(raw) || 0);

    const paint = () => {
      const backgroundImage = getComputedStyle(hero).backgroundImage || "";
      const match = /url\(["']?([^"')]+)["']?\)/.exec(backgroundImage);
      if (!match) return;
      const url = match[1];

      const draw = (naturalW, naturalH) => {
        if (!naturalW || !naturalH) return;
        const width = hero.clientWidth;
        const height = hero.clientHeight;
        const sectionHeight = section.offsetHeight;
        if (!width || !height || !sectionHeight) return;

        const scale = Math.max(width / naturalW, height / naturalH);
        const bgWidth = naturalW * scale;
        const bgHeight = naturalH * scale;
        const parts = (getComputedStyle(hero).backgroundPosition || "50% 50%").trim().split(/\s+/);
        const x = toPx(parts[0], width, bgWidth);
        const y = toPx(parts[1] || "50%", height, bgHeight);
        const overlap = 2;

        layer.style.backgroundImage = backgroundImage;
        layer.style.backgroundSize = `${bgWidth}px ${bgHeight}px`;
        layer.style.backgroundPosition = `${x}px ${y - height + overlap}px`;
        layer.style.height = `${sectionHeight + overlap}px`;
        section.classList.add("is-bg-extended");
      };

      if (cache[url]) {
        draw(cache[url].w, cache[url].h);
        return;
      }

      const img = new Image();
      img.onload = () => {
        cache[url] = { w: img.naturalWidth, h: img.naturalHeight };
        draw(img.naturalWidth, img.naturalHeight);
      };
      img.src = url;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    schedule();
    window.addEventListener("resize", schedule);
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(schedule);
      observer.observe(hero);
      observer.observe(section);
    }
    return true;
  };

  const watchHeroBackdropUntilReady = () => {
    if (watchHeroBackdrop()) return;
    const timer = setInterval(() => {
      if (watchHeroBackdrop()) clearInterval(timer);
    }, 150);
    setTimeout(() => clearInterval(timer), 12000);
  };

  /* ===== Lifecycle ===== */
  const executeTest = () => {
    log("script start", location.href);
    if (!isTargetUrl()) {
      log("URL not matched — skip");
      return;
    }
    if (document.querySelector(CONFIG.guardSelector)) {
      log("already injected — skip");
      return;
    }
    const anchor = document.querySelector(CONFIG.injectSelector);
    if (!anchor) {
      log("injection anchor missing — skip");
      return;
    }
    document.body.classList.add(CONFIG.bodyClass);
    anchor.insertAdjacentHTML(CONFIG.injectPosition, sectionHTML());
    const root = document.querySelector(CONFIG.guardSelector);
    log("injected");
    initCarousel(root);
    watchHeroBackdropUntilReady();
  };

  waitForElement(CONFIG.injectSelector)
    .then(executeTest)
    .catch((error) => log("anchor wait failed:", error.message));
})();

/* ===== Tracking (downfunnel — variant value) ===== */
(function () {
  //Add the following code of experiment. This code will set the cookie with the experiment name and variant name.

  // Set the value of the squeezePage variable as needed:
  // true  – if you are using a squeeze page (i.e., the page contains a form)
  // false – if you are not using a squeeze page (i.e., the page does not contain a form)
  // 'both' – if you want to set both the cookie and the hidden field value (i.e., the page has a form and you also want to set a cookie)

  const squeezePage = true; // true / false / 'both'
  const expName = "3004"; //experiment name should be 1001, 1002, 1003 etc.
  const variantName = `spz_` + expName + `_variant1`; //variantName should be _variant, _true_control etc.
  const clientDomain = ".bluej.com"; //domain should be .spiralyze.com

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
