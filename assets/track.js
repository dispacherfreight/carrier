/* Analytics for every page.
 * - Cloudflare Web Analytics (visits, pages, countries, devices): always on, cookie-free.
 * - Google Analytics 4 (custom events: form sent, calculator used, language, calls): turns on
 *   as soon as GA4_ID below has your measurement ID (looks like "G-XXXXXXXXXX").
 * Use window.dfTrack("event_name", {key: "value"}) from any page.
 */
(function () {
  var CF_TOKEN = "0b93dd91324048e1abf7462009bd0f38";
  var GA4_ID = ""; // <- paste your GA4 measurement ID here to get event tracking

  var cf = document.createElement("script");
  cf.defer = true;
  cf.src = "https://static.cloudflareinsights.com/beacon.min.js";
  cf.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
  document.head.appendChild(cf);

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (GA4_ID) {
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
    document.head.appendChild(ga);
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }

  var sent = {};
  window.dfTrack = function (name, params, once) {
    if (once) { if (sent[name]) return; sent[name] = 1; }
    try { window.gtag("event", name, params || {}); } catch (e) {}
  };

  // Clicks on phone, WhatsApp, SMS and email links are tracked on every page automatically.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    var where = a.getAttribute("data-where") || "";
    if (h.indexOf("tel:") === 0) window.dfTrack("click_call", { where: where });
    else if (h.indexOf("wa.me") > -1) window.dfTrack("click_whatsapp", { where: where });
    else if (h.indexOf("sms:") === 0) window.dfTrack("click_sms", { where: where });
    else if (h.indexOf("mailto:") === 0) window.dfTrack("click_email", { where: where });
  });
})();
