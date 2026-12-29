/* Visit record for the Scuba application pages.
   Sends two anonymous events to CJ's own PostHog project: scuba_page_opened and
   scuba_access_granted (password accepted). Each holds the time and which page.
   No cookies, IP address, location or visitor profile, and nothing links two events.

   Leave your own visits out:  /scuba/?portfolio_tracking=off  (remembered in that browser)
   Count that browser again:   /scuba/?portfolio_tracking=on
   Send events marked as test: /scuba/?portfolio_tracking=test (this page only)
   The off switch is the one gtm/access-alert.js uses. */
(function () {
  "use strict";
  var host = window.location.hostname;
  var allowedHost = host === "cjwheelock.com" || host === "www.cjwheelock.com";
  var EXCLUDED = "cjwheelock_portfolio_tracking_excluded";
  var mode = null;
  try { mode = new URLSearchParams(window.location.search).get("portfolio_tracking"); } catch (_) {}
  var test = mode === "test";
  try {
    if (mode === "off") window.localStorage.setItem(EXCLUDED, "1");
    if (mode === "on") window.localStorage.removeItem(EXCLUDED);
  } catch (_) {}

  function excluded() {
    if (mode === "off") return true;
    if (test) return false;
    if (window.CJ_PORTFOLIO_TRACKING_DISABLED === true || navigator.webdriver === true) return true;
    try { return window.localStorage.getItem(EXCLUDED) === "1"; } catch (_) { return false; }
  }

  var section = window.location.pathname.split("/").filter(Boolean)[1];
  var page = section === "dashboard" || section === "battlecard" ? section : "application";
  var ingestion = null;

  function getIngestion() {
    // The existing public, ingestion-only project key.
    if (!ingestion) {
      ingestion = window.fetch("/gtm/access-alert-ingestion.json", { credentials: "omit" })
        .then(function (r) { return r.ok ? r.json() : null; });
    }
    return ingestion;
  }

  function send(event, extra) {
    if (!allowedHost || !window.fetch || excluded()) return;
    var at = new Date().toISOString();
    getIngestion().then(function (c) {
      if (!c || c.api_host !== "https://us.i.posthog.com" || !/^phc_[A-Za-z0-9]+$/.test(c.project_token)) return;
      var id = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() :
        Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      var properties = {
        page: page,
        page_path: "/scuba/" + (page === "application" ? "" : page + "/"),
        is_test: test,
        $process_person_profile: false,
        $geoip_disable: true,
        $ip: "0.0.0.0"
      };
      for (var k in extra) properties[k] = extra[k];
      return window.fetch(c.api_host + "/i/v0/e/", {
        method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: c.project_token, distinct_id: id, timestamp: at, event: event, properties: properties })
      });
    }).catch(function () { /* Tracking must never affect the page. */ });
  }

  // Called by scuba.js when the right password is entered.
  window.recordScubaUnlock = function () { send("scuba_access_granted"); };

  // Wait until the page is on screen, so a preloaded or background tab isn't an open.
  function opened() {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", opened);
    var unlocked = false;
    try { unlocked = window.sessionStorage.getItem("cj-scuba-open") === "1"; } catch (_) {}
    send("scuba_page_opened", { already_unlocked: unlocked });
  }
  document.addEventListener("visibilitychange", opened);
  opened();
})();
