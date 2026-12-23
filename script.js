// Aarambh Agency — Meta Ads Landing Page Vanilla JS

// 1. CONFIGURATION PLACEHOLDERS
const WHATSAPP_NUMBER = "917573930155";
const META_PIXEL_ID = "1740121744339013";
const PORTFOLIO_URL = "https://instagram.com/aarambhagency";
const TRUST_LINE_TEXT = "";

const GOOGLE_RATING = "4.5";
const GOOGLE_REVIEW_COUNT = "80+";
const SLOTS_LEFT = 2;
const GOOGLE_REVIEWS_URL = "https://g.page/r/CXaL0WOpWoEKEBM";
const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CXaL0WOpWoEKEBM/review";

const $ = (id) => document.getElementById(id);

// 2. OUR WORK PORTFOLIO ITEMS
const CLIENT_REELS = [
  { n: "01", niche: "Healthcare", title: "" },
  { n: "02", niche: "Real Estate", title: "" },
  { n: "03", niche: "Finance & Investing", title: "" },
  { n: "04", niche: "Finance & Investing", title: "" }
];

const CLIENT_SITES = [
  { name: "Shiv Native", tag: "Real Estate", url: "https://shine-native-real-estate.netlify.app/" },
  { name: "Artisian Print Co", tag: "Print & Package", url: "https://artisian-print-co.netlify.app/" },
  { name: "Bilnath Health Care", tag: "Ayurvedic", url: "https://bilnathhealthcare.netlify.app/" }
];

const CLIENT_SOCIALS = [
  { name: "Ziddi Trader", handle: "zidditrader_", url: "https://www.instagram.com/zidditrader_", avatar: "" },
  { name: "Fynest Media co.", handle: "fynest_media", url: "https://www.instagram.com/fynest_media", avatar: "" },
  { name: "Nivaas Properties", handle: "nivaasproperties.in", url: "https://www.instagram.com/nivaasproperties.in", avatar: "" },
  { name: "Prachin Holistic Care", handle: "prachin_holistic_care", url: "https://www.instagram.com/prachin_holistic_care", avatar: "" }
];

// 3. TRACKING HELPERS
const hasPixel = () => typeof fbq === "function" && META_PIXEL_ID && META_PIXEL_ID !== "YOUR_META_PIXEL_ID_HERE";

// Pixel init + PageView now live in the <head> of index.html.
// The React lead form fires the Lead event at Step 1.
function initMetaPixel() {}

function fireLeadPixel(eventName, extra = {}) {
  // WhatsApp clicks use Contact; the form's Step 1 handles the Lead event.
  if (hasPixel()) fbq("track", "Contact", { event_source: eventName, page_url: window.location.href, ...extra });
}

function getCookie(name) {
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : "";
}

