/* ==========================================================================
   Shop-Mock: "In den Warenkorb"-Buttons
   --------------------------------------------------------------------------
   Verwendung:
     <button class="btn" data-add-to-cart="TNotes Pro">…</button>
     <p role="status" data-cart-status></p>
   Die Statusmeldung wird von Screenreadern angesagt, ohne den Fokus zu
   verschieben (WCAG 4.1.3 Status Messages). Es werden keine Daten gesendet.
   ========================================================================== */

(function () {
  "use strict";

  var status = document.querySelector("[data-cart-status]");
  var cart = [];

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add-to-cart]");
    if (!btn) return;

    var product = btn.getAttribute("data-add-to-cart");
    cart.push(product);

    if (status) {
      /* Inhalt erst leeren, damit gleiche Meldungen erneut angesagt werden */
      status.textContent = "";
      window.setTimeout(function () {
        status.textContent = "„" + product + "“ wurde in den Warenkorb gelegt. " +
          "Artikel im Warenkorb: " + cart.length + ". (Demo – kein echter Kauf.)";
      }, 50);
    }
  });
})();
