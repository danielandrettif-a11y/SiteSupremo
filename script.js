const menuGrid = document.querySelector("#menu-grid");
const menuItems = window.supremoMenuItems || [];

function retinaImage(src) {
  if (!src || !src.includes("/complete/") || !src.endsWith(".jpg")) return "";
  return src.replace("/complete/", "/retina/");
}

function createMenuCard(item) {
  const card = document.createElement("article");
  card.className = "menu-card";
  card.dataset.category = item.category;
  card.dataset.badge = item.badge;

  const image = document.createElement("img");
  image.src = item.image;
  const retinaSrc = retinaImage(item.image);
  if (retinaSrc) {
    image.srcset = `${item.image} 960w, ${retinaSrc} 1440w`;
    image.sizes = "(max-width: 680px) calc(100vw - 28px), (max-width: 1040px) calc(50vw - 42px), calc(33vw - 64px)";
  }
  image.alt = item.name;
  image.loading = "lazy";
  image.decoding = "async";
  image.width = 960;
  image.height = 960;

  const body = document.createElement("div");

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = item.badge;

  const title = document.createElement("h3");
  title.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  const price = document.createElement("strong");
  price.textContent = item.price;

  const order = document.createElement("a");
  order.href = item.orderUrl;
  order.target = "_blank";
  order.rel = "noreferrer";
  order.textContent = "Pedir agora";

  body.append(badge, title, description, price, order);
  card.append(image, body);
  return card;
}

function renderMenu() {
  if (!menuGrid) return;
  const fragment = document.createDocumentFragment();
  menuItems.forEach((item) => fragment.append(createMenuCard(item)));
  menuGrid.replaceChildren(fragment);
}

function applyFilter(filter) {
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".menu-card");

  filters.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });

  cards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const visible = filter === "todos" || categories.includes(filter);
    card.classList.toggle("is-hidden", !visible);
  });
}

renderMenu();

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    applyFilter(link.dataset.filterLink);
  });
});

const header = document.querySelector(".site-header");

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
