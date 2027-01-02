/* Explicit, visible referral hint; no analytics, cookies, storage or network calls. */
(function () {
  "use strict";
  var current = new URL(window.location.href);
  var base = new URL("../", document.currentScript.src);
  var campaign = {
    utm_source: "youtube",
    utm_medium: "organic_social",
    utm_campaign: "airwheel_jan2027",
    utm_content: "channel_profile"
  };
  var keys = Object.keys(campaign);
  if (!keys.every(function (key) {
    var values = current.searchParams.getAll(key);
    return values.length === 1 && values[0] === campaign[key];
  })) return;
  var pages = ["", "index.html", "faq.html", "buying-guide.html", "privacy.html", "models/se3sx.html", "models/se3sxd.html",
    "models/se3sl-plus.html", "models/se3sl.html", "models/se3s.html", "models/se3minit.html",
    "models/se3t.html", "models/sq3s.html", "models/sq3.html"];
  var allowed = new Set(pages.map(function (page) { return new URL(page, base).pathname; }));
  var cue = "Source: YouTube channel";
  document.querySelectorAll("a[href]").forEach(function (anchor) {
    var href = anchor.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    var target;
    try { target = new URL(href, current); } catch (_) { return; }
    if (target.origin === "https://wa.me" &&
        target.pathname === "/8618915830230" &&
        target.searchParams.has("text")) {
      var message = target.searchParams.get("text");
      if (message && !message.split("\n").includes(cue)) {
        target.searchParams.set("text", message + "\n\n" + cue);
        anchor.href = target.toString();
      }
    } else if (target.origin === base.origin && allowed.has(target.pathname)) {
      keys.forEach(function (key) { target.searchParams.set(key, campaign[key]); });
      anchor.href = target.toString();
    }
  });
}());