function buildWhatsAppUrl(msg) {
  const phone = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg || "Hi Aarambh Agency, I would like to book a free call about Facebook and Instagram ads for my business.")}`;
}

// 4. LEAD FORM
// The two-step form is mounted from assets/lead-form.js.

document.querySelectorAll(".form-wa-direct-btn").forEach((btn) => {
  const loc = btn.getAttribute("data-form-location") || (btn.id.startsWith("top-") ? "top" : "main");
  btn.href = buildWhatsAppUrl();
  btn.onclick = () => fireLeadPixel("WhatsApp_FormDirect_Click", { form_location: loc });
});

// 5. OUR WORK CAROUSEL & TABS
(function initWork() {
  document.querySelectorAll(".tab-container").forEach((container) => {
    const tabs = [...container.querySelectorAll(".tab-btn")];
    const panels = container.querySelectorAll(".tab-panel");

    tabs.forEach((tab, index) => {
      tab.onclick = () => {
        const active = tab.getAttribute("data-tab");
        tabs.forEach((t) => {
          const match = t === tab;
          t.classList.toggle("active", match);
          t.setAttribute("aria-selected", match ? "true" : "false");
          t.tabIndex = match ? 0 : -1;
        });
        panels.forEach((p) => {
          const match = p.id === `panel-${active}`;
          p.classList.toggle("active", match);
          p.hidden = !match;
        });

        if (active !== "hl-reels" && active !== "reels") {
          pauseAllReelPreviews();
        } else if (typeof checkVisibleReelPreviews === "function") {
          checkVisibleReelPreviews();
        }

        const workCtaBtn = $("work-cta-btn");
        const portfolioLink = $("portfolio-link");
        if (workCtaBtn && container.closest("#work")) {
          workCtaBtn.textContent = "Book My Free Call";
        }
        if (portfolioLink && container.closest("#work")) {
          portfolioLink.style.display = (active === "websites" || active === "social") ? "none" : "";
        }

        const generalCta = container.closest(".highlights-block")?.querySelector(".section-cta-wrap");
        if (generalCta) {
          generalCta.style.display = (active === "hl-social") ? "none" : "";
        }
      };

      tab.onkeydown = (e) => {
        let idx = null;
        if (e.key === "ArrowRight") idx = (index + 1) % tabs.length;
        if (e.key === "ArrowLeft") idx = (index - 1 + tabs.length) % tabs.length;
        if (idx !== null) {
          e.preventDefault();
          tabs[idx].focus();
          tabs[idx].click();
        }
      };
    });
  });
})();

// 6. LIGHTBOX MODAL & REELS PLAYER
const lightbox = $("lightbox-modal");
const lightboxBody = $("lightbox-body");
const lightboxCaption = $("lightbox-caption");
const lightboxClose = $("lightbox-close");
const lightboxBackdrop = $("lightbox-backdrop");
let lastLightboxTrigger = null;

// REELS COLLECTION (Our Highlights: 9:16 reels)
const REELS = [
  { n: "04", title: "", niche: "" },
  { n: "05", title: "", niche: "" },
  { n: "06", title: "", niche: "" },
  { n: "07", title: "", niche: "" },
  { n: "08", title: "", niche: "" },
  { n: "09", title: "", niche: "" },
  { n: "10", title: "", niche: "" }
];

const activeReelPreviews = new Set();
const MAX_CONCURRENT_REEL_PREVIEWS = 4;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function pauseReelPreview(video) {
  if (!video) return;
  video.pause();
  activeReelPreviews.delete(video);
  const card = video.closest(".reel-card");
  if (card) card.classList.remove("playing");
}

function playReelPreview(video) {
  if (prefersReducedMotion) return;
  if (activeReelPreviews.size >= MAX_CONCURRENT_REEL_PREVIEWS) return;
  if (!video.src && video.dataset.src) {
    video.src = video.dataset.src;
    video.load();
  }
  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      activeReelPreviews.add(video);
      const card = video.closest(".reel-card");
      if (card) card.classList.add("playing");
    }).catch(() => {
      activeReelPreviews.delete(video);
      const card = video.closest(".reel-card");
      if (card) card.classList.remove("playing");
    });
  }
}

function pauseAllReelPreviews() {
  activeReelPreviews.forEach((v) => {
    v.pause();
    const card = v.closest(".reel-card");
    if (card) card.classList.remove("playing");
  });
  activeReelPreviews.clear();
}

function openReelLightbox(item) {
  if (!lightbox || !lightboxBody) return;
  pauseAllReelPreviews();
  lastLightboxTrigger = document.activeElement;

  const dialog = lightbox.querySelector(".lightbox-dialog");
  if (dialog) {
    dialog.classList.remove("proof-dialog");
    dialog.classList.add("reel-dialog");
  }

  const prefix = item.prefix || "reel";
  const fullSrc = `assets/reels/${prefix}${item.n}-full.mp4`;
  lightboxBody.innerHTML = `<video src="${fullSrc}" controls autoplay playsinline class="lightbox-media reel-full-media"></video>`;

  if (lightboxCaption) {
    const hasTitle = Boolean(item.title && item.title.trim() !== "");
    const hasNiche = Boolean(item.niche && item.niche.trim() !== "");
    if (hasTitle || hasNiche) {
      const parts = [];
      if (hasTitle) parts.push(`<strong>${item.title}</strong>`);
      if (hasNiche) parts.push(`<span>${item.niche}</span>`);
      lightboxCaption.innerHTML = parts.join(" · ");
      lightboxCaption.style.display = "block";
    } else {
      lightboxCaption.innerHTML = "";
      lightboxCaption.style.display = "none";
    }
  }

  lightbox.hidden = false;
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  lightboxClose?.focus({ preventScroll: true });

  const fullVideo = lightboxBody.querySelector("video");
  if (fullVideo) {
    fullVideo.muted = false;
    fullVideo.play().catch(() => {});
  }
}

function openLightbox(item) {
  if (!lightbox || !lightboxBody) return;
  pauseAllReelPreviews();

  lastLightboxTrigger = (item && item.trigger) || document.activeElement;

  const dialog = lightbox.querySelector(".lightbox-dialog");
  if (dialog) {
    dialog.classList.remove("reel-dialog", "proof-dialog");
  }

  if (item && item.type === "proof") {
    if (dialog) dialog.classList.add("proof-dialog");
    if (lightboxCaption) {
      lightboxCaption.innerHTML = "";
      lightboxCaption.style.display = "none";
    }
    lightboxBody.innerHTML = "";
    const proofImg = document.createElement("img");
    proofImg.src = item.media;
    proofImg.alt = item.alt || "Meta Ads Manager screenshot";
    proofImg.className = "lightbox-proof-img";
    lightboxBody.appendChild(proofImg);

    const scrollToCostPerResult = () => {
      if (!lightboxBody || lightbox.hidden) return;
      const targetLeft = Math.max(0, Math.round(lightboxBody.scrollWidth * 0.575 - lightboxBody.clientWidth / 2));
      lightboxBody.scrollLeft = targetLeft;
      lightboxBody.scrollTop = 0;
    };

    lightbox.hidden = false;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (!proofImg.complete) {
      proofImg.addEventListener("load", scrollToCostPerResult, { once: true });
    }
    requestAnimationFrame(() => {
      scrollToCostPerResult();
      if (lightboxClose) lightboxClose.focus();
    });
    return;
  }

  if (lightboxCaption) lightboxCaption.style.display = "block";

  const isVideo = item.type === "video" || (item.media && item.media.endsWith(".mp4"));
  lightboxBody.innerHTML = isVideo
    ? `<video src="${item.media}" controls autoplay playsinline class="lightbox-media"></video>`
    : `<img src="${item.media}" alt="${item.desc || 'Preview'}" class="lightbox-media" onerror="this.parentElement.innerHTML='<div class=\\'lightbox-error\\'><strong>${item.tag}</strong><p>${item.desc}</p></div>'">`;

  if (lightboxCaption) {
    lightboxCaption.innerHTML = `<strong>${item.tag || ''}</strong>: ${item.desc || ''} &nbsp;·&nbsp; <span class="lightbox-res">${item.result || ''}</span>`;
  }
  lightbox.hidden = false;
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  const activeVid = lightboxBody ? lightboxBody.querySelector("video") : null;
  if (activeVid) {
    activeVid.pause();
    activeVid.currentTime = 0;
    activeVid.src = "";
  }
  lightbox.hidden = true;
  if (lightboxBody) {
    lightboxBody.scrollLeft = 0;
    lightboxBody.scrollTop = 0;
    lightboxBody.innerHTML = "";
  }
  const dialog = lightbox.querySelector(".lightbox-dialog");
  if (dialog) dialog.classList.remove("reel-dialog", "proof-dialog");
  if (lightboxCaption) lightboxCaption.style.display = "block";
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";

  if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
    lastLightboxTrigger.focus({ preventScroll: true });
  }
  lastLightboxTrigger = null;

  const reelsPanel = $("panel-hl-reels");
  if (reelsPanel && !reelsPanel.hidden && typeof checkVisibleReelPreviews === "function") {
    checkVisibleReelPreviews();
  }
}

let checkVisibleReelPreviews = () => {};

function setupReelsCarousel({ track, dotsContainer, btnPrev, btnNext, items, prefix = "reel" }) {
  if (!track) return;

  track.innerHTML = "";
  if (dotsContainer) dotsContainer.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reel-card";
    card.setAttribute("aria-label", `Play Reel ${item.n}`);
    card.setAttribute("data-n", item.n);
    card.setAttribute("data-index", String(index));

    const hasTitle = Boolean(item.title && item.title.trim() !== "");
    const hasNiche = Boolean(item.niche && item.niche.trim() !== "");

    const overlayHtml = (hasTitle || hasNiche)
      ? `<div class="reel-overlay">
          ${hasTitle ? `<div class="reel-title">${item.title}</div>` : ""}
          ${hasNiche ? `<div class="reel-niche">${item.niche}</div>` : ""}
        </div>`
      : "";

    card.innerHTML = `
      <img src="assets/reels/${prefix}${item.n}-poster.webp" alt="Reel ${item.n} thumbnail" class="reel-poster" loading="lazy" width="240" height="427">
      <video class="reel-video" muted loop playsinline preload="none" poster="assets/reels/${prefix}${item.n}-poster.webp" data-src="assets/reels/${prefix}${item.n}-preview.mp4"></video>
      <div class="reel-play-badge" aria-hidden="true">
        <span class="reel-play-icon">▶</span>
      </div>
      ${overlayHtml}
    `;

    card.addEventListener("click", () => {
      openReelLightbox({ ...item, prefix });
    });

    track.appendChild(card);

    if (dotsContainer) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `reel-dot${index === 0 ? " active" : ""}`;
      dot.setAttribute("aria-label", `Go to reel ${item.n}`);
      dot.addEventListener("click", () => {
        card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      });
      dotsContainer.appendChild(dot);
    }
  });

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      const cardWidth = track.querySelector(".reel-card")?.offsetWidth || 240;
      track.scrollBy({ left: -(cardWidth + 14) * 2, behavior: "smooth" });
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      const cardWidth = track.querySelector(".reel-card")?.offsetWidth || 240;
      track.scrollBy({ left: (cardWidth + 14) * 2, behavior: "smooth" });
    });
  }

  function updateActiveDot() {
    if (!dotsContainer) return;
    const cards = [...track.querySelectorAll(".reel-card")];
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    const dots = dotsContainer.querySelectorAll(".reel-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === closestIndex);
    });
  }

  function updateNavButtons() {
    if (!btnPrev || !btnNext) return;
    btnPrev.disabled = track.scrollLeft <= 5;
    btnNext.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
  }

  let scrollRaf;
  track.addEventListener("scroll", () => {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(() => {
      updateActiveDot();
      checkVisibleReelPreviews();
      updateNavButtons();
    });
  }, { passive: true });

  updateNavButtons();
}

let reelObserver = null;
function initReelObserver() {
  if (!("IntersectionObserver" in window) || prefersReducedMotion) return;
  reelObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.6) {
        playReelPreview(v);
      } else {
        pauseReelPreview(v);
      }
    });
    checkVisibleReelPreviews();
  }, {
    root: null,
    threshold: [0, 0.6]
  });

  document.querySelectorAll("video.reel-video").forEach((v) => reelObserver.observe(v));
}

checkVisibleReelPreviews = function() {
  if (prefersReducedMotion) return;
  const tracksToCheck = [
    { track: $("carousel-reels"), panel: $("panel-reels") },
    { track: $("reels-track"), panel: $("panel-hl-reels") }
  ];

  tracksToCheck.forEach(({ track, panel }) => {
    if (!track || !panel || panel.hidden) return;
    const cards = track.querySelectorAll(".reel-card");
    const trackRect = track.getBoundingClientRect();
    if (trackRect.width === 0) return;

    cards.forEach((c) => {
      if (activeReelPreviews.size >= MAX_CONCURRENT_REEL_PREVIEWS) return;
      const v = c.querySelector("video.reel-video");
      if (!v || activeReelPreviews.has(v)) return;
      const rect = c.getBoundingClientRect();
      const visibleLeft = Math.max(rect.left, trackRect.left);
      const visibleRight = Math.min(rect.right, trackRect.right);
      const visibleWidth = Math.max(0, visibleRight - visibleLeft);
      const ratio = visibleWidth / rect.width;
      if (ratio >= 0.6) {
        playReelPreview(v);
      }
    });
  });
};

function initOurHighlightsReels() {
  setupReelsCarousel({
    track: $("carousel-reels"),
    dotsContainer: $("client-reels-dots"),
    btnPrev: $("client-reels-btn-prev"),
    btnNext: $("client-reels-btn-next"),
    items: CLIENT_REELS,
    prefix: "client"
  });

  setupReelsCarousel({
    track: $("reels-track"),
    dotsContainer: $("reels-dots"),
    btnPrev: $("reels-btn-prev"),
    btnNext: $("reels-btn-next"),
    items: REELS,
    prefix: "reel"
  });

  initReelObserver();
}

if (lightboxClose) lightboxClose.onclick = closeLightbox;
if (lightboxBackdrop) lightboxBackdrop.onclick = closeLightbox;
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
});

const clientProofTrigger = $("client-proof-trigger");
if (clientProofTrigger) {
  clientProofTrigger.addEventListener("click", () => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    openLightbox({
      type: "proof",
      media: "assets/client-results.webp",
      alt: "Meta Ads Manager screenshot showing 52 campaigns, ₹5.73 lakh total spent and cost per lead from ₹59",
      trigger: clientProofTrigger
    });
  });
}

// 7. STICKY MOBILE BOTTOM BAR (below 1024px; hidden until hero ends and while #form is on screen)
(function initStickyBar() {
  const bar = $("sticky-bar");
  const heroEl = $("hero");
  const formEl = $("form");            // the bottom form section
  const stickyWa = $("sticky-wa-btn");
  const stickyCountdown = $("sticky-countdown");
  const stickyUrgencySep = $("sticky-urgency-sep");
  const stickySlots = $("sticky-slots");

  if (stickySlots) {
    stickySlots.textContent = `Only ${SLOTS_LEFT} ${SLOTS_LEFT === 1 ? "slot" : "slots"} left`;
  }

  if (stickyCountdown) {
    const STORAGE_KEY = "aarambh_sticky_countdown_end";
    const DURATION_MS = 5 * 60 * 1000;
    let endTime = 0;

    try {
      const saved = parseInt(sessionStorage.getItem(STORAGE_KEY) || "", 10);
      if (Number.isFinite(saved) && saved > 0) {
        endTime = saved;
      } else {
        endTime = Date.now() + DURATION_MS;
        sessionStorage.setItem(STORAGE_KEY, String(endTime));
      }
    } catch (err) {
      endTime = Date.now() + DURATION_MS;
    }

    let timerId = null;
    function renderCountdown() {
      const remainingSec = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      if (remainingSec <= 0) {
        stickyCountdown.hidden = true;
        if (stickyUrgencySep) stickyUrgencySep.hidden = true;
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
        return;
      }
      const mins = String(Math.floor(remainingSec / 60)).padStart(2, "0");
      const secs = String(remainingSec % 60).padStart(2, "0");
      stickyCountdown.textContent = `${mins}:${secs}`;
    }

    renderCountdown();
    if (endTime > Date.now()) {
      timerId = setInterval(renderCountdown, 1000);
    }
  }

  if (stickyWa) {
    stickyWa.href = buildWhatsAppUrl();
    stickyWa.onclick = () => fireLeadPixel("WhatsApp_Sticky_Click");
  }
  if (!bar || !heroEl) return;

  let mainFormVisible = false;
  let ticking = false;

  function update() {
    ticking = false;
    let hide = true;

    if (window.innerWidth < 1024) {
      const barH = bar.offsetHeight || 130;
      // hero (including its contact form) has ended and is fully above the bar
      const heroEnded = heroEl.getBoundingClientRect().bottom <= window.innerHeight - barH;
      hide = !heroEnded || mainFormVisible;
    }

    bar.classList.toggle("hidden-sticky", hide);
    document.body.classList.toggle("sticky-on", !hide);
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  // hide the bar while the bottom form is on screen
  if ("IntersectionObserver" in window && formEl) {
    new IntersectionObserver((entries) => {
      mainFormVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0 }).observe(formEl);
  }

  update();
})();

// 9. SOCIAL CHANNELS CONFIGURATION (Our Highlights: Social Tab)
const SOCIALS = [
  {
    platform: "Instagram",
    handle: "@aarambhagency.in",
    url: "https://www.instagram.com/aarambhagency.in",
    followers: ""
  },
  {
    platform: "Facebook",
    handle: "Aarambh Agency",
    url: "https://www.facebook.com/aarambhagency",
    followers: ""
  },
  {
    platform: "LinkedIn",
    handle: "Aarambh Agency",
    url: "https://www.linkedin.com/in/aarambhagency",
    followers: ""
  },
  {
    platform: "X",
    handle: "@aarambhagency",
    url: "https://x.com/aarambhagency",
    followers: ""
  },
  {
    platform: "Threads",
    handle: "@aarambh.agency.in",
    url: "https://www.threads.com/@aarambh.agency.in",
    followers: ""
  }
];

const SOCIAL_ICONS = {
  Instagram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  Facebook: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
  LinkedIn: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  X: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`,
  Threads: `<svg width="22" height="22" viewBox="0 0 192 192" fill="currentColor" aria-hidden="true"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.745C75.2952 44.745 57.6974 58.7405 52.8878 79.4678L71.4938 83.7915C74.6291 70.2789 84.708 62.4632 97.2474 62.4632C97.3242 62.4632 97.401 62.4638 97.4772 62.4645C110.155 62.5459 118.98 71.7456 120.301 87.2758C113.237 86.8404 105.776 87.0544 98.0558 87.9407C72.8427 90.8354 58.0772 104.421 59.2942 123.633C60.4074 141.206 75.3116 151.728 92.5188 151.728C108.069 151.728 119.825 143.181 124.966 129.563C131.633 138.878 141.053 144.174 153.385 144.174C168.047 144.174 178.693 135.253 181.714 120.395L163.504 116.697C161.745 125.347 156.402 129.289 149.385 129.289C139.73 129.289 133.407 121.233 130.65 106.966C135.156 102.261 138.784 96.2238 141.537 88.9883ZM101.444 133.092C92.2046 133.092 84.8727 127.323 84.3471 119.027C83.7431 109.492 92.4283 103.551 103.541 102.275C108.974 101.651 114.28 101.597 119.266 102.046C117.29 122.95 109.914 133.092 101.444 133.092Z"/></svg>`
};

