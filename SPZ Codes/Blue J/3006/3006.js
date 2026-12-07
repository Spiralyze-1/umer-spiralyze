/* 3006 | Blue J | Paid Trial — Qualifying Questions — Hero redesign + clickable tiles (VARIANT) */
(() => {
  "use strict";

  /* ===== Config ===== */
  const CONFIG = {
    experiment: "3006",
    urlMatch: "/free-trial",
    injectionSelector: "main",
    injectionPosition: "afterbegin",
    variantBodyClass: "spz_3006_v",
    rootAttribute: "data-spz-exp",
    sectionClass: "hero_blueJ", // required section class per task
    formSlotClass: "spz-hero-form-slot",
    formContainerSelector: "#purchase-container", // control form wrapper that holds the iframe
    formWrapperSelector: "#form-wrapper",
    purchaseIframeSelector: 'iframe[title="Purchase Form"]',
    purchasePrimaryOrigin: "https://purchase.bluej.com",
    purchaseFallbackOrigin: "https://purchase.askbluej.com",
    tilesStorageKey: "spz3006_selected_tiles", // persists selection across refresh/navigation
    tileMessageType: "spz3006Tiles", // postMessage channel for tile->CRO2 (cross-origin iframe)
    waitTimeoutMs: 15000,
    debug: false
  };

  /* ===== Content ===== */
  const CONTENT = {
    eyebrow: "#1 AI-powered tax research Software",
    heading: "75% faster tax research. Get instant, defensible answers.",
    helpTitle: "How can we help?",
    tiles: [
      { id: "tax-research-sources", label: "Tax research w/ sources" },
      { id: "memo-email-drafting", label: "Memo & email drafting" },
      { id: "expert-commentary", label: "Expert commentary" },
      { id: "advisory-planning", label: "Advisory & planning" },
      { id: "client-specific-advice", label: "Client-specific advice" }
    ],
    trustedText: "Trusted by over 6,000 firms",
    assets: {
      background: {
        desktop: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1789748459/bluej/3006/bg-3840.svg",
        tablet: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1789749002/bluej/3006/bg-1023_1.svg",
        mobile: "https://res.cloudinary.com/spiralyze/image/upload/f_svg/v1789749002/bluej/3006/bg-767_1.svg"
      },
      ui: {
        desktop: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/ui-1440_3.png",
        tablet: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/ui-768_4.png",
        mobile: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/ui-360_3.png"
      },
      logos: {
        desktop: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/container_3.png",
        tablet: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/container_5.png",
        mobile: "https://res.cloudinary.com/spiralyze/image/upload/f_auto/bluej/3006/container_4.png"
      }
    }
  };

  // Blue check badge shown on selected tiles.
  const CHECK_ICON =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="8" cy="8" r="7.5" fill="#006AC9" stroke="#1C1C1C"></circle>' +
    '<path d="M4.6 8.2 6.9 10.4 11.4 5.7" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>' +
    "</svg>";

  /* ===== Helpers ===== */
  // Namespaced logger — flip CONFIG.debug to trace the full lifecycle.
  const log = (...args) => {
    if (CONFIG.debug) console.log("[SPZ-3006]", ...args);
  };

  const isTargetPage = () => location.pathname.indexOf(CONFIG.urlMatch) !== -1;
  const rootSelector = () => `[${CONFIG.rootAttribute}="${CONFIG.experiment}"]`;

  // Resolve when the selector exists (100ms polling) — client's established pattern.
  const waitForElement = (selector, timeout = CONFIG.waitTimeoutMs) =>
    new Promise((resolve, reject) => {
      const existing = document.querySelector(selector);
      if (existing) {
        resolve(existing);
        return;
      }
      const interval = setInterval(() => {
        const found = document.querySelector(selector);
        if (found) {
          clearInterval(interval);
          clearTimeout(timer);
          resolve(found);
        }
      }, 100);
      const timer = setTimeout(() => {
        clearInterval(interval);
        reject(new Error(`Element not found: ${selector}`));
      }, timeout);
    });

  /* ===== HTML builders ===== */
  // Responsive <picture>: desktop <img> fallback, max-width sources step down.
  const pictureHTML = (images, altText, className) => `
        <picture class="${className}">
          <source media="(max-width: 767.98px)" srcset="${images.mobile}">
          <source media="(max-width: 1023.98px)" srcset="${images.tablet}">
          <img src="${images.desktop}" alt="${altText}">
        </picture>`;

  // One clickable, multi-select tile (whole button is the hit area).
  const tileHTML = (tile) => `
            <button type="button" class="spz-hero-tile" data-tile-id="${tile.id}" aria-pressed="false">
              <span class="spz-hero-tile-label">${tile.label}</span>
              <span class="spz-hero-tile-check" aria-hidden="true">${CHECK_ICON}</span>
            </button>`;

  // Full hero markup (form slot stays empty — the control form is moved in afterwards).
  const heroHTML = () => `
    <section class="${CONFIG.sectionClass} spz-hero" ${CONFIG.rootAttribute}="${CONFIG.experiment}">
      ${pictureHTML(CONTENT.assets.background, "", "spz-hero-bg")}
      <div class="spz-hero-inner">
        <div class="spz-hero-main">
          <div class="spz-hero-content">
            <div class="spz-hero-text">
              <div class="spz-hero-heading">
                <p class="spz-hero-eyebrow">${CONTENT.eyebrow}</p>
                <h1 class="spz-hero-title">${CONTENT.heading}</h1>
              </div>
              <div class="spz-hero-help">
                <h2 class="spz-hero-help-title">${CONTENT.helpTitle}</h2>
                <div class="spz-hero-tiles">${CONTENT.tiles.map(tileHTML).join("")}</div>
              </div>
            </div>
            <div class="${CONFIG.formSlotClass}"></div>
          </div>
          <div class="spz-hero-visual" aria-hidden="true">
            ${pictureHTML(CONTENT.assets.ui, "Blue J tax research interface", "spz-hero-ui")}
          </div>
        </div>
        <div class="spz-hero-trusted">
          <p class="spz-hero-trusted-text">${CONTENT.trustedText}</p>
          ${pictureHTML(CONTENT.assets.logos, "Trusted by leading accounting firms", "spz-hero-logos")}
        </div>
      </div>
    </section>`;

  /* ===== Tiles (multi-select + persistence + CRO2) ===== */
  const readStoredSelection = () => {
    try {
      return JSON.parse(localStorage.getItem(CONFIG.tilesStorageKey)) || [];
    } catch (error) {
      return [];
    }
  };

  const writeStoredSelection = (ids) => {
    try {
      localStorage.setItem(CONFIG.tilesStorageKey, JSON.stringify(ids));
    } catch (error) {
      log("could not persist tiles", error);
    }
  };

  const selectedLabels = () =>
    CONTENT.tiles
      .filter((tile) => readStoredSelection().includes(tile.id))
      .map((tile) => tile.label)
      .join(", ");

  const currentSelection = (section) => [...section.querySelectorAll(".spz-hero-tile.is-selected")].map((tile) => tile.dataset.tileId);

  // Send the current selection to the purchase iframe so it can append it to CRO2.
  const broadcastSelection = (ids) => {
    const iframe = document.querySelector(CONFIG.purchaseIframeSelector);
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({ type: CONFIG.tileMessageType, value: selectedLabels() }, "*");
    }
    log("tiles set", ids);
  };

  const toggleTile = (tile, section) => {
    const selected = tile.classList.toggle("is-selected");
    tile.setAttribute("aria-pressed", String(selected));
    const ids = currentSelection(section);
    writeStoredSelection(ids);
    broadcastSelection(ids);
  };

  const wireTiles = (section) => {
    const stored = readStoredSelection();
    section.querySelectorAll(".spz-hero-tile").forEach((tile) => {
      if (stored.includes(tile.dataset.tileId)) {
        tile.classList.add("is-selected");
        tile.setAttribute("aria-pressed", "true");
      }
      tile.addEventListener("click", () => toggleTile(tile, section));
    });
    log("tiles wired, restored", stored);
  };

  /* ===== Purchase iframe bridge (parent side) ===== */
  const purchaseOrigin = (iframe) => (iframe && iframe.src.indexOf("purchase.bluej.com") !== -1 ? CONFIG.purchasePrimaryOrigin : CONFIG.purchaseFallbackOrigin);

  // Client-specific handshake telling the purchase iframe to load Wingify (keep name per client).
  const postWingifyMessageToIframe = (iframe) => {
    let retryCount = 0;
    const maxRetries = 10;
    const retryDelay = 500;
    const sendLoadMessage = () => {
      if (iframe && iframe.contentWindow) {
        const targetOrigin = purchaseOrigin(iframe);
        iframe.contentWindow.postMessage({ type: "LOAD_WINGIFY" }, targetOrigin);
        log("WINGIFY LOAD message sent", targetOrigin);
        return;
      }
      retryCount += 1;
      if (retryCount < maxRetries) {
        setTimeout(sendLoadMessage, retryDelay);
        return;
      }
      log("Purchase iframe not found after retries");
    };
    sendLoadMessage();
  };

  const sendParentWidth = (iframe) => {
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage({ type: "parentWidth", width: window.innerWidth }, "*");
  };

  const sendTilesToIframe = (iframe) => {
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage({ type: CONFIG.tileMessageType, value: selectedLabels() }, "*");
  };

  // Tag the iframe src once so the form knows it is running under this experiment.
  const tagIframeSrc = (iframe) => {
    try {
      const url = new URL(iframe.src);
      if (url.searchParams.get(`spz${CONFIG.experiment}`) === "true") return;
      url.searchParams.set(`spz${CONFIG.experiment}`, "true");
      iframe.src = url.toString();
    } catch (error) {
      log("could not tag iframe src", error);
    }
  };

  // purchaseForm.v5.js sets this iframe's inline height from every purchase
  // message that includes `height`, so the taller modal embed (about 290px)
  // overwrites the hero after the popup opens. Lock the used height to the
  // value this hero embed reported. Inline height from the site cannot beat it.
  const applyIframeHeight = (iframe, height) => {
    const next = parseInt(height, 10);
    if (!next || next < 56 || next > 500) return;
    iframe.style.setProperty("--spz-hero-iframe-height", next + "px");
    iframe.setAttribute("data-spz-height", String(next));
  };

  const listenForIframeMessages = (iframe) => {
    window.addEventListener("message", (event) => {
      if (event.source !== iframe.contentWindow) return;
      const data = event.data || {};
      if (data.type === "iframeReady") {
        sendParentWidth(iframe);
        sendTilesToIframe(iframe);
      }
      if (data.type === "spz3006_resize") applyIframeHeight(iframe, data.height);
    });
  };

  const initIframeBridge = (formContainer) => {
    const iframe = formContainer.querySelector("iframe");
    if (!iframe) {
      log("iframe missing in form container");
      return;
    }
    tagIframeSrc(iframe);
    postWingifyMessageToIframe(iframe);
    iframe.addEventListener("load", () => postWingifyMessageToIframe(iframe));
    listenForIframeMessages(iframe);
    window.addEventListener("resize", () => sendParentWidth(iframe));
    // Nudge the iframe to recalc once it has settled after the move/reload.
    setTimeout(() => sendParentWidth(iframe), 500);
  };

  // Move the control form into the hero slot (moving reloads the iframe — handled by the bridge).
  const relocateForm = (section) => {
    waitForElement(CONFIG.formContainerSelector)
      .then((formContainer) => {
        const slot = section.querySelector(`.${CONFIG.formSlotClass}`);
        if (!slot) return;
        slot.appendChild(formContainer);
        log("form relocated into hero");
        initIframeBridge(formContainer);
      })
      .catch(() => log("purchase form not found, slot left empty"));
  };

  /* ===== Inject (parent page) ===== */
  const injectHero = () => {
    if (document.querySelector(rootSelector())) {
      log("already injected, skip");
      return;
    }
    const mountPoint = document.querySelector(CONFIG.injectionSelector);
    if (!mountPoint) {
      log("mount point missing");
      return;
    }
    document.body.classList.add(CONFIG.variantBodyClass);
    mountPoint.insertAdjacentHTML(CONFIG.injectionPosition, heroHTML());
    const section = document.querySelector(rootSelector());
    log("hero injected");
    wireTiles(section);
    relocateForm(section);
  };

  /* ===== Init ===== */
  // Purchase-iframe styling lives in 3006iframe.js / 3006iframe.css.
  const isPurchaseIframe = () => {
    try {
      return window.self !== window.top && /purchase\./.test(location.hostname);
    } catch (error) {
      return false;
    }
  };

  const runParentExperiment = () => {
    if (!isTargetPage()) {
      log("URL not matched, abort", location.href);
      return;
    }
    log("URL matched", location.href);
    waitForElement(CONFIG.injectionSelector)
      .then(() => injectHero())
      .catch((error) => log("injection anchor missing", error));
  };

  const init = () => {
    log("script start", location.href);
    if (isPurchaseIframe()) return;
    runParentExperiment();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ===== Downfunnel tracking (experiment cookie / squeeze-page value) ===== */
(function () {
  //Add the following code of experiment. This code will set the cookie with the experiment name and variant name.

  // Set the value of the squeezePage variable as needed:
  // true  – if you are using a squeeze page (i.e., the page contains a form)
  // false – if you are not using a squeeze page (i.e., the page does not contain a form)
  // 'both' – if you want to set both the cookie and the hidden field value (i.e., the page has a form and you also want to set a cookie)

  const squeezePage = true; // true / false / 'both'
  const expName = "3006"; //experiment name should be 1001, 1002, 1003 etc.
  const variantName = "SPZ_3006_variant"; //variantName should be _variant, _true_control etc.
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
