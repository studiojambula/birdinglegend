import "./nav.js";

// Other pages still use Tailwind while their styles are migrated.
if (!document.querySelector("[data-custom-home]")) {
  import("./style.css");
}

if (document.getElementById("bird-tbody")) {
  import("./life-list.js");
}