function initSocialHighlights() {
  const grid = $("social-cards-grid");
  if (!grid) return;
  grid.innerHTML = SOCIALS.map((item) => {
    const iconSvg = SOCIAL_ICONS[item.platform] || "";
    const followersHtml = item.followers ? `<span class="social-followers">${item.followers}</span>` : "";
    return `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-card" aria-label="Aarambh Agency on ${item.platform} (opens in new tab)" role="listitem">
        <div class="social-icon-circle" aria-hidden="true">${iconSvg}</div>
        <div class="social-card-info">
          <span class="social-platform">${item.platform}</span>
          <span class="social-handle">${item.handle}</span>
          ${followersHtml}
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="social-arrow" aria-hidden="true">
          <line x1="7" y1="17" x2="17" y2="7"></line>
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      </a>
    `;
  }).join("");
}

function initClientSites() {
  const track = $("carousel-websites");
  const dotsContainer = $("client-sites-dots");
  if (!track) return;

  track.innerHTML = "";
  if (dotsContainer) dotsContainer.innerHTML = "";

  CLIENT_SITES.forEach((site, index) => {
    const num = String(index + 1).padStart(2, "0");
    const card = document.createElement("a");
    card.href = site.url;
    card.target = "_blank";
    card.rel = "noopener";
    card.className = "client-site-card";
    card.setAttribute("aria-label", `${site.name}, ${site.tag} website (opens in new tab)`);

    card.innerHTML = `
      <div class="site-card-top">
        <span class="site-card-tag">${site.tag}</span>
        <span class="site-card-num">${num}</span>
      </div>
      <div class="site-card-body">
        <h3 class="site-card-name">${site.name}</h3>
      </div>
      <div class="site-card-bottom">
        <span class="site-card-cta">
          View live site
          <svg class="site-card-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17L17 7"/>
            <path d="M7 7h10v10"/>
          </svg>
        </span>
      </div>
    `;

    track.appendChild(card);

    if (dotsContainer) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `reel-dot site-dot${index === 0 ? " active" : ""}`;
      dot.setAttribute("aria-label", `Go to site ${num}`);
      dot.addEventListener("click", () => {
        card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      });
      dotsContainer.appendChild(dot);
    }
  });

  if (dotsContainer) {
    let scrollRaf;
    track.addEventListener("scroll", () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => {
        const cards = [...track.querySelectorAll(".client-site-card")];
        const trackRect = track.getBoundingClientRect();
        const trackCenter = trackRect.left + trackRect.width / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        cards.forEach((card, idx) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const dist = Math.abs(trackCenter - cardCenter);
          if (dist < minDistance) {
            minDistance = dist;
            closestIndex = idx;
          }
        });

        const dots = dotsContainer.querySelectorAll(".site-dot");
        dots.forEach((dot, idx) => {
          dot.classList.toggle("active", idx === closestIndex);
        });
      });
    }, { passive: true });
  }
}

