const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const mobileToggle = document.getElementById("mobileToggle");
const overlay = document.getElementById("sidebarOverlay");
const header = document.querySelector(".header-wrapper");
const backToTop = document.getElementById("back-to-top");

const focusableSelectors = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

function getFocusableElements() {
  return [...sidebar.querySelectorAll(focusableSelectors)];
}

function openSidebar() {
  sidebar.classList.add("is-open");
  sidebar.setAttribute("aria-hidden", "false");
  overlay.classList.add("is-visible");
  header.classList.add("is-hidden");
  mobileToggle.setAttribute("aria-expanded", "true");
  mobileToggle.setAttribute("aria-label", "Close navigation menu");

  const focusable = getFocusableElements();
  if (focusable.length) focusable[0].focus();

  document.addEventListener("keydown", handleKeydown);
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  sidebar.setAttribute("aria-hidden", "true");
  overlay.classList.remove("is-visible");
  header.classList.remove("is-hidden");
  mobileToggle.setAttribute("aria-expanded", "false");
  mobileToggle.setAttribute("aria-label", "Open navigation menu");
  mobileToggle.focus();

  document.removeEventListener("keydown", handleKeydown);
}

function handleKeydown(e) {
  if (e.key === "Escape") {
    closeSidebar();
    return;
  }

  if (e.key === "Tab") {
    const focusable = getFocusableElements();
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

mobileToggle.addEventListener("click", openSidebar);
sidebarToggle.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("is-visible");
  } else {
    backToTop.classList.remove("is-visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
