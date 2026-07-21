const WEEKDAY_PIZZA_PROMO_DAYS = new Set(["Mon", "Tue", "Wed", "Thu"]);

function isWeekdayPizzaPromotionActive(date = new Date()) {
  try {
    const weekday = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      timeZone: "America/Sao_Paulo",
    }).format(date);
    return WEEKDAY_PIZZA_PROMO_DAYS.has(weekday);
  } catch {
    const weekday = date.getDay();
    return weekday >= 1 && weekday <= 4;
  }
}

const isWeekdayPromoActive = isWeekdayPizzaPromotionActive();
document.querySelectorAll("[data-weekday-promo]").forEach((promotion) => {
  promotion.hidden = !isWeekdayPromoActive;
});
document.body.classList.toggle("has-weekday-promo", isWeekdayPromoActive);

const menuFilters = Array.from(document.querySelectorAll(".filter"));
const menuCards = Array.from(document.querySelectorAll(".menu-card"));
const menuSearchInput = document.querySelector("#menu-search");
const menuResults = document.querySelector("#menu-results");
const menuEmpty = document.querySelector("#menu-empty");
const menuContextPanels = Array.from(document.querySelectorAll("[data-menu-context]"));
const availableFilters = menuFilters.map((button) => button.dataset.filter);
const requestedFilter = new URLSearchParams(window.location.search).get("categoria") || "destaques";
let activeMenuFilter = availableFilters.includes(requestedFilter) ? requestedFilter : "destaques";

function normalizeMenuText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function applyFilter(filter = activeMenuFilter) {
  if (!menuFilters.length || !menuCards.length) return;

  activeMenuFilter = availableFilters.includes(filter) ? filter : "destaques";
  document.body.dataset.menuFilter = activeMenuFilter;
  const query = normalizeMenuText(menuSearchInput?.value || "");
  let visibleCount = 0;

  menuFilters.forEach((button) => {
    const active = button.dataset.filter === activeMenuFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  menuCards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const categoryMatches = activeMenuFilter === "todos" || categories.includes(activeMenuFilter);
    const searchMatches = !query || normalizeMenuText(card.textContent).includes(query);
    const scheduleMatches = !card.hasAttribute("data-weekday-promo") || isWeekdayPromoActive;
    const visible = categoryMatches && searchMatches && scheduleMatches;
    card.hidden = !scheduleMatches;
    card.classList.toggle("is-hidden", !visible);
    if (visible) visibleCount += 1;
  });

  menuContextPanels.forEach((panel) => {
    const contexts = panel.dataset.menuContext.split(" ");
    panel.hidden = Boolean(query) || !contexts.includes(activeMenuFilter);
  });

  if (menuResults) {
    const activeLabel = menuFilters.find((button) => button.dataset.filter === activeMenuFilter)?.textContent.trim().toLowerCase();
    menuResults.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? "resultado encontrado" : "resultados encontrados"} para “${menuSearchInput.value.trim()}”`
      : `${visibleCount} ${visibleCount === 1 ? "opção" : "opções"} em ${activeLabel}`;
  }

  if (menuEmpty) menuEmpty.hidden = visibleCount !== 0;
}

menuFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeMenuFilter = button.dataset.filter;
    if (menuSearchInput) menuSearchInput.value = "";
    applyFilter();

    const url = new URL(window.location.href);
    if (activeMenuFilter === "destaques") {
      url.searchParams.delete("categoria");
    } else {
      url.searchParams.set("categoria", activeMenuFilter);
    }
    window.history.replaceState({}, "", `${url.pathname}${url.search}#cardapio`);
  });
});

menuSearchInput?.addEventListener("input", () => {
  activeMenuFilter = menuSearchInput.value.trim() ? "todos" : "destaques";
  applyFilter();
});

applyFilter();

if (window.location.hash === "#cardapio") {
  const target = document.querySelector("#cardapio");
  if (target) {
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView();
    requestAnimationFrame(() => document.documentElement.style.removeProperty("scroll-behavior"));
  }
}

const header = document.querySelector(".site-header");
const orderChoiceDialog = document.querySelector("#order-choice-dialog");
const orderChoiceTriggers = document.querySelectorAll("[data-whatsapp-primary]");

if (orderChoiceDialog) {
  const closeOrderChoice = () => {
    if (orderChoiceDialog.open) orderChoiceDialog.close();
  };

  orderChoiceTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      if (orderChoiceDialog.open) return;
      if (typeof orderChoiceDialog.showModal === "function") {
        orderChoiceDialog.showModal();
      } else {
        orderChoiceDialog.setAttribute("open", "");
      }
      document.body.classList.add("has-order-dialog");
    });
  });

  orderChoiceDialog.querySelector(".order-choice-close")?.addEventListener("click", closeOrderChoice);
  orderChoiceDialog.addEventListener("click", (event) => {
    if (event.target === orderChoiceDialog) closeOrderChoice();
  });
  orderChoiceDialog.addEventListener("close", () => {
    document.body.classList.remove("has-order-dialog");
  });
}

function updateStickyActions() {
  const hero = document.querySelector(".hero");
  const threshold = hero ? hero.offsetHeight - 72 : 20;
  const isPastHero = window.scrollY > threshold;
  header.classList.toggle("is-scrolled", isPastHero);
  document.body.classList.toggle("is-past-hero", isPastHero);

  const primaryWhatsappCtas = Array.from(document.querySelectorAll("[data-whatsapp-primary]"));
  let showWhatsappFloat = true;

  const visiblePrimaryWhatsappCtas = primaryWhatsappCtas.filter((cta) => {
    const style = window.getComputedStyle(cta);
    return cta.getClientRects().length > 0 && style.display !== "none" && style.visibility !== "hidden";
  });

  if (visiblePrimaryWhatsappCtas.length) {
    showWhatsappFloat = visiblePrimaryWhatsappCtas.every((cta) => cta.getBoundingClientRect().bottom <= 12);
  }

  document.body.classList.toggle("is-whatsapp-float-ready", showWhatsappFloat);
}

window.addEventListener("scroll", updateStickyActions, { passive: true });
window.addEventListener("resize", updateStickyActions);
window.addEventListener("load", updateStickyActions);
window.addEventListener("pageshow", updateStickyActions);
requestAnimationFrame(updateStickyActions);
updateStickyActions();
