(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menú móvil ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Flip board (dato dinámico simulado) ---------- */
  var board = document.getElementById("flip-board");

  if (board && !prefersReducedMotion) {
    var zones = ["Zona 1", "Zona 2", "Zona 3", "Zona 4"];
    var etas = ["04 min", "06 min", "09 min", "11 min", "14 min"];
    var statuses = ["ASIGNADO", "EN RUTA", "PENDIENTE", "ENTREGADO"];

    var pick = function (list) {
      return list[Math.floor(Math.random() * list.length)];
    };

    var rows = board.querySelectorAll("[data-row]");

    var flipCell = function (cell, newValue) {
      cell.classList.add("is-flipping");
      window.setTimeout(function () {
        cell.textContent = newValue;
      }, 250);
      window.setTimeout(function () {
        cell.classList.remove("is-flipping");
      }, 500);
    };

    window.setInterval(function () {
      var row = rows[Math.floor(Math.random() * rows.length)];
      var cells = row.querySelectorAll("[data-cell]");
      var zoneCell = cells[1];
      var etaCell = cells[2];
      var statusCell = cells[3];

      flipCell(zoneCell, pick(zones));
      window.setTimeout(function () { flipCell(etaCell, pick(etas)); }, 120);
      window.setTimeout(function () { flipCell(statusCell, pick(statuses)); }, 240);
    }, 2600);
  }

  /* ---------- Formulario de waitlist ---------- */
  var form = document.getElementById("waitlist-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var required = form.querySelectorAll("[required]");
      var firstInvalid = null;

      required.forEach(function (field) {
        var row = field.closest(".form-row");
        var valid = field.checkValidity();
        if (row) row.classList.toggle("has-error", !valid);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        status.textContent = "Revisa los campos marcados antes de continuar.";
        status.className = "form-status is-error";
        firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var payload = {
        name: data.get("name"),
        hub: data.get("hub"),
        email: data.get("email"),
        role: data.get("role"),
        locatarios: data.get("locatarios"),
        phone: data.get("phone")
      };

      // Punto de integración: reemplazar por el endpoint real cuando exista backend.
      // fetch("/api/waitlist", { method: "POST", body: JSON.stringify(payload) });
      console.log("Nuevo registro de waitlist:", payload);

      form.reset();
      status.textContent = "Listo. Te contactaremos apenas abramos el piloto.";
      status.className = "form-status is-success";
    });

    form.querySelectorAll("input, select").forEach(function (field) {
      field.addEventListener("input", function () {
        var row = field.closest(".form-row");
        if (row) row.classList.remove("has-error");
      });
    });
  }
})();
