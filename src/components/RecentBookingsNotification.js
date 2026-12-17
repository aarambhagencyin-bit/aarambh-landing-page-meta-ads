/* ==========================================================================
   RECENT BOOKINGS NOTIFICATION — Top-Center Pill Banner
   Loads all 36 records from src/data/appointments.json and displays:
   "{Name} just booked an appointment from {City}"
   ========================================================================== */
(function (global) {
  "use strict";

  var DEFAULT_DATA_URL = "src/data/appointments.json";
  var START_DELAY = 4000;
  var SHOW_FOR = 5000;
  var PAUSE_MIN = 8000;
  var PAUSE_MAX = 14000;
  var EXIT_MS = 320;
  var DISMISS_KEY = "aarambh_recent_dismissed";

  function shuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function randomPause() {
    return PAUSE_MIN + Math.random() * (PAUSE_MAX - PAUSE_MIN);
  }

  function normalizeRecords(raw) {
    return (Array.isArray(raw) ? raw : [])
      .map(function (row) {
        return {
          name: String((row && (row.Name || row.name)) || "").trim(),
          city: String((row && (row.City || row.city)) || "").trim(),
          timeAgo: String((row && (row.Time_Ago || row.time_ago)) || "").trim()
        };
      })
      .filter(function (row) {
        return row.name !== "" && row.city !== "";
      });
  }

  function createBanner() {
    var banner = document.createElement("div");
    banner.className = "rbn-banner";
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");

    var text = document.createElement("p");
    text.className = "rbn-text";

    var nameEl = document.createElement("span");
    nameEl.className = "rbn-highlight";

    var midEl = document.createElement("span");
    midEl.className = "rbn-middle";
    midEl.textContent = " just booked an appointment from ";

    var cityEl = document.createElement("span");
    cityEl.className = "rbn-highlight";

    var timeEl = document.createElement("span");
    timeEl.className = "rbn-time";

    text.appendChild(nameEl);
    text.appendChild(midEl);
    text.appendChild(cityEl);
    text.appendChild(timeEl);

    banner.appendChild(text);
    document.body.appendChild(banner);

    return {
      banner: banner,
      nameEl: nameEl,
      cityEl: cityEl,
      timeEl: timeEl
    };
  }

  function initRecentBookingsNotification(options) {
    var opts = options || {};
    var dataUrl = opts.dataUrl || DEFAULT_DATA_URL;
    var dismissKey = opts.dismissKey || DISMISS_KEY;

    try {
      if (sessionStorage.getItem(dismissKey)) return null;
    } catch (e) {}

    var destroyed = false;
    var stopped = false;
    var hovering = false;
    var phase = "idle"; // "initial" | "showing" | "paused" | "exiting" | "idle"
    var phaseEndsAt = 0;
    var remainingMs = 0;
    var nextTimer = null;
    var hideTimer = null;
    var exitTimer = null;
    var queue = [];
    var lastShownName = "";
    var items = [];
    var ui = null;

    function clearAllTimers() {
      clearTimeout(nextTimer);
      clearTimeout(hideTimer);
      clearTimeout(exitTimer);
      nextTimer = null;
      hideTimer = null;
      exitTimer = null;
    }

    function nextItem() {
      if (!queue.length) {
        queue = shuffle(items);
        if (lastShownName && queue.length > 1 && queue[0].name === lastShownName) {
          var swap = queue.pop();
          queue.unshift(swap);
        }
      }
      var item = queue.shift();
      lastShownName = item.name;
      return item;
    }

    function scheduleNext(ms) {
      if (stopped || destroyed) return;
      clearTimeout(nextTimer);
      phase = phase === "idle" ? "initial" : "paused";
      remainingMs = Math.max(0, ms);
      phaseEndsAt = Date.now() + remainingMs;
      if (!document.hidden) {
        nextTimer = setTimeout(show, remainingMs);
      }
    }

    function armHide(ms) {
      if (stopped || destroyed) return;
      clearTimeout(hideTimer);
      phase = "showing";
      remainingMs = Math.max(0, ms);
      phaseEndsAt = Date.now() + remainingMs;
      if (!document.hidden && !hovering) {
        hideTimer = setTimeout(hide, remainingMs);
      }
    }

    function hide() {
      if (stopped || destroyed || !ui) return;
      clearTimeout(hideTimer);
      hideTimer = null;
      phase = "exiting";
      ui.banner.classList.remove("rbn-visible");
      ui.banner.classList.add("rbn-exiting");

      clearTimeout(exitTimer);
      exitTimer = setTimeout(function () {
        if (!ui || destroyed) return;
        ui.banner.classList.add("rbn-no-transition");
        ui.banner.classList.remove("rbn-exiting");
        void ui.banner.offsetWidth;
        ui.banner.classList.remove("rbn-no-transition");
        if (!stopped) {
          phase = "paused";
          scheduleNext(randomPause());
        }
      }, EXIT_MS);
    }

    function show() {
      if (stopped || destroyed || !ui) return;
      if (document.hidden) {
        phase = "paused";
        remainingMs = randomPause();
        return;
      }
      var item = nextItem();
      ui.nameEl.textContent = item.name;
      ui.cityEl.textContent = item.city;
      ui.timeEl.textContent = item.timeAgo ? " \u00B7 " + item.timeAgo : "";

      ui.banner.classList.add("rbn-no-transition");
      ui.banner.classList.remove("rbn-exiting", "rbn-visible");
      void ui.banner.offsetWidth;
      ui.banner.classList.remove("rbn-no-transition");

      ui.banner.classList.add("rbn-visible");
      armHide(SHOW_FOR);
    }

    function onMouseEnter() {
      hovering = true;
      if (phase === "showing" && ui && ui.banner.classList.contains("rbn-visible")) {
        clearTimeout(hideTimer);
        hideTimer = null;
        remainingMs = Math.max(0, phaseEndsAt - Date.now());
      }
    }

    function onMouseLeave() {
      hovering = false;
      if (stopped || destroyed || document.hidden) return;
      if (phase === "showing" && ui && ui.banner.classList.contains("rbn-visible")) {
        if (remainingMs <= 0) hide();
        else armHide(remainingMs);
      }
    }

    function onVisibilityChange() {
      if (stopped || destroyed) return;
      if (document.hidden) {
        if (phase === "initial" || phase === "paused") {
          clearTimeout(nextTimer);
          nextTimer = null;
          remainingMs = Math.max(0, phaseEndsAt - Date.now());
        } else if (phase === "showing") {
          clearTimeout(hideTimer);
          hideTimer = null;
          if (!hovering) {
            remainingMs = Math.max(0, phaseEndsAt - Date.now());
          }
        }
      } else {
        if (phase === "initial" || phase === "paused") {
          phaseEndsAt = Date.now() + remainingMs;
          nextTimer = setTimeout(show, remainingMs);
        } else if (phase === "showing" && !hovering) {
          if (remainingMs <= 0) hide();
          else armHide(remainingMs);
        }
      }
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      stopped = true;
      clearAllTimers();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      global.removeEventListener("pagehide", destroy);
      if (ui) {
        ui.banner.removeEventListener("mouseenter", onMouseEnter);
        ui.banner.removeEventListener("mouseleave", onMouseLeave);
        if (ui.banner.parentNode) ui.banner.parentNode.removeChild(ui.banner);
        ui = null;
      }
    }

    function start(records) {
      if (destroyed || stopped || !records.length) return;
      items = records;
      ui = createBanner();
      ui.banner.addEventListener("mouseenter", onMouseEnter);
      ui.banner.addEventListener("mouseleave", onMouseLeave);
      document.addEventListener("visibilitychange", onVisibilityChange);
      global.addEventListener("pagehide", destroy);
      scheduleNext(START_DELAY);
    }

    fetch(dataUrl, { headers: { Accept: "application/json" } })
      .then(function (res) {
        return res.ok ? res.json() : [];
      })
      .then(function (data) {
        start(normalizeRecords(data));
      })
      .catch(function () {});

    return { destroy: destroy };
  }

  global.RecentBookingsNotification = {
    init: initRecentBookingsNotification
  };

  function autoStart() {
    initRecentBookingsNotification();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoStart, { once: true });
  } else {
    autoStart();
  }
})(window);
