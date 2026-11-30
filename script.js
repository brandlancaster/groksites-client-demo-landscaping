(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-label", "Open menu");
    }
    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-label", "Close menu");
    }
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeNav();
      else openNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("click", function (e) {
      if (!header) return;
      if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(e.target)) {
        closeNav();
      }
    });
  }

  var form = document.getElementById("estimate-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-msg");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var services = form.querySelectorAll('input[name="services"]:checked');
      if (!services.length) {
        var first = form.querySelector('input[name="services"]');
        if (first) first.setCustomValidity("Please choose at least one service.");
        form.reportValidity();
        if (first) first.setCustomValidity("");
        return;
      }
      var name = (form.querySelector("#name") || {}).value || "";
      name = String(name).replace(/[<>&"]/g, "");
      msg.innerHTML =
        "<strong>Thanks" + (name ? ", " + name : "") +
        " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, this request would go to the Wrenloam office.";
      msg.classList.add("show");
      msg.setAttribute("role", "status");
      msg.tabIndex = -1;
      msg.focus();
    });
    form.querySelectorAll('input[name="services"]').forEach(function (box) {
      box.addEventListener("change", function () {
        form.querySelectorAll('input[name="services"]').forEach(function (el) {
          el.setCustomValidity("");
        });
      });
    });
  }

  var filters = document.querySelector(".filters");
  var gallery = document.getElementById("gallery");
  if (filters && gallery) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var value = btn.getAttribute("data-filter");
      filters.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      gallery.querySelectorAll(".tile").forEach(function (tile) {
        var tags = (tile.getAttribute("data-tags") || "").split(/\s+/);
        var show = value === "all" || tags.indexOf(value) !== -1;
        tile.hidden = !show;
      });
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
})();
