/* ==========================================================================
   Arifget — Landing Page interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };

  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var header = $(".site-header");
  var menuToggle = $(".menu-toggle");
  var nav = $("#primary-nav");

  /* ------------------------------------------------------------------
     1. Sticky header state
     ------------------------------------------------------------------ */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------
     2. Mobile navigation
     ------------------------------------------------------------------ */
  function setMenu(open) {
    if (!nav || !menuToggle || !header) return;

    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  if (nav && menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    // Close after choosing a destination
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    // Close when clicking outside the menu
    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    // Close on Escape and return focus to the toggle
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      setMenu(false);
      menuToggle.focus();
    });

    // Reset when crossing into desktop layout
    var desktopQuery = window.matchMedia("(min-width: 921px)");
    var handleDesktopChange = function (event) {
      if (event.matches) setMenu(false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------
     3. Active navigation link while scrolling
     ------------------------------------------------------------------ */
  var navLinks = $$(".nav-link");
  var navSections = [];

  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) !== "#") return;
    var section = document.getElementById(href.slice(1));
    if (section) navSections.push(section);
  });

  if ("IntersectionObserver" in window && navSections.length) {
    var sectionVisibility = new Map();

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          sectionVisibility.set(entry.target.id, entry.isIntersecting);
        });

        var activeSection = navSections.find(function (section) {
          return sectionVisibility.get(section.id) === true;
        });

        navLinks.forEach(function (link) {
          var isActive = Boolean(activeSection) && link.getAttribute("href") === "#" + activeSection.id;
          link.classList.toggle("is-active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );

    navSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     4. Scroll-reveal animations
     ------------------------------------------------------------------ */
  var revealElements = $$("[data-reveal]");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     5. Role selection (hero CTAs, header, footer -> join form)
     ------------------------------------------------------------------ */
  var roleRadios = $$('input[name="role"]');
  var emailInput = $("#email");

  function currentRole() {
    var checked = roleRadios.find(function (radio) {
      return radio.checked;
    });
    return checked ? checked.value : "client";
  }

  function updateRoleUI(role) {
    if (emailInput) {
      emailInput.placeholder = role === "talent" ? "you@email.com" : "you@company.com";
    }
  }

  function setRole(role) {
    var radio = roleRadios.find(function (item) {
      return item.value === role;
    });
    if (!radio) return;

    radio.checked = true;
    updateRoleUI(role);
  }

  roleRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.checked) updateRoleUI(radio.value);
    });
  });

  $$("a[data-role]").forEach(function (link) {
    link.addEventListener("click", function () {
      setRole(link.getAttribute("data-role"));
    });
  });

  updateRoleUI(currentRole());

  /* ------------------------------------------------------------------
     6. "How it works" tabs (accessible tablist)
     ------------------------------------------------------------------ */
  var tabs = $$(".role-tab");
  var panels = $$(".steps[data-panel]");

  function activateTab(mode, shouldFocus) {
    tabs.forEach(function (tab) {
      var isActive = tab.getAttribute("data-mode") === mode;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && shouldFocus) tab.focus();
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== mode;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateTab(tab.getAttribute("data-mode"), false);
    });

    tab.addEventListener("keydown", function (event) {
      var key = event.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].indexOf(key) === -1) return;

      event.preventDefault();

      var index = tabs.indexOf(tab);
      if (key === "ArrowRight" || key === "ArrowDown") {
        index = (index + 1) % tabs.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        index = (index - 1 + tabs.length) % tabs.length;
      } else if (key === "Home") {
        index = 0;
      } else {
        index = tabs.length - 1;
      }

      activateTab(tabs[index].getAttribute("data-mode"), true);
    });
  });

  /* ------------------------------------------------------------------
     7. Early-access form (front-end demo)
     ------------------------------------------------------------------ */
  var form = $("#waitlist-form");
  var emailField = emailInput ? emailInput.closest(".field") : null;
  var emailError = $("#email-error");
  var successPanel = $("#join-success");
  var successMessage = $("#success-message");
  var resetButton = $("#reset-form");
  var lastRole = "client";

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showEmailError(message) {
    if (!emailField || !emailError || !emailInput) return;
    emailField.classList.add("has-error");
    emailError.textContent = message;
    emailError.hidden = false;
    emailInput.setAttribute("aria-invalid", "true");
  }

  function clearEmailError() {
    if (!emailField || !emailError || !emailInput) return;
    emailField.classList.remove("has-error");
    emailError.hidden = true;
    emailError.textContent = "";
    emailInput.removeAttribute("aria-invalid");
  }

  if (form && emailInput && successPanel) {
    emailInput.addEventListener("input", function () {
      if (emailInput.getAttribute("aria-invalid") === "true") clearEmailError();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var value = emailInput.value.trim();

      if (value === "") {
        showEmailError("Please enter your email address.");
        emailInput.focus();
        return;
      }

      if (!EMAIL_PATTERN.test(value)) {
        showEmailError("That email doesn't look quite right. Please check it and try again.");
        emailInput.focus();
        return;
      }

      clearEmailError();

      lastRole = currentRole();
      var roleLabel = lastRole === "talent" ? "freelancer" : "client";

      if (successMessage) {
        successMessage.textContent = "We'll let you know as soon as your " + roleLabel + " workspace is ready.";
      }

      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
    });

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        successPanel.hidden = true;
        form.hidden = false;
        form.reset();

        // form.reset() restores the HTML default (client); keep the role they last picked.
        setRole(lastRole);
        clearEmailError();
        emailInput.focus({ preventScroll: true });
      });
    }
  }

  /* ------------------------------------------------------------------
     8. Footer year
     ------------------------------------------------------------------ */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
