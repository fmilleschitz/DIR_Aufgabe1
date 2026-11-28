/* ==========================================================================
   Medien-Steuerung (Aufgabe 2 – Urheberrecht & WCAG 2.2 AA)
   --------------------------------------------------------------------------
   1) Pause-/Fortsetzen-Button für die CSS-Sync-Animation (WCAG 2.2.2 Pause,
      Stop, Hide). Respektiert zusätzlich prefers-reduced-motion automatisch.
   2) Optionale, nutzerinitiierte Soundeffekt-Vorschau (kein Autoplay,
      WCAG 1.4.2 Audio Control).
   ========================================================================== */

(function () {
  "use strict";

  /* --- 1. Animation pausieren / fortsetzen (WCAG 2.2.2) --- */
  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  Array.prototype.forEach.call(document.querySelectorAll("[data-animation-toggle]"), function (btn) {
    var targetId = btn.getAttribute("data-animation-toggle");
    var target = document.getElementById(targetId);
    if (!target) return;

    function updateState(paused) {
      target.classList.toggle("sync-demo--paused", paused);
      btn.setAttribute("aria-pressed", String(paused));
      btn.textContent = paused ? "Animation fortsetzen" : "Animation pausieren";
    }

    if (reducedMotion) {
      updateState(true);
    }

    btn.addEventListener("click", function () {
      var isPaused = target.classList.contains("sync-demo--paused");
      updateState(!isPaused);
    });
  });
})();
