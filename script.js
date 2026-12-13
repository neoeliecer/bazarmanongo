// ---------- Contador de visitantes ----------
const counterEl = document.getElementById("contador-visitas");
const COUNTER_API = "https://bazar-contador.matrixpaginas.workers.dev/";

async function loadCounter(increment) {
  if (!counterEl) return;
  try {
    const res = await fetch(COUNTER_API + (increment ? "?action=increment" : ""), { cache: "no-store" });
    const data = await res.json();
    counterEl.textContent = Number(data.visits).toLocaleString("es-VE");
  } catch (e) {
    counterEl.textContent = "—";
  }
}

// Cuenta una sola vez por navegador (no en cada recarga)
const VISIT_KEY = "bazar_visit_counted_v1";
try {
  if (!localStorage.getItem(VISIT_KEY)) {
    localStorage.setItem(VISIT_KEY, "1");
    loadCounter(true);
  } else {
    loadCounter(false);
  }
} catch (e) {
  loadCounter(true);
}

// ---------- Filtros de participantes ----------
const filters = document.getElementById("filters");
const cards = Array.from(document.querySelectorAll("#grid .card"));

if (filters) {
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;

    filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip--active"));
    btn.classList.add("chip--active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const cats = (card.dataset.cat || "").split(/\s+/);
      const show = filter === "todos" || cats.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
}

// ---------- Nieve en el hero ----------
const snow = document.querySelector(".hero__snow");
if (snow) {
  const flakes = ["❄", "•", "❅"];
  for (let i = 0; i < 35; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 8 + Math.random() * 12 + "px";
    flake.style.animationDuration = 6 + Math.random() * 8 + "s";
    flake.style.animationDelay = -Math.random() * 12 + "s";
    snow.appendChild(flake);
  }
}
