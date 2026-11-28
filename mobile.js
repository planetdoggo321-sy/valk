(function () {
  const MOBILE_BREAKPOINT = 767;
  const NARROW_BREAKPOINT = 390;
  let originalOverlayText = null;
  let socialRowWrapper = null;

  function ensureViewportMeta() {
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "viewport";
      document.head.appendChild(meta);
    }
    meta.content = "width=device-width, initial-scale=1.0";
  }

  function ensureSocialRowWrapper() {
    const buttons = Array.from(document.querySelectorAll(".round-button"));
    if (buttons.length === 0) return null;

    if (!socialRowWrapper) {
      socialRowWrapper = document.createElement("div");
      socialRowWrapper.id = "vk-mobile-social-row";
      buttons[0].parentNode.insertBefore(socialRowWrapper, buttons[0]);
      buttons.forEach((btn) => socialRowWrapper.appendChild(btn));
    }

    return socialRowWrapper;
  }

  function unwrapSocialRowWrapper() {
    if (!socialRowWrapper || !socialRowWrapper.parentNode) return;
    while (socialRowWrapper.firstChild) {
      socialRowWrapper.parentNode.insertBefore(socialRowWrapper.firstChild, socialRowWrapper);
    }
    socialRowWrapper.parentNode.removeChild(socialRowWrapper);
    socialRowWrapper = null;
  }

  function resetDesktopView() {
    document.body.classList.remove("vk-is-mobile", "vk-is-narrow-mobile");
    document.body.style.overflowX = "";
    document.body.style.lineHeight = "";
    document.body.style.webkitTextSizeAdjust = "";

    unwrapSocialRowWrapper();

    const overlayText = document.querySelector(".overlay-text");
    if (overlayText && originalOverlayText !== null) {
      overlayText.textContent = originalOverlayText;
    }

    document.querySelectorAll("[data-vk-mobile-guarded]").forEach((el) => {
      el.style.maxWidth = "";
      el.style.width = "";
      el.style.height = "";
      el.style.minHeight = "";
      el.style.gap = "";
      el.style.transform = "";
      el.style.left = "";
      el.style.top = "";
      el.style.position = "";
      el.style.boxSizing = "";
      el.removeAttribute("data-vk-mobile-guarded");
    });

    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.style.display = "";
      mainEl.style.flexDirection = "";
      mainEl.style.alignItems = "";
      mainEl.style.paddingTop = "";
      mainEl.style.width = "";
    }

    document.querySelectorAll(".header-container, .overlay-text, .box-header, .button-icon").forEach((el) => {
      el.style.position = "";
      el.style.top = "";
      el.style.left = "";
      el.style.right = "";
      el.style.bottom = "";
      el.style.transform = "";
      el.style.display = "";
      el.style.flexDirection = "";
      el.style.justifyContent = "";
      el.style.alignItems = "";
      el.style.width = "";
      el.style.maxWidth = "";
      el.style.height = "";
      el.style.margin = "";
      el.style.padding = "";
      el.style.backgroundColor = "";
      el.style.backgroundImage = "";
      el.style.color = "";
      el.style.border = "";
      el.style.borderRadius = "";
      el.style.fontSize = "";
      el.style.lineHeight = "";
      el.style.letterSpacing = "";
      el.style.textAlign = "";
      el.style.zIndex = "";
      el.style.opacity = "";
      el.style.visibility = "";
      el.style.boxSizing = "";
    });

    ["frame", "side-decoration", "button1", "button2"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.position = "";
        el.style.top = "";
        el.style.left = "";
        el.style.bottom = "";
        el.style.display = "";
        el.style.justifyContent = "";
        el.style.alignItems = "";
        el.style.width = "";
        el.style.maxWidth = "";
        el.style.height = "";
        el.style.margin = "";
        el.style.marginLeft = "";
        el.style.padding = "";
        el.style.backgroundColor = "";
        el.style.backgroundImage = "";
        el.style.border = "";
        el.style.borderRadius = "";
        el.style.transform = "";
        el.style.opacity = "";
        el.style.visibility = "";
        el.style.boxSizing = "";
      }
    });

    document.querySelectorAll(".button, .button .container, .button .container div, .button-text").forEach((el) => {
      el.style.position = "";
      el.style.top = "";
      el.style.left = "";
      el.style.bottom = "";
      el.style.display = "";
      el.style.justifyContent = "";
      el.style.alignItems = "";
      el.style.width = "";
      el.style.maxWidth = "";
      el.style.height = "";
      el.style.margin = "";
      el.style.padding = "";
      el.style.backgroundColor = "";
      el.style.backgroundImage = "";
      el.style.color = "";
      el.style.fontSize = "";
      el.style.lineHeight = "";
      el.style.transform = "";
      el.style.opacity = "";
      el.style.visibility = "";
      el.style.boxSizing = "";
    });

    document.querySelectorAll("nav, .logo").forEach((el) => {
      el.style.height = "";
      el.style.minHeight = "";
      el.style.float = "";
      el.style.display = "";
      el.style.flex = "";
      el.style.width = "";
      el.style.padding = "";
      el.style.margin = "";
      el.style.transform = "";
      el.style.left = "";
    });

    document.querySelectorAll(".nav-decoration").forEach((deco) => {
      deco.style.position = "";
      deco.style.left = "";
      deco.style.top = "";
      deco.style.transform = "";
      deco.style.display = "";
      deco.style.flexDirection = "";
      deco.style.justifyContent = "";
      deco.style.alignItems = "";
      deco.style.width = "";
      deco.style.maxWidth = "";
      deco.style.gap = "";
    });

    ["unicornleft", "unicornright"].forEach((id) => {
      const uni = document.getElementById(id);
      if (uni) {
        uni.style.width = "";
        uni.style.maxWidth = "";
        uni.style.height = "";
      }
    });

    document.querySelectorAll(".rounded-box, .round-button, .other-navbar, .other-nav-logo, .owl-logo").forEach((el) => {
      el.style.width = "";
      el.style.maxWidth = "";
      el.style.height = "";
      el.style.minHeight = "";
      el.style.position = "";
      el.style.left = "";
      el.style.top = "";
      el.style.margin = "";
      el.style.padding = "";
      el.style.display = "";
      el.style.justifyContent = "";
      el.style.alignItems = "";
      el.style.backgroundColor = "";
      el.style.backgroundImage = "";
      el.style.border = "";
      el.style.borderRadius = "";
      el.style.opacity = "";
      el.style.visibility = "";
      el.style.zIndex = "";
      el.style.boxSizing = "";
    });

    document.querySelectorAll(".other-nav-links, .button-container, .card-button").forEach((el) => {
      el.style.width = "";
      el.style.maxWidth = "";
      el.style.height = "";
      el.style.minHeight = "";
      el.style.marginTop = "";
      el.style.gap = "";
      el.style.transform = "";
    });

    document.querySelectorAll(".photo-stack, .site-footer, .stacked-gallery").forEach((el) => {
      el.style.marginTop = "";
      el.style.gap = "";
      el.style.padding = "";
    });

    document.querySelectorAll(".footer-decoration .side-image").forEach((img) => {
      img.style.width = "";
    });

    document.querySelectorAll(".video-grid, .vk-showcase, .vk-showcase-row, .vk-showcase-row--reverse").forEach((el) => {
      el.style.marginTop = "";
      el.style.marginBottom = "";
      el.style.gap = "";
      el.style.padding = "";
    });

    document.querySelectorAll(".vk-contact, .vk-contact-submit").forEach((el) => {
      el.style.minHeight = "";
      el.style.marginTop = "";
      el.style.marginBottom = "";
      el.style.padding = "";
      el.style.width = "";
    });
  }

  function guardHorizontalOverflow() {
    document.body.style.overflowX = "hidden";
    const viewportWidth = window.innerWidth;

    document.querySelectorAll("body *").forEach((el) => {
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
      if (el.closest("nav")) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > viewportWidth + 1) {
        el.style.maxWidth = "100%";
        el.style.boxSizing = "border-box";
        el.setAttribute("data-vk-mobile-guarded", "true");
      }
    });
  }

  function applyCustomMobileRules(isNarrow) {
    document.body.style.lineHeight = isNarrow ? "1.4" : "1.45";
    document.body.style.webkitTextSizeAdjust = "100%";

    // Keep nav compact and center the smaller logo
    
    const navEl = document.querySelector("nav");
    if (navEl) {
      navEl.style.height = "auto";
      navEl.style.minHeight = isNarrow ? "64px" : "70px";
    }

    document.querySelectorAll(".nav-decoration").forEach((deco) => {
      deco.style.position = "relative";
      deco.style.left = "auto";
      deco.style.top = "auto";
      deco.style.transform = "none";
      deco.style.display = "flex";
      deco.style.flexDirection = "row";
      deco.style.justifyContent = "center";
      deco.style.alignItems = "center";
      deco.style.width = "100%";
      deco.style.maxWidth = "100%";
      deco.style.gap = isNarrow ? "6px" : "8px";
    });

    const logoSize = isNarrow ? "50px" : "56px";
    document.querySelectorAll(".logo").forEach((logoEl) => {
      logoEl.style.position = "relative";
      logoEl.style.float = "none";
      logoEl.style.flex = "0 0 auto";
      logoEl.style.display = "inline-block";
      logoEl.style.width = logoSize;
      logoEl.style.height = logoSize;
      logoEl.style.padding = "4px";
      logoEl.style.margin = "0 auto";
      logoEl.style.transform = "none";
      logoEl.style.left = "auto";
      logoEl.style.boxSizing = "border-box";
    });

    ["unicornleft", "unicornright"].forEach((id) => {
      const uni = document.getElementById(id);
      if (uni) {
        uni.style.width = "42%";
        uni.style.maxWidth = isNarrow ? "125px" : "145px";
        uni.style.height = "auto";
      }
    });

    // Main stack directly beneath nav
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.style.display = "flex";
      mainEl.style.flexDirection = "column";
      mainEl.style.alignItems = "center";
      mainEl.style.width = "100%";
      mainEl.style.paddingTop = "12px";
    }

    // Logo frame oriented directly underneath the nav logo and slightly bigger
    const frame = document.getElementById("frame");
    if (frame) {
      frame.style.position = "static";
      frame.style.top = "auto";
      frame.style.left = "auto";
      frame.style.transform = "none";
      frame.style.display = "block";
      frame.style.width = isNarrow ? "315px" : "355px";
      frame.style.maxWidth = "94vw";
      frame.style.height = "auto";
      frame.style.opacity = "1";
      frame.style.visibility = "visible";
      frame.style.margin = "100px auto 12px";
      frame.style.marginLeft = isNarrow ? "90px" : "100px";
    }

    // Bigger header frame + mobile-only "About Me" text
    const headerContainer = document.querySelector(".header-container");
    if (headerContainer) {
      headerContainer.style.position = "relative";
      headerContainer.style.zIndex = "2";
      headerContainer.style.display = "flex";
      headerContainer.style.justifyContent = "center";
      headerContainer.style.alignItems = "center";
      headerContainer.style.width = "100%";
      headerContainer.style.maxWidth = "360px";
      headerContainer.style.margin = "0 auto -22px";
    }

    const sideDecoration = document.getElementById("side-decoration");
    if (sideDecoration) {
      sideDecoration.style.position = "static";
      sideDecoration.style.top = "auto";
      sideDecoration.style.left = "auto";
      sideDecoration.style.transform = "none";
      sideDecoration.style.display = "block";
      sideDecoration.style.width = "100%";
      sideDecoration.style.maxWidth = "92vw";
      sideDecoration.style.height = isNarrow ? "100px" : "100px";
      sideDecoration.style.opacity = "1";
      sideDecoration.style.visibility = "visible";
    }

    const overlayText = document.querySelector(".overlay-text");
    if (overlayText) {
      if (originalOverlayText === null) {
        originalOverlayText = overlayText.textContent;
      }
      overlayText.textContent = "About Me";
      overlayText.style.position = "absolute";
      overlayText.style.zIndex = "3";
      overlayText.style.margin = "0";
      overlayText.style.color = "#1f5e5b";
      overlayText.style.fontSize = isNarrow ? "20px" : "22px";
      overlayText.style.lineHeight = "1.1";
      overlayText.style.textAlign = "center";
      overlayText.style.opacity = "1";
      overlayText.style.visibility = "visible";
    }

    // Compact rounded bio box
    document.querySelectorAll(".rounded-box").forEach((box) => {
      box.style.position = "relative";
      box.style.zIndex = "1";
      box.style.width = "calc(100% - 36px)";
      box.style.maxWidth = isNarrow ? "330px" : "350px";
      box.style.height = "auto";
      box.style.minHeight = "0";
      box.style.margin = "0 auto 14px";
      box.style.padding = "30px 16px 16px";
      box.style.backgroundColor = "rgba(112, 95, 108, 0.86)";
      box.style.opacity = "1";
      box.style.borderRadius = "26px";
      box.style.boxSizing = "border-box";
    });

    document.querySelectorAll(".box-header").forEach((hdr) => {
      hdr.style.fontSize = isNarrow ? "20px" : "22px";
      hdr.style.color = "#1f5e5b";
      hdr.style.textAlign = "center";
      hdr.style.marginBottom = "8px";
    });

    // Keep desktop button styling (.button / .button-text) while sizing compactly for mobile
    document.querySelectorAll(".button, #button1, #button2").forEach((btn) => {
      btn.style.position = "static";
      btn.style.left = "auto";
      btn.style.bottom = "auto";
      btn.style.transform = "none";
      btn.style.display = "flex";
      btn.style.justifyContent = "center";
      btn.style.alignItems = "center";
      btn.style.width = isNarrow ? "230px" : "250px";
      btn.style.maxWidth = "85vw";
      btn.style.height = "40px";
      btn.style.margin = "0 auto 8px";
      btn.style.padding = "0 12px";
      btn.style.opacity = "1";
      btn.style.visibility = "visible";
      btn.style.boxSizing = "border-box";
    });

    document.querySelectorAll(".button .container").forEach((c) => {
      c.style.display = "flex";
      c.style.justifyContent = "center";
      c.style.alignItems = "center";
      c.style.width = "100%";
      c.style.height = "100%";
      c.style.margin = "0";
      c.style.padding = "0";
    });

    document.querySelectorAll(".button .container div").forEach((inner) => {
      inner.style.backgroundColor = "transparent";
      inner.style.width = "auto";
      inner.style.height = "auto";
      inner.style.margin = "0";
      inner.style.padding = "0";
      inner.style.fontSize = "inherit";
    });

    document.querySelectorAll(".button-text").forEach((txt) => {
      txt.style.position = "static";
      txt.style.fontSize = isNarrow ? "17px" : "19px";
      txt.style.lineHeight = "1.1";
    });

    // Force all three social media buttons into a single side-by-side row
    const rowEl = ensureSocialRowWrapper();
    if (rowEl) {
      rowEl.style.display = "flex";
      rowEl.style.flexDirection = "row";
      rowEl.style.flexWrap = "nowrap";
      rowEl.style.justifyContent = "center";
      rowEl.style.alignItems = "center";
      rowEl.style.gap = isNarrow ? "12px" : "16px";
      rowEl.style.width = "100%";
      rowEl.style.margin = "8px auto 24px";
      rowEl.style.padding = "0 12px";
      rowEl.style.boxSizing = "border-box";
    }

    const btnSize = isNarrow ? 50 : 56;
    document.querySelectorAll(".round-button").forEach((btn) => {
      btn.style.position = "static";
      btn.style.left = "auto";
      btn.style.top = "auto";
      btn.style.flex = "0 0 auto";
      btn.style.display = "inline-flex";
      btn.style.justifyContent = "center";
      btn.style.alignItems = "center";
      btn.style.width = `${btnSize}px`;
      btn.style.height = `${btnSize}px`;
      btn.style.padding = "0";
      btn.style.margin = "0";
      btn.style.opacity = "1";
      btn.style.visibility = "visible";
      btn.style.boxSizing = "border-box";
    });

    document.querySelectorAll(".round-button .button-icon").forEach((icon) => {
      icon.style.display = "block";
      icon.style.width = "100%";
      icon.style.height = "100%";
      icon.style.objectFit = "contain";
      icon.style.opacity = "1";
      icon.style.visibility = "visible";
    });

    // Secondary sections
    document.querySelectorAll(".other-nav-links").forEach((links) => {
      links.style.height = "auto";
      links.style.minHeight = "36px";
    });

    document.querySelectorAll(".button-container").forEach((container) => {
      container.style.marginTop = isNarrow ? "95px" : "105px";
      container.style.gap = isNarrow ? "20px" : "24px";
    });

    document.querySelectorAll(".button-container .card-button:last-child").forEach((lastCard) => {
      lastCard.style.transform = "none";
    });

    document.querySelectorAll(".photo-stack").forEach((stack) => {
      stack.style.marginTop = isNarrow ? "84px" : "96px";
      stack.style.gap = isNarrow ? "20px" : "28px";
    });

    document.querySelectorAll(".stacked-gallery").forEach((gallery) => {
      gallery.style.marginTop = isNarrow ? "80px" : "88px";
      gallery.style.gap = isNarrow ? "14px" : "16px";
    });

    document.querySelectorAll(".site-footer").forEach((footer) => {
      footer.style.marginTop = isNarrow ? "44px" : "56px";
    });

    document.querySelectorAll(".footer-decoration .side-image").forEach((img) => {
      img.style.width = isNarrow ? "44px" : "54px";
    });

    document.querySelectorAll(".video-grid").forEach((grid) => {
      grid.style.marginTop = isNarrow ? "84px" : "96px";
      grid.style.gap = isNarrow ? "20px" : "24px";
    });

    document.querySelectorAll(".vk-showcase-row, .vk-showcase-row--reverse").forEach((row) => {
      row.style.marginBottom = isNarrow ? "28px" : "36px";
      row.style.gap = isNarrow ? "14px" : "18px";
    });

    document.querySelectorAll(".vk-contact").forEach((contact) => {
      contact.style.minHeight = "auto";
      contact.style.marginTop = isNarrow ? "78px" : "88px";
      contact.style.marginBottom = isNarrow ? "36px" : "48px";
      contact.style.padding = isNarrow ? "22px 12px 32px" : "28px 16px 40px";
    });

    document.querySelectorAll(".vk-contact-submit").forEach((btn) => {
      btn.style.width = "100%";
    });
  }

  function syncViewport() {
    const width = window.innerWidth;
    const isMobile = width <= MOBILE_BREAKPOINT;
    const isNarrow = width <= NARROW_BREAKPOINT;

    if (!isMobile) {
      resetDesktopView();
      return;
    }

    document.body.classList.add("vk-is-mobile");
    document.body.classList.toggle("vk-is-narrow-mobile", isNarrow);

    guardHorizontalOverflow();
    applyCustomMobileRules(isNarrow);
  }

  function init() {
    ensureViewportMeta();
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    window.addEventListener("orientationchange", syncViewport, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();




/* CURIOSITY */


(function () {
  const MOBILE_BREAKPOINT = 767;
  const NARROW_BREAKPOINT = 390;
  let socialRowWrapper = null;

  function ensureViewportMeta() {
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "viewport";
      document.head.appendChild(meta);
    }
    meta.content = "width=device-width, initial-scale=1.0";
  }

  function ensureSocialRowWrapper() {
    const buttons = Array.from(document.querySelectorAll(".round-button"));
    if (buttons.length === 0) return null;

    if (!socialRowWrapper) {
      socialRowWrapper = document.createElement("div");
      socialRowWrapper.id = "vk-mobile-social-row";
      buttons[0].parentNode.insertBefore(socialRowWrapper, buttons[0]);
      buttons.forEach((btn) => socialRowWrapper.appendChild(btn));
    }

    return socialRowWrapper;
  }

  function unwrapSocialRowWrapper() {
    if (!socialRowWrapper || !socialRowWrapper.parentNode) return;
    while (socialRowWrapper.firstChild) {
      socialRowWrapper.parentNode.insertBefore(socialRowWrapper.firstChild, socialRowWrapper);
    }
    socialRowWrapper.parentNode.removeChild(socialRowWrapper);
    socialRowWrapper = null;
  }

  function clearInlineStyles(elements, props) {
    elements.forEach((el) => {
      if (!el) return;
      props.forEach((prop) => {
        el.style[prop] = "";
      });
    });
  }

  function resetDesktopView() {
    document.body.classList.remove("vk-is-mobile", "vk-is-narrow-mobile", "vk-mobile-gif-active");
    document.body.style.overflowX = "";
    document.body.style.lineHeight = "";
    document.body.style.webkitTextSizeAdjust = "";

    unwrapSocialRowWrapper();

    document.querySelectorAll("[data-vk-mobile-guarded]").forEach((el) => {
      el.style.maxWidth = "";
      el.style.boxSizing = "";
      el.removeAttribute("data-vk-mobile-guarded");
    });

    document.querySelectorAll(".card-button .button-animation").forEach((gifImg) => {
      gifImg.removeAttribute("data-vk-gif-started");
    });

    const controlled = [
      document.querySelector("nav.other-navbar"),
      document.querySelector(".other-nav-logo"),
      document.querySelector(".owl-logo"),
      document.querySelector(".logo-animation"),
      document.querySelector(".other-nav-links"),
      document.querySelector(".button-container"),
      ...document.querySelectorAll(
        ".button-container .card-button, .card-button .button-base, .card-button .button-animation, .round-button, .button-icon"
      )
    ];

    clearInlineStyles(controlled, [
      "position",
      "top",
      "left",
      "right",
      "bottom",
      "transform",
      "display",
      "flex",
      "flexDirection",
      "flexWrap",
      "justifyContent",
      "alignItems",
      "alignSelf",
      "gap",
      "width",
      "maxWidth",
      "height",
      "minHeight",
      "margin",
      "marginTop",
      "marginBottom",
      "marginLeft",
      "marginRight",
      "padding",
      "overflow",
      "borderRadius",
      "objectFit",
      "opacity",
      "visibility",
      "zIndex",
      "boxSizing"
    ]);
  }

  function guardHorizontalOverflow() {
    document.body.style.overflowX = "hidden";
    const viewportWidth = window.innerWidth;

    document.querySelectorAll("body *").forEach((el) => {
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
      if (el.closest("nav")) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > viewportWidth + 1) {
        el.style.maxWidth = "100%";
        el.style.boxSizing = "border-box";
        el.setAttribute("data-vk-mobile-guarded", "true");
      }
    });
  }

  function applyCustomMobileRules(isNarrow) {
    document.body.classList.add("vk-mobile-gif-active");
    document.body.style.lineHeight = isNarrow ? "1.4" : "1.45";
    document.body.style.webkitTextSizeAdjust = "100%";

    // Curiosity page: staggered left/right cards with auto-playing GIFs on mobile
    const buttonContainer = document.querySelector(".button-container");
    const cardButtons = Array.from(document.querySelectorAll(".button-container .card-button"));

    if (buttonContainer) {
      buttonContainer.style.display = "flex";
      buttonContainer.style.flexDirection = "column";
      buttonContainer.style.width = "100%";
      buttonContainer.style.maxWidth = "380px";
      buttonContainer.style.margin = isNarrow ? "90px auto 36px" : "100px auto 44px";
      buttonContainer.style.padding = "0 16px";
      buttonContainer.style.gap = isNarrow ? "16px" : "20px";
      buttonContainer.style.boxSizing = "border-box";
    }

    const cardWidth = isNarrow ? "150px" : "166px";
    const cardHeight = isNarrow ? "232px" : "256px";

    cardButtons.forEach((card, idx) => {
      const alignLeft = idx % 2 === 0;
      card.style.position = "relative";
      card.style.alignSelf = alignLeft ? "flex-start" : "flex-end";
      card.style.width = cardWidth;
      card.style.height = cardHeight;
      card.style.margin = "0";
      card.style.padding = "0";
      card.style.overflow = "hidden";
      card.style.borderRadius = "10px";
      card.style.transform = "none";
      card.style.boxSizing = "border-box";
    });

    // Keep base card visible underneath as a fallback while GIF plays on top
    document.querySelectorAll(".card-button .button-base").forEach((baseImg) => {
      baseImg.style.position = "absolute";
      baseImg.style.top = "0";
      baseImg.style.left = "0";
      baseImg.style.width = "100%";
      baseImg.style.height = "100%";
      baseImg.style.display = "block";
      baseImg.style.objectFit = "cover";
      baseImg.style.opacity = "1";
      baseImg.style.visibility = "visible";
      baseImg.style.zIndex = "1";
    });

    // Mobile only: show and auto-play animated GIFs
    document.querySelectorAll(".card-button .button-animation").forEach((gifImg) => {
      gifImg.style.position = "absolute";
      gifImg.style.top = "0";
      gifImg.style.left = "0";
      gifImg.style.width = "100%";
      gifImg.style.height = "100%";
      gifImg.style.display = "block";
      gifImg.style.objectFit = "cover";
      gifImg.style.opacity = "1";
      gifImg.style.visibility = "visible";
      gifImg.style.zIndex = "2";

      if (!gifImg.hasAttribute("data-vk-gif-started") && gifImg.getAttribute("src")) {
        const currentSrc = gifImg.getAttribute("src");
        gifImg.setAttribute("data-vk-gif-started", "true");
        gifImg.setAttribute("src", currentSrc);
      }
    });

    // Social row if present on page
    const rowEl = ensureSocialRowWrapper();
    if (rowEl) {
      rowEl.style.display = "flex";
      rowEl.style.flexDirection = "row";
      rowEl.style.flexWrap = "nowrap";
      rowEl.style.justifyContent = "center";
      rowEl.style.alignItems = "center";
      rowEl.style.gap = isNarrow ? "12px" : "16px";
      rowEl.style.width = "100%";
      rowEl.style.margin = "8px auto 24px";
      rowEl.style.padding = "0 12px";
      rowEl.style.boxSizing = "border-box";
    }
  }

  function syncViewport() {
    const width = window.innerWidth;
    const isMobile = width <= MOBILE_BREAKPOINT;
    const isNarrow = width <= NARROW_BREAKPOINT;

    if (!isMobile) {
      resetDesktopView();
      return;
    }

    document.body.classList.add("vk-is-mobile");
    document.body.classList.toggle("vk-is-narrow-mobile", isNarrow);

    guardHorizontalOverflow();
    applyCustomMobileRules(isNarrow);
  }

  function init() {
    ensureViewportMeta();
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    window.addEventListener("orientationchange", syncViewport, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// Mobile only: resize "What Is Your Curiosity?" nav heading
    document.querySelectorAll(".other-nav-links, .other-nav-links *").forEach((el) => {
      el.style.fontSize = isNarrow ? "13px" : "15px";
      el.style.lineHeight = "1.15";
      el.style.letterSpacing = "0.04em";
      el.style.whiteSpace = "nowrap";
    });

    // Mobile only: resize ALL card headings ("Animation Production", "Projects & Exhibitions",
    // "Paintings & Prints", "Photography") and any nested text tags inside .card-button
    document.querySelectorAll(".card-button, .card-button *:not(img)").forEach((el) => {
      el.style.fontSize = isNarrow ? "11px" : "12px";
      el.style.lineHeight = "1.2";
      el.style.letterSpacing = "0.04em";
      el.style.textAlign = "center";
      el.style.wordBreak = "normal";
      el.style.overflowWrap = "break-word";
    });

    const controlled = [
      document.querySelector("nav.other-navbar"),
      document.querySelector(".other-nav-logo"),
      document.querySelector(".owl-logo"),
      document.querySelector(".logo-animation"),
      document.querySelector(".button-container"),
      ...document.querySelectorAll(
        ".other-nav-links, .other-nav-links *, .button-container .card-button, .card-button *, .round-button, .button-icon"
      )
    ];