function initClientSocials() {
  const container = $("carousel-social");
  if (!container) return;

  const instaIconSvg = `<svg class="client-social-insta-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;

  container.innerHTML = CLIENT_SOCIALS.map((item) => {
    const mediaHtml = item.avatar && item.avatar.trim() !== ""
      ? `<img src="${item.avatar}" alt="" loading="lazy" class="client-social-avatar" width="40" height="40">`
      : `<div class="client-social-icon-circle" aria-hidden="true">${instaIconSvg}</div>`;

    return `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="client-social-capsule" aria-label="${item.name} on Instagram, @${item.handle} (opens in new tab)">
        ${mediaHtml}
        <span class="client-social-name">${item.name}</span>
        <span class="client-social-pill">Instagram</span>
      </a>
    `;
  }).join("");
}

function initGoogleBadge() {
  const slot = $("google-rating-slot");
  if (!slot) return;

  const ratingStr = String(GOOGLE_RATING || "").trim();
  const reviewsUrl = String(GOOGLE_REVIEWS_URL || "").trim();
  if (!ratingStr || !reviewsUrl || ratingStr.includes("[ENTER") || reviewsUrl.includes("[ENTER")) {
    slot.innerHTML = "";
    return;
  }

  const parsedRating = parseFloat(ratingStr);
  const fillPct = Number.isNaN(parsedRating) ? 100 : Math.max(0, Math.min(100, (parsedRating / 5) * 100));

  const badge = document.createElement("a");
  badge.className = "g-badge";
  badge.href = reviewsUrl;
  badge.target = "_blank";
  badge.rel = "noopener";
  badge.setAttribute("aria-label", `Rated ${ratingStr} out of 5 on Google, based on ${GOOGLE_REVIEW_COUNT} reviews`);
  badge.innerHTML = `
    <span class="g-rating">${ratingStr}</span>
    <span class="g-stars" aria-hidden="true" style="--g-fill: ${fillPct}%;">
      <span class="g-stars-base">★★★★★</span>
      <span class="g-stars-fill">★★★★★</span>
    </span>
    <span class="g-count">${GOOGLE_REVIEW_COUNT} Google reviews</span>
  `;

  slot.innerHTML = "";
  slot.appendChild(badge);
}

// 10. SCROLL REVEAL & INIT ON READY
document.addEventListener("DOMContentLoaded", () => {
  initMetaPixel();
  initGoogleBadge();
  initOurHighlightsReels();
  initClientSites();
  initClientSocials();
  initSocialHighlights();

  // Anchor navigation and form focus are managed by assets/page-scroll.js.
  if ($("hero-trust")) $("hero-trust").textContent = TRUST_LINE_TEXT;
  if ($("hero-trust-strip") && !TRUST_LINE_TEXT) {
    $("hero-trust-strip").style.display = "none";
  }
  if ($("portfolio-link")) $("portfolio-link").href = PORTFOLIO_URL;

  initViewAnimations();
  initCtaAttention();
});

// Progressive enhancement: content is visible until an observer is ready.
function initViewAnimations() {
  if (!("IntersectionObserver" in window)) return;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches) return;
  const selectors = [
    ".hero-content", ".hero-form-col", ".section-header", ".client-proof-header",
    ".editorial-kicker", ".editorial-title", ".story-body", ".editorial-lead",
    ".client-proof-card", ".system-panel", ".call-checklist", ".editorial-cta-wrap",
    ".how-step", ".service-card", ".case-study-card", ".pricing-card",
    ".fit-card", ".risk-card", ".founder-col", ".faq-item", ".results-header",
    ".highlights-block", ".form-section .form-wrapper", ".section-cta-wrap"
  ];
  const elements = [...document.querySelectorAll(selectors.join(","))]
    .filter((element) => !element.parentElement?.closest(selectors.join(",")));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
  const groups = new Map();
  elements.forEach((element) => {
    const index = groups.get(element.parentElement) || 0;
    groups.set(element.parentElement, index + 1);
    element.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 60}ms`);
    element.classList.add("reveal-on-view");
    observer.observe(element);
  });
  // Keyboard or programmatic focus must reveal the containing form immediately.
  document.addEventListener("focusin", (event) => {
    const element = event.target.closest?.(".reveal-on-view");
    if (element) {
      element.classList.add("is-visible", "reveal-immediate");
      observer.unobserve(element);
    }
  });
  preference.addEventListener("change", ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    elements.forEach((element) => element.classList.add("is-visible", "reveal-immediate"));
  });
}

// A short, once-per-button emphasis keeps the primary action easy to spot.
// Newly mounted form buttons use the same behavior as the static page CTAs.
function initCtaAttention() {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;
  const registered = new WeakSet();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      if (!preference.matches) target.classList.add('cta-attention');
      observer.unobserve(target);
    });
  }, { threshold: 0.75 });
  const register = (button) => {
    if (!button || registered.has(button) || preference.matches) return;
    registered.add(button);
    observer.observe(button);
  };
  document.querySelectorAll('#hero-cta-btn, #sticky-audit-btn, .pricing-btn').forEach(register);
  const mounts = [];
  document.querySelectorAll('[data-lead-capture-root]').forEach((root) => {
    register(root.querySelector('.btn-submit'));
    const mount = new MutationObserver(() => register(root.querySelector('.btn-submit')));
    mount.observe(root, { childList: true, subtree: true });
    mounts.push(mount);
  });
  preference.addEventListener('change', ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    mounts.forEach((mount) => mount.disconnect());
    document.querySelectorAll('.cta-attention').forEach((button) => button.classList.remove('cta-attention'));
  });
}
