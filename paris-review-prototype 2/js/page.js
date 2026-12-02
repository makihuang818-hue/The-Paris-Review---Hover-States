/* Runs inside every page (in the shell's iframe).
   - Tabs: click selects (Figma "Small Tab Hover" → Selected)
   - Dead "#" links don't jump to the top */
(function () {
  document.addEventListener("click", (e) => {
    const tab = e.target.closest('[data-hover="tab"]');
    if (tab) {
      e.preventDefault();
      const group = tab.closest("[data-tabs]") || tab.parentElement;
      group.querySelectorAll('[data-hover="tab"]').forEach((t) => t.classList.toggle("is-selected", t === tab));
      return;
    }
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
})();
