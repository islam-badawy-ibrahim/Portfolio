/* Islam Badawy Ibrahim — portfolio interactions.
   Kept small on purpose: menu, active section, copy-email. Content works without JS. */

(function () {
  "use strict";

  var doc = document;

  /* Mobile menu */
  var toggle = doc.getElementById("navToggle");
  var mobileNav = doc.getElementById("mobileNav");

  function closeMenu() {
    if (!mobileNav || !toggle) return;
    mobileNav.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu();
      } else {
        mobileNav.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
      }
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* Active section in the header nav */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (link) { return doc.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-72px 0px -60% 0px", threshold: 0 }
    );
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* Copy email */
  var copyBtn = doc.getElementById("copyEmail");
  var toast = doc.getElementById("toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1800);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showToast("Email copied"); },
          function () { showToast(email); }
        );
      } else {
        showToast(email);
      }
    });
  }

  /* Footer year */
  var year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
