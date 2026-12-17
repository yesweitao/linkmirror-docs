/* LinkMirror docs download counter.
 * Uses the public Abacus counter service (CORS enabled, no key needed).
 * Counts clicks on download links, not unique visitors. */
(function () {
  var BASE = "https://abacus.jasoncameron.dev";
  var NAMESPACE = "ttlog-eu-org";

  function fmt(n) {
    return typeof n === "number" && isFinite(n) ? String(n) : "–";
  }

  function refreshBadge(key) {
    var nodes = document.querySelectorAll('[data-lm-stat="' + key + '"]');
    if (!nodes.length) return;
    fetch(BASE + "/get/" + NAMESPACE + "/" + encodeURIComponent(key), {
      mode: "cors",
      cache: "no-store",
    })
      .then(function (r) {
        if (r.status === 404) return { value: 0 };
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (!data || typeof data.value !== "number") return;
        nodes.forEach(function (el) {
          el.textContent = fmt(data.value);
        });
      })
      .catch(function () {});
  }

  function hit(key) {
    fetch(BASE + "/hit/" + NAMESPACE + "/" + encodeURIComponent(key), {
      mode: "cors",
      cache: "no-store",
      keepalive: true,
    })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        if (data && typeof data.value === "number") {
          document
            .querySelectorAll('[data-lm-stat="' + key + '"]')
            .forEach(function (el) {
              el.textContent = fmt(data.value);
            });
        } else {
          refreshBadge(key);
        }
      })
      .catch(function () {});
  }

  function init() {
    var keys = {};
    document.querySelectorAll("[data-lm-stat]").forEach(function (el) {
      var key = el.getAttribute("data-lm-stat");
      if (key) keys[key] = true;
    });
    document.querySelectorAll("a[data-lm-download]").forEach(function (a) {
      var key = a.getAttribute("data-lm-download");
      if (key) keys[key] = true;
      a.addEventListener("click", function () {
        if (key) hit(key);
      });
    });
    Object.keys(keys).forEach(refreshBadge);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
