/* =========================================
   NAVBAR
========================================= */

const menuToggle = document.querySelector("#menu-toggle");
const menuOverlay = document.querySelector("#menu-overlay");
const sideMenu = document.querySelector("#side-menu");

const closedIcon = document.querySelector("#menu-icon-closed");
const openIcon = document.querySelector("#menu-icon-open");

const menuLinks = sideMenu?.querySelectorAll("a[href]");

if (menuToggle && menuOverlay && sideMenu && closedIcon && openIcon) {
  let menuIsOpen = false;

  /* Open menu */

  function openMenu() {
    menuIsOpen = true;

    sideMenu.setAttribute("data-open", "");
    menuOverlay.setAttribute("data-open", "");

    sideMenu.removeAttribute("inert");
    sideMenu.setAttribute("aria-hidden", "false");
    menuOverlay.setAttribute("aria-hidden", "false");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");

    closedIcon.toggleAttribute("hidden", true);
    openIcon.toggleAttribute("hidden", false);

    document.body.classList.add("menu-open");

    /* Focus the first menu link */

    requestAnimationFrame(() => {
      menuLinks?.[0]?.focus();
    });
  }

  /* Close menu */

  function closeMenu(returnFocus = true) {
    menuIsOpen = false;

    sideMenu.removeAttribute("data-open");
    menuOverlay.removeAttribute("data-open");

    sideMenu.setAttribute("inert", "");
    sideMenu.setAttribute("aria-hidden", "true");
    menuOverlay.setAttribute("aria-hidden", "true");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

    closedIcon.toggleAttribute("hidden", false);
    openIcon.toggleAttribute("hidden", true);

    document.body.classList.remove("menu-open");

    if (returnFocus) {
      menuToggle.focus();
    }
  }

  /* Toggle menu */

  menuToggle.addEventListener("click", () => {
    if (menuIsOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  /* Click outside the menu */

  menuOverlay.addEventListener("click", () => {
    closeMenu();
  });

  /* Close after selecting a link */

  menuLinks?.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu(false);
    });
  });

  /* Keyboard controls */

  document.addEventListener("keydown", (event) => {
    if (!menuIsOpen) return;

    /* Escape closes the menu */

    if (event.key === "Escape") {
      closeMenu();
      return;
    }

    /* Keep keyboard focus inside the menu */

    if (event.key === "Tab") {
      const focusable = sideMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        event.preventDefault();
        sideMenu.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
