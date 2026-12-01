// ===== EDIT YOUR PLANS HERE =====
const DISCORD_LINK = "https://discord.gg/YOUR-INVITE";

const plans = {
  1: [
    { boosts: 6,  price: 3 },
    { boosts: 8,  price: 4 },
    { boosts: 10, price: 5 },
    { boosts: 12, price: 6, popular: true },
    { boosts: 24, price: 12 }
  ],
  3: [
    { boosts: 6,  price: 9 },
    { boosts: 8,  price: 12 },
    { boosts: 10, price: 15 },
    { boosts: 12, price: 18, popular: true },
    { boosts: 24, price: 36 }
  ]
};
// =================================

const grid = document.getElementById("plan-grid");
const buttons = document.querySelectorAll(".toggle-btn");
const CHECK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function renderPlans(duration) {
  const label = duration === 1 ? "1 month duration" : "3 months duration";

  grid.innerHTML = plans[duration].map(function (p) {
    const features = [
      "Instant delivery",
      p.popular ? "Priority support" : "24/7 support",
      duration + "-month duration"
    ];
    return (
      '<div class="plan-card' + (p.popular ? " featured" : "") + '">' +
        (p.popular ? '<span class="badge">Most Popular</span>' : "") +
        '<h3 class="plan-title">' + p.boosts + 'x Boosts</h3>' +
        '<p class="plan-duration">' + label + '</p>' +
        '<div class="plan-price">&pound;' + p.price.toFixed(2) + '</div>' +
        '<ul class="plan-features">' +
          features.map(function (f) { return '<li>' + CHECK + f + '</li>'; }).join("") +
        '</ul>' +
        '<a class="btn plan-btn" href="' + DISCORD_LINK + '" target="_blank" rel="noopener">Purchase</a>' +
      '</div>'
    );
  }).join("");
}

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    renderPlans(parseInt(btn.dataset.duration, 10));
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderPlans(1);

// Simple intro animation. The original plan selector and page behaviour are untouched.
(function startVerslabsIntro() {
  const screen = document.getElementById("entry-screen");
  if (!screen) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(function () {
    screen.classList.add("is-finished");
    document.body.classList.remove("is-entering");
    window.setTimeout(function () { screen.remove(); }, 700);
  }, reducedMotion ? 100 : 1450);
})();
