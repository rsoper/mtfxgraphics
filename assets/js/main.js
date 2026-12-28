/* MTFX Graphics — progressive enhancement only. Everything works without JS
   except the convenience features below. */
(function () {
  "use strict";

  /* 1. Mobile navigation -------------------------------------------------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  if (navToggle && mobileNav) {
    var openIcon = navToggle.querySelector(".nav-toggle__icon--open");
    var closeIcon = navToggle.querySelector(".nav-toggle__icon--close");
    var toggleLabel = navToggle.querySelector("[data-nav-toggle-label]");
    var desktopNav = window.matchMedia("(min-width: 768px)");

    var setNavOpen = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
      if (openIcon) openIcon.hidden = open;
      if (closeIcon) closeIcon.hidden = !open;
      if (toggleLabel) toggleLabel.textContent = open ? "Close menu" : "Open menu";
    };

    navToggle.addEventListener("click", function () {
      setNavOpen(mobileNav.hidden);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileNav.hidden) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    var onBreakpointChange = function (event) {
      if (event.matches) setNavOpen(false);
    };

    if (typeof desktopNav.addEventListener === "function") {
      desktopNav.addEventListener("change", onBreakpointChange);
    } else if (typeof desktopNav.addListener === "function") {
      desktopNav.addListener(onBreakpointChange);
    }
  }

  /* 2. Previous jobs filter ---------------------------------------------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var workCards = Array.prototype.slice.call(document.querySelectorAll(".work-card"));
  var emptyState = document.querySelector("[data-work-empty]");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      filterButtons.forEach(function (other) {
        var isActive = other === button;
        other.setAttribute("aria-pressed", String(isActive));
        other.classList.toggle("is-active", isActive);
      });

      var visibleCount = 0;
      workCards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (emptyState) emptyState.hidden = visibleCount > 0;
    });
  });

  /* 3. Pre-fill the contact message when someone asks about a job -------- */
  var messageField = document.getElementById("contact-message");

  if (messageField) {
    workCards.forEach(function (card) {
      card.addEventListener("click", function () {
        var title = card.getAttribute("data-work-title");
        if (title && !messageField.value.trim()) {
          messageField.value = "I'm interested in a job like: " + title + ".";
        }
      });
    });
  }

  /* 4. Contact form ------------------------------------------------------- */
  var form = document.querySelector("[data-contact-form]");

  if (form) {
    var statusBox = form.querySelector("[data-form-status]");
    var submitButton = form.querySelector('button[type="submit"]');
    var endpoint = (form.getAttribute("data-endpoint") || "").trim();

    var showStatus = function (message, state) {
      if (!statusBox) return;
      statusBox.textContent = message;
      statusBox.setAttribute("data-state", state);
      statusBox.hidden = false;
    };

    form.addEventListener("submit", function (event) {
      // No form backend configured yet: don't claim the message was sent.
      if (!endpoint) {
        event.preventDefault();
        showStatus(
          "Online messaging isn't connected yet. Please reach out through our social pages for now.",
          "error"
        );
        return;
      }

      event.preventDefault();

      if (statusBox) statusBox.hidden = true;
      if (submitButton) submitButton.disabled = true;

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
          }
          form.reset();
          showStatus(
            "Thanks for reaching out! We've got your note and will follow up personally to talk through your project.",
            "success"
          );
        })
        .catch(function () {
          showStatus(
            "Something went wrong sending your message. Please try again in a moment.",
            "error"
          );
        })
        .then(function () {
          if (submitButton) submitButton.disabled = false;
        });
    });
  }
})();
