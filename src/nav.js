const toggle = document.getElementById("menu-toggle");
const iconClosed = document.getElementById("menu-icon-closed");
const iconOpen = document.getElementById("menu-icon-open");
const icon = document.getElementById("menu-icon");
const panel = document.getElementById("side-menu");
const overlay = document.getElementById("menu-overlay");

function setMenu(open) {
  panel.toggleAttribute("data-open", open);
  overlay.toggleAttribute("data-open", open);
  panel.inert = !open;

  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

  if (icon) {
    icon.src = open ? icon.dataset.open : icon.dataset.closed;
  } else {
    iconClosed?.classList.toggle("hidden", open);
    iconOpen?.classList.toggle("hidden", !open);
  }

  document.documentElement.classList.toggle("menu-open", open);
}

const isOpen = () => panel.hasAttribute("data-open");

if (toggle && panel && overlay) {
  toggle.addEventListener("click", () => setMenu(!isOpen()));
  overlay.addEventListener("click", () => setMenu(false));

  panel.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
}
