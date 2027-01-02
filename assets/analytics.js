/* Airwheel /airwheel/ consent-gated website measurement.
 * No remote analytics script or requests before a saved explicit "Allow analytics" choice.
 * All measurement inputs are fixed values or strictly matched campaign/referral allowlists.
 */
(function () {
  "use strict";
  var ID = "G-DB95EM6W6F";
  var DISABLE = "ga-disable-" + ID;
  var CHOICE = "airwheel.analytics.consent.v1";
  var DEBUG = "airwheel.analytics.debug.v1";
  var COOKIE_PREFIX = "aw_airwheel";
  var base = new URL("../", document.currentScript.src);
  // Never activate this property on a different origin/project.
  var canonicalBase = "https://kuaileweilv183-cyber.github.io/airwheel/";
  if (base.href !== canonicalBase || window.location.origin !== base.origin) return;
  var pages = {
    "": ["Airwheel Smart Rideable Luggage", "general"],
    "index.html": ["Airwheel Smart Rideable Luggage", "general"],
    "faq.html": ["Airwheel Rideable Luggage FAQ", "general"],
    "buying-guide.html": ["Airwheel Suitcase Buying Guide", "general"],
    "privacy.html": ["Airwheel Analytics Privacy Notice", "general"],
    "models/se3sx.html": ["Airwheel SE3SX Smart Rideable Suitcase", "se3sx"],
    "models/se3sxd.html": ["Airwheel SE3SXD Smart Rideable Suitcase", "se3sxd"],
    "models/se3sl-plus.html": ["Airwheel SE3SL+ Smart Rideable Suitcase", "se3sl-plus"],
    "models/se3sl.html": ["Airwheel SE3SL Smart Rideable Suitcase", "se3sl"],
    "models/se3s.html": ["Airwheel SE3S Smart Rideable Suitcase", "se3s"],
    "models/se3minit.html": ["Airwheel SE3miniT Smart Rideable Suitcase", "se3minit"],
    "models/se3t.html": ["Airwheel SE3T Smart Rideable Suitcase", "se3t"],
    "models/sq3s.html": ["Airwheel SQ3S Children’s Ride-On Suitcase", "sq3s"],
    "models/sq3.html": ["Airwheel SQ3 Children’s Ride-On Suitcase", "sq3"]
  };
  var current = new URL(window.location.href);
  if (!current.pathname.startsWith(base.pathname)) return;
  var path = current.pathname.slice(base.pathname.length);
  if (!Object.prototype.hasOwnProperty.call(pages, path)) return;
  var model = pages[path][1];
  var modelSet = new Set(Object.keys(pages).map(function (name) { return pages[name][1]; }));
  var canonicalPath = path === "index.html" ? "" : path;
  var campaign = {
    utm_source: "youtube",
    utm_medium: "organic_social",
    utm_campaign: "airwheel_jan2027",
    utm_content: "channel_profile"
  };
  var campaignKeys = Object.keys(campaign);
  var knownCampaign = campaignKeys.every(function (key) {
    var values = current.searchParams.getAll(key);
    return values.length === 1 && values[0] === campaign[key];
  });
  var source = knownCampaign ? "youtube" : "unknown";
  var safeLocation = new URL(canonicalPath, base);
  if (knownCampaign) campaignKeys.forEach(function (key) { safeLocation.searchParams.set(key, campaign[key]); });
  var referralHosts = new Set([
    "https://www.youtube.com", "https://youtube.com", "https://m.youtube.com", "https://youtu.be",
    "https://www.google.com", "https://www.bing.com", "https://www.linkedin.com",
    "https://www.instagram.com", "https://www.tiktok.com", "https://www.facebook.com"
  ]);
  function safeReferrer() {
    if (!document.referrer) return "";
    try {
      var u = new URL(document.referrer);
      if (u.username || u.password) return "";
      if (u.origin === base.origin) return base.origin + "/";
      return referralHosts.has(u.origin) ? u.origin + "/" : "";
    } catch (_) { return ""; }
  }
  var referrer = safeReferrer();
  var geoTitle = pages[path][0];
  var safeFields = {
    page_location: safeLocation.href,
    page_title: geoTitle,
    page_referrer: referrer
  };
  var denied = {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied"
  };
  var allowed = {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "granted"
  };
  window[DISABLE] = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", denied);
  var active = false;
  var tagStarted = false;
  var needsFreshPage = false;
  var tag = null;
  var debugMode = false;
  var heading = document.createElement("h2");
  heading.id = "aw-consent-title";
  heading.textContent = "Optional website analytics";
  var panel = document.createElement("section");
  panel.className = "aw-consent-panel";
  panel.id = "aw-consent-panel";
  panel.hidden = true;
  panel.setAttribute("aria-labelledby", heading.id);
  panel.setAttribute("role", "region");
  panel.appendChild(heading);
  var text = document.createElement("p");
  text.textContent = "With your permission, Google Analytics measures visits and clicks so we can improve the Airwheel product guide. It uses analytics cookies and device information. Declining does not limit browsing or inquiries.";
  panel.appendChild(text);
  var note = document.createElement("p");
  note.className = "aw-consent-note";
  note.textContent = "You can change your choice anytime using Analytics settings. ";
  var privacyLink = document.createElement("a");
  privacyLink.href = new URL("privacy.html", base).href;
  if (knownCampaign) {
    var p = new URL(privacyLink.href);
    campaignKeys.forEach(function (key) { p.searchParams.set(key, campaign[key]); });
    privacyLink.href = p.href;
  }
  privacyLink.textContent = "Read the privacy notice";
  note.appendChild(privacyLink);
  panel.appendChild(note);
  var status = document.createElement("p");
  status.className = "aw-consent-status";
  status.setAttribute("role", "status");
  panel.appendChild(status);
  var buttons = document.createElement("div");
  buttons.className = "aw-consent-buttons";
  var accept = document.createElement("button");
  accept.type = "button";
  accept.id = "aw-consent-accept";
  accept.textContent = "Allow analytics";
  var decline = document.createElement("button");
  decline.type = "button";
  decline.id = "aw-consent-decline";
  decline.textContent = "Decline analytics";
  buttons.append(accept, decline);
  panel.appendChild(buttons);
  document.body.appendChild(panel);
  function readChoice() {
    try {
      var value = localStorage.getItem(CHOICE);
      return value === "allow" || value === "deny" ? value : null;
    } catch (_) { return null; }
  }
  function saveChoice(value) {
    try {
      localStorage.setItem(CHOICE, value);
      return localStorage.getItem(CHOICE) === value;
    } catch (_) { return false; }
  }
  function refreshSettings() {
    var choice = readChoice();
    status.textContent = active ? "Current setting: analytics allowed." :
      (choice === "deny" ? "Current setting: analytics declined." : "Current setting: analytics off.");
    decline.textContent = active ? "Withdraw analytics consent" : "Decline analytics";
    decline.disabled = false;
    accept.disabled = false;
    document.querySelectorAll("[data-aw-settings]").forEach(function (control) {
      control.hidden = false;
      control.setAttribute("aria-expanded", String(!panel.hidden));
    });
  }
  function showSettings(focus) {
    panel.hidden = false;
    refreshSettings();
    if (focus) accept.focus();
  }
  function closeSettings() {
    panel.hidden = true;
    refreshSettings();
  }
  function prepareLocation() {
    // Remove unknown query and fragments before loading any external analytics script.
    // Preserve only static section fragments and the exact recognized campaign.
    var visible = new URL(safeLocation.href);
    var sections = new Set(["#top", "#buy", "#retailer", "#distributor", "#story", "#features",
      "#lineup", "#compare", "#awards", "#faq", "#contact", "#models", "#flying", "#care", "#buying"]);
    var liveHash = window.location.hash;
    if (sections.has(liveHash) && document.getElementById(liveHash.slice(1))) visible.hash = liveHash;
    // Do not replace index.html with / if the address is already a known static URL.
    if (path === "index.html") visible.pathname = base.pathname + "index.html";
    try {
      if (window.location.href !== visible.href) history.replaceState(history.state, "", visible.href);
      return window.location.href === visible.href;
    } catch (_) { return false; }
  }
  function readDebug() {
    try {
      var flags = current.searchParams.getAll("aw_ga_debug");
      if (flags.length === 1 && flags[0] === "1") sessionStorage.setItem(DEBUG, "1");
      else if (flags.length === 1 && flags[0] === "0") sessionStorage.removeItem(DEBUG);
      return sessionStorage.getItem(DEBUG) === "1";
    } catch (_) { return false; }
  }
  function eventData(extra) {
    var data = Object.assign({}, safeFields, {
      source_channel: source,
      model: model,
      send_to: ID
    }, extra || {});
    if (debugMode) data.debug_mode = true;
    return data;
  }
  function sendEvent(name, extra) {
    if (!active || window[DISABLE] || readChoice() !== "allow") return;
    gtag("event", name, eventData(extra));
  }
  function activate() {
    if (active || readChoice() !== "allow") return;
    if (needsFreshPage) { window.location.reload(); return; }
    if (!prepareLocation()) {
      window[DISABLE] = true;
      showSettings(false);
      status.textContent = "Analytics could not start safely. You can continue using the site.";
      return;
    }
    debugMode = readDebug();
    window[DISABLE] = false;
    gtag("consent", "update", allowed);
    // Set safe global values before the config command, to cover Google-generated lifecycle events as well.
    gtag("set", Object.assign({}, safeFields, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      ads_data_redaction: true,
      url_passthrough: false,
      cookie_prefix: COOKIE_PREFIX,
      cookie_domain: "none",
      cookie_path: "/airwheel/",
      cookie_flags: "SameSite=Lax;Secure",
      cookie_expires: 15552000,
      cookie_update: false,
      linker: { domains: [], accept_incoming: false, decorate_forms: false }
    }));
    var config = Object.assign({}, safeFields, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_prefix: COOKIE_PREFIX,
      cookie_domain: "none",
      cookie_path: "/airwheel/",
      cookie_flags: "SameSite=Lax;Secure",
      cookie_expires: 15552000,
      cookie_update: false,
      ignore_referrer: referrer === ""
    });
    if (knownCampaign) Object.assign(config, {
      campaign_source: campaign.utm_source, campaign_medium: campaign.utm_medium,
      campaign_name: campaign.utm_campaign, campaign_content: campaign.utm_content
    });
    if (debugMode) config.debug_mode = true;
    gtag("js", new Date());
    gtag("config", ID, config);
    active = true;
    sendEvent("page_view");
    tag = document.createElement("script");
    tag.async = true;
    tag.id = "aw-ga-tag";
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    tagStarted = true;
    document.head.appendChild(tag);
    closeSettings();
  }
  function clearAnalyticsCookies() {
    // Only project-prefixed GA cookies, not other sites' or project cookies.
    var names = new Set([COOKIE_PREFIX + "_ga", COOKIE_PREFIX + "_ga_DB95EM6W6F", "_" + COOKIE_PREFIX + "_ga", "_" + COOKIE_PREFIX + "_ga_DB95EM6W6F"]);
    try {
      document.cookie.split(";").forEach(function (part) {
        var name = part.split("=")[0].trim();
        if (/^_?aw_airwheel(?:_ga(?:_[A-Za-z0-9_-]+)?|_[A-Za-z0-9_-]*_ga(?:_[A-Za-z0-9_-]+)?)$/.test(name)) names.add(name);
      });
    } catch (_) {}
    names.forEach(function (name) {
      ["/airwheel/", "/airwheel", "/"].forEach(function (cookiePath) {
        ["", "; Domain=" + base.hostname].forEach(function (domain) {
          try {
            document.cookie = name + "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=" + cookiePath + domain + "; SameSite=Lax; Secure";
          } catch (_) {}
        });
      });
    });
  }
  function stop(reload) {
    // Disable the loaded library before altering state or navigating. Do not send a denied/cookieless ping.
    var wasActive = active;
    if (tagStarted) needsFreshPage = true;
    window[DISABLE] = true;
    active = false;
    if (tag) tag.remove();
    tag = null;
    try { sessionStorage.removeItem(DEBUG); } catch (_) {}
    clearAnalyticsCookies();
    if (reload && wasActive) window.location.reload();
  }
  accept.addEventListener("click", function () {
    if (!saveChoice("allow")) {
      status.textContent = "Your browser cannot save the analytics choice, so analytics stays off.";
      return;
    }
    activate();
    if (active) closeSettings();
  });
  decline.addEventListener("click", function () {
    var hadAnalytics = active;
    // Stop network activity first, then persist the rejection before reloading.
    window[DISABLE] = true;
    var stored = saveChoice("deny");
    stop(false);
    if (stored && hadAnalytics) { window.location.reload(); return; }
    if (stored) closeSettings();
    else {
      showSettings(false);
      status.textContent = "Analytics is off on this page. Your browser could not save your choice; clear this site's browser storage before returning.";
    }
  });
  document.querySelectorAll("[data-aw-settings]").forEach(function (control) {
    control.hidden = false;
    control.addEventListener("click", function () { showSettings(true); });
  });
  window.addEventListener("storage", function (e) {
    if (e.key !== CHOICE && e.key !== null) return;
    if (readChoice() !== "allow") {
      if (active) stop(true);
      else refreshSettings();
    }
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted && active && readChoice() !== "allow") stop(true);
  });
  document.addEventListener("click", function (e) {
    if (!e.isTrusted || !active || window[DISABLE] || readChoice() !== "allow") return;
    var node = e.target;
    if (!node || !node.closest) return;
    var anchor = node.closest("a[href]");
    if (!anchor) return;
    var destination;
    try { destination = new URL(anchor.href, window.location.href); } catch (_) { return; }
    var targetModel = modelSet.has(anchor.dataset.model) ? anchor.dataset.model : model;
    var audience = anchor.dataset.audience === "consumer" || anchor.dataset.audience === "distributor" ?
      anchor.dataset.audience : "unknown";
    var eventName = null;
    // Classify one native click as exactly one event, without sending the actual URL or prefill.
    if (destination.origin === "https://wa.me" &&
        (destination.pathname === "/8618915830230" || destination.pathname === "/message/FKXOZ6LLWHTAP1")) {
      eventName = "whatsapp_click";
    } else if (destination.origin === base.origin &&
        destination.pathname === base.pathname + "assets/catalogue.pdf" &&
        anchor.dataset.event === "catalog_download") {
      eventName = "catalog_download";
    } else if (destination.origin === base.origin &&
        (destination.pathname === base.pathname || destination.pathname === base.pathname + "index.html")) {
      if (destination.hash === "#retailer") { eventName = "retailer_click"; audience = "consumer"; }
      if (destination.hash === "#distributor") { eventName = "distributor_click"; audience = "distributor"; }
    }
    if (eventName) sendEvent(eventName, { audience: audience, model: targetModel });
  }, true);
  var initial = readChoice();
  if (initial === "allow") activate();
  else {
    if (initial === "deny") { clearAnalyticsCookies(); closeSettings(); }
    else showSettings(false);
  }
}());
