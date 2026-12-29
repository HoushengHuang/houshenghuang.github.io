"use strict";

document.querySelectorAll(".email").forEach((email) => {
  const address = email.querySelector("a span");
  const button = email.querySelector(".copy");
  const status = email.querySelector(".copy-status");
  let timer;

  button.addEventListener("click", async () => {
    clearTimeout(timer);
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = "Email copied";
    } catch {
      // Clipboard access can be blocked or unavailable on an HTTP host.
      const selection = window.getSelection();
      selection.selectAllChildren(address);
      status.textContent = "Copy the selected address manually.";
    }
    timer = setTimeout(() => { status.textContent = ""; }, 3000);
  });
  button.hidden = false;
});

const links = [...document.querySelectorAll(".nav-links a")];
const sections = links.map((link) => document.querySelector(link.hash));
const header = document.querySelector(".site-header");
let current;

function updateNavigation() {
  const offset = header.offsetHeight;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= offset + 32) active = index;
  });

  // Short final sections may share a scroll position.
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
    const selected = links.findIndex((link) => link.hash === location.hash);
    if (selected >= 0 && sections[selected].getBoundingClientRect().top >= offset - 1) {
      active = selected;
    } else if (window.scrollY > 0) {
      active = sections.length - 1;
    }
  }

  if (current === links[active]) return;
  if (current) current.removeAttribute("aria-current");
  current = links[active];
  current.setAttribute("aria-current", "location");
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
window.addEventListener("load", updateNavigation);
updateNavigation();
