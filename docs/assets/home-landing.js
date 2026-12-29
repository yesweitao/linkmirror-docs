/* LinkMirror Documentation Landing Page: Interactive 5-Tab Phone Showcase */
(function () {
  function initShowcase(root) {
    if (!root || root.dataset.lmInit === "1") return;
    root.dataset.lmInit = "1";

    var tabs = Array.prototype.slice.call(root.querySelectorAll(".lm-tab"));
    var triggers = tabs.map(function (t) {
      return t.querySelector(".lm-tab-trigger") || t;
    });
    var slides = Array.prototype.slice.call(root.querySelectorAll(".lm-phone-slide"));
    var dots = Array.prototype.slice.call(root.querySelectorAll(".lm-preview-dot"));
    var captionEl = root.querySelector(".lm-preview-caption");
    var prevBtn = root.querySelector("[data-lm-prev]");
    var nextBtn = root.querySelector("[data-lm-next]");

    if (!tabs.length || !slides.length) return;

    var total = Math.min(tabs.length, slides.length);
    var current = 0;

    for (var i = 0; i < total; i++) {
      if (tabs[i].classList.contains("is-active")) {
        current = i;
        break;
      }
    }

    function activate(idx, focusTab) {
      var next = ((idx % total) + total) % total;
      current = next;

      tabs.forEach(function (tab, i) {
        var active = i === next;
        tab.classList.toggle("is-active", active);
        var trig = triggers[i];
        trig.setAttribute("aria-selected", active ? "true" : "false");
        trig.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focusTab) trig.focus();
      });

      slides.forEach(function (slide, i) {
        var active = i === next;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      dots.forEach(function (dot, i) {
        var active = i === next;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (captionEl) {
        captionEl.textContent = slides[next].getAttribute("data-caption") || "";
      }
    }

    triggers.forEach(function (trig, i) {
      trig.addEventListener("click", function () {
        activate(i, false);
      });
      trig.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          activate(i + 1, true);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          activate(i - 1, true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === "End") {
          e.preventDefault();
          activate(total - 1, true);
        }
      });
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        activate(i, false);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        activate(current - 1, false);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activate(current + 1, false);
      });
    }

    activate(current, false);
  }

  function boot() {
    var showcases = document.querySelectorAll("[data-lm-showcase]");
    for (var i = 0; i < showcases.length; i++) {
      initShowcase(showcases[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* Support MkDocs Material instant navigation if enabled later */
  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(boot);
  }
})();
