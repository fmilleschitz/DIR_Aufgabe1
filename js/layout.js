/* ==========================================================================
   Layout-Renderer: erzeugt Header (inkl. Navigation) und Footer aus
   js/site-config.js. So müssen Navigationsänderungen nur an EINER Stelle
   gepflegt werden (WCAG 3.2.3 Consistent Navigation, 3.2.4 Consistent Identification).
   ========================================================================== */

(function () {
  "use strict";

  var site = window.SITE;
  if (!site) return;

  var currentPage = document.body.getAttribute("data-page") || "";

  /* HTML-Sonderzeichen maskieren, falls Konfigurationstexte solche enthalten */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Ein Link gilt als "aktuelle Seite", wenn die id passt und er keinen Anker hat */
  function isCurrent(link) {
    return link.id === currentPage && link.href.indexOf("#") === -1;
  }

  var logoSvg =
    '<svg class="brand__logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      '<rect width="32" height="32" rx="8" fill="#4338ca"/>' +
      '<path d="M22 0h2a8 8 0 0 1 8 8v2z" fill="#0f766e"/>' +
      '<path d="M8.5 10h13M15 10v13.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M15 16.5c0 3.2 4.8 2.4 6.5 5.2" stroke="#a5b4fc" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<circle cx="22.5" cy="23" r="2.7" fill="#5eead4"/>' +
    '</svg>';

  var menuIcon =
    '<svg class="nav-toggle__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '</svg>';

  /* ------------------------------------------------------------------------
     Header
     ------------------------------------------------------------------------ */
  function renderHeader(el) {
    var items = site.mainNav.map(function (link) {
      var current = isCurrent(link) ? ' aria-current="page"' : "";
      return '<li><a class="main-nav__link" href="' + esc(link.href) + '"' + current + ">" +
        esc(link.label) + "</a></li>";
    }).join("");

    el.innerHTML =
      '<div class="container site-header__inner">' +
        '<a class="brand" href="index.html">' + logoSvg +
          "<span>" + esc(site.name) + '<span class="visually-hidden"> – zur Startseite</span></span>' +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">' +
          menuIcon + "<span>Menü</span>" +
        "</button>" +
        '<nav class="main-nav" id="main-nav" aria-label="Hauptnavigation">' +
          '<ul class="main-nav__list">' + items + "</ul>" +
        "</nav>" +
      "</div>";

    initMobileNav(el);
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation (Disclosure-Pattern)
     - aria-expanded zeigt Zustand an
     - Escape schließt und setzt Fokus zurück auf den Button
     - auf großen Bildschirmen ist die Navigation immer sichtbar
     ------------------------------------------------------------------------ */
  function initMobileNav(headerEl) {
    var toggle = headerEl.querySelector(".nav-toggle");
    var nav = headerEl.querySelector(".main-nav");
    var mq = window.matchMedia("(max-width: 52rem)");

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      if (mq.matches) {
        nav.hidden = !open;
      }
    }

    function syncToViewport() {
      if (mq.matches) {
        nav.hidden = toggle.getAttribute("aria-expanded") !== "true";
      } else {
        nav.hidden = false;
        toggle.setAttribute("aria-expanded", "false");
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    headerEl.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    /* Menü schließen, wenn der Fokus den Header verlässt */
    headerEl.addEventListener("focusout", function (e) {
      if (mq.matches && e.relatedTarget && !headerEl.contains(e.relatedTarget)) {
        setOpen(false);
      }
    });

    /* Ankerlinks innerhalb der Seite: Menü nach Auswahl schließen */
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    if (mq.addEventListener) {
      mq.addEventListener("change", syncToViewport);
    } else if (mq.addListener) {
      mq.addListener(syncToViewport); /* ältere Safari-Versionen */
    }
    syncToViewport();
  }

  /* ------------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------------ */
  function renderFooter(el) {
    var groups = site.footerNav.map(function (group, i) {
      var headingId = "footer-nav-" + i;
      var links = group.links.map(function (link) {
        var current = isCurrent(link) ? ' aria-current="page"' : "";
        return '<li><a href="' + esc(link.href) + '"' + current + ">" + esc(link.label) + "</a></li>";
      }).join("");
      return '<nav aria-labelledby="' + headingId + '">' +
        '<h2 class="site-footer__heading" id="' + headingId + '">' + esc(group.heading) + "</h2>" +
        '<ul class="site-footer__list">' + links + "</ul>" +
        "</nav>";
    }).join("");

    el.innerHTML =
      '<div class="container">' +
        '<div class="site-footer__grid">' +
          "<div>" +
            '<p class="site-footer__heading">' + esc(site.name) + "</p>" +
            '<p class="site-footer__text">' + esc(site.tagline) + "<br>" + esc(site.location) + "</p>" +
          "</div>" +
          groups +
        "</div>" +
        '<p class="site-footer__bottom">© ' + new Date().getFullYear() + " " + esc(site.company) + "</p>" +
      "</div>";
  }

  var header = document.querySelector("[data-include='header']");
  var footer = document.querySelector("[data-include='footer']");
  if (header) renderHeader(header);
  if (footer) renderFooter(footer);
})();
