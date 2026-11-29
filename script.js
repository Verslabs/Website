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

function renderPlans(duration) {
  const label = duration === 1 ? "1 Month" : "3 Months";

  grid.innerHTML = plans[duration].map(function (p) {
    const per = (p.price / p.boosts).toFixed(2);
    return (
      '<div class="plan-card' + (p.popular ? " featured" : "") + '">' +
        (p.popular ? '<span class="badge">Most Popular</span>' : "") +
        '<div class="plan-boosts">' + p.boosts + 'x</div>' +
        '<div class="plan-label">Boosts &middot; ' + label + '</div>' +
        '<div class="plan-price">&pound;' + p.price + '</div>' +
        '<div class="plan-meta">&pound;' + per + ' per boost</div>' +
        '<a class="btn" href="' + DISCORD_LINK + '" target="_blank" rel="noopener">Order Now</a>' +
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