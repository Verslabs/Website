(() => {
  const entry = document.getElementById("entry-screen");
  const shell = document.getElementById("site-shell");
  const security = document.getElementById("security-screen");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showSite = () => {
    entry?.classList.add("is-leaving");
    shell.classList.add("is-visible");
    shell.setAttribute("aria-hidden", "false");
    window.setTimeout(() => entry?.remove(), 900);
    observeReveals();
  };
  const blockSite = () => {
    entry?.remove();
    shell?.setAttribute("aria-hidden", "true");
    security.hidden = false;
  };
  async function checkConnection() {
    const endpoint = window.VERSLABS_SECURITY_ENDPOINT || "/api/security/check";
    try {
      const response = await fetch(endpoint, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store", credentials: "same-origin" });
      if (response.status === 403) return blockSite();
      if (!response.ok) return showSite();
      const result = await response.json();
      if (result.blocked === true || result.allowed === false) return blockSite();
      showSite();
    } catch (error) { showSite(); }
  }
  function observeReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) { elements.forEach(el => el.classList.add("is-in")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    elements.forEach(el => observer.observe(el));
  }
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("retry-security").addEventListener("click", () => { security.hidden = true; checkConnection(); });
  if (reducedMotion) showSite(); else window.setTimeout(checkConnection, 1450);
})();