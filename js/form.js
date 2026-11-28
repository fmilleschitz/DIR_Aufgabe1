/* ==========================================================================
   Barrierefreie Formularvalidierung (Mock – kein Backend)
   --------------------------------------------------------------------------
   Verwendung: <form class="form" data-validate novalidate> … </form>
   - Jedes Feld braucht ein <label for>, und ein leeres Fehler-Element mit
     id="<feld-id>-error" (class="form__error").
   - Eigene Fehlermeldungen optional per data-error-required / data-error-type.
   - Nach dem Absenden:
       * fehlerhafte Felder erhalten aria-invalid="true" + aria-describedby
       * eine Fehlerübersicht mit Sprunglinks wird angezeigt und fokussiert
         (WCAG 3.3.1 Error Identification, 3.3.3 Error Suggestion)
       * bei Erfolg wird eine Statusmeldung ausgegeben (WCAG 4.1.3)
   ========================================================================== */

(function () {
  "use strict";

  var DEFAULT_MESSAGES = {
    required: "Bitte füllen Sie dieses Feld aus.",
    requiredCheckbox: "Bitte bestätigen Sie dieses Feld.",
    requiredSelect: "Bitte wählen Sie eine Option aus.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.",
    tooShort: "Die Eingabe ist zu kurz. Bitte mindestens {min} Zeichen eingeben."
  };

  function labelText(field) {
    var label = field.form.querySelector('label[for="' + field.id + '"]');
    if (!label) return field.name;
    /* Pflichtfeld-Markierung "*" / "(Pflichtfeld)" aus dem Label entfernen */
    var clone = label.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll(".form__required"), function (n) { n.remove(); });
    return clone.textContent.trim();
  }

  function getMessage(field) {
    var v = field.validity;
    if (v.valid) return "";
    if (v.valueMissing) {
      if (field.dataset.errorRequired) return field.dataset.errorRequired;
      if (field.type === "checkbox") return DEFAULT_MESSAGES.requiredCheckbox;
      if (field.tagName === "SELECT") return DEFAULT_MESSAGES.requiredSelect;
      return DEFAULT_MESSAGES.required;
    }
    if (v.typeMismatch && field.type === "email") {
      return field.dataset.errorType || DEFAULT_MESSAGES.email;
    }
    if (v.tooShort) {
      return DEFAULT_MESSAGES.tooShort.replace("{min}", field.minLength);
    }
    return field.validationMessage;
  }

  /* aria-describedby um die Fehler-ID ergänzen/entfernen, ohne Hinweise zu verlieren */
  function updateDescribedBy(field, errorId, add) {
    var ids = (field.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    ids = ids.filter(function (id) { return id !== errorId; });
    if (add) ids.push(errorId);
    if (ids.length) field.setAttribute("aria-describedby", ids.join(" "));
    else field.removeAttribute("aria-describedby");
  }

  function validateField(field) {
    var errorEl = document.getElementById(field.id + "-error");
    var msg = getMessage(field);
    if (msg) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = msg;
        updateDescribedBy(field, errorEl.id, true);
      }
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        updateDescribedBy(field, errorEl.id, false);
      }
    }
    return msg;
  }

  function initForm(form) {
    var fields = Array.prototype.slice.call(
      form.querySelectorAll("input, select, textarea")
    ).filter(function (f) { return f.id && f.type !== "hidden" && f.type !== "submit"; });

    var summary = form.querySelector("[data-error-summary]");
    var success = form.parentNode.querySelector("[data-form-success]");
    var submitted = false;

    /* Nach dem ersten Absendeversuch: Fehler beim Verlassen des Feldes aktualisieren */
    fields.forEach(function (field) {
      var evt = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "blur";
      field.addEventListener(evt, function () {
        if (submitted) validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitted = true;
      if (success) success.innerHTML = "";

      var errors = [];
      fields.forEach(function (field) {
        var msg = validateField(field);
        if (msg) errors.push({ field: field, msg: msg });
      });

      if (errors.length) {
        if (summary) {
          var items = errors.map(function (err) {
            return '<li><a href="#' + err.field.id + '">' + labelText(err.field) + ": " + err.msg + "</a></li>";
          }).join("");
          summary.innerHTML =
            '<h2 class="h3" id="error-summary-title">' +
              (errors.length === 1 ? "Bitte korrigieren Sie 1 Fehler:" : "Bitte korrigieren Sie " + errors.length + " Fehler:") +
            "</h2><ul>" + items + "</ul>";
          summary.hidden = false;
          summary.focus();
        } else {
          errors[0].field.focus();
        }
        return;
      }

      /* Erfolg (Mock) */
      if (summary) {
        summary.hidden = true;
        summary.innerHTML = "";
      }
      form.reset();
      submitted = false;
      if (success) {
        success.innerHTML = "<p><strong>Vielen Dank!</strong> Ihre Nachricht wurde übermittelt. " +
          "(Demo – es wurden keine Daten gesendet.)</p>";
      }
    });

    /* Sprunglinks der Fehlerübersicht: Feld fokussieren statt nur scrollen */
    if (summary) {
      summary.addEventListener("click", function (e) {
        var link = e.target.closest("a[href^='#']");
        if (!link) return;
        var target = document.getElementById(link.getAttribute("href").slice(1));
        if (target) {
          e.preventDefault();
          target.focus();
        }
      });
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-validate]"), initForm);
})();
