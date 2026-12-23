"use strict";

/* =========================================
   Script principal del castillo
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  console.log("El castillo ha sido levantado 🏰");

  // Navegación suave entre secciones
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Menú plegable (móvil)
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  if (toggle && menu) {
    const cerrarMenu = () => {
      menu.classList.remove("abierto");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const abierto = menu.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", String(abierto));
    });

    menu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", cerrarMenu);
    });
  }
});
