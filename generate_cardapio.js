const fs = require("fs");
const path = require("path");

global.window = {};
require(path.join(__dirname, "menu-data.js"));

const items = global.window.supremoMenuItems || [];
const siteUrl = "https://danielandrettif-a11y.github.io/SiteSupremo";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function card(item, index) {
  const stem = path.basename(item.image, path.extname(item.image));
  const loading = index < 3 ? "eager" : "lazy";
  const priority = index < 3 ? ' fetchpriority="low"' : "";
  const description = escapeHtml(item.description).replaceAll(/\s+/g, " ").trim();

  return `          <article class="menu-card" data-category="${escapeHtml(item.category)}" data-badge="${escapeHtml(item.badge)}">
            <img src="assets/menu/webp/480/${stem}.webp" srcset="assets/menu/webp/480/${stem}.webp 480w, assets/menu/webp/960/${stem}.webp 960w" sizes="(max-width: 680px) calc(100vw - 28px), (max-width: 1040px) calc(50vw - 42px), calc(33vw - 64px)" alt="${escapeHtml(item.name)}" loading="${loading}" decoding="async"${priority} width="960" height="960">
            <div>
              <span class="badge">${escapeHtml(item.badge)}</span>
              <h3>${escapeHtml(item.name)}</h3>
              <p>${description}</p>
              <strong>${escapeHtml(item.price)}</strong>
              <a href="${escapeHtml(item.orderUrl)}" target="_blank" rel="noreferrer">Pedir agora</a>
            </div>
          </article>`;
}

const gridItems = items.filter((item) => {
  const categories = item.category.split(" ");
  return !categories.includes("tamanhos-pizza") && !categories.includes("adicionais");
});
const weekdayPromotionCard = `          <article class="menu-card menu-card-weekday-promo" data-category="destaques promocoes" data-badge="Promoção da semana" data-weekday-promo hidden>
            <div class="menu-card-promo-images" role="img" aria-label="Uma pizza salgada e uma pizza doce da promoção">
              <figure><img src="assets/menu/webp/480/pizzas-4-fatias.webp" alt="" loading="eager" decoding="async" fetchpriority="low" width="480" height="480"><figcaption>Salgada</figcaption></figure>
              <span aria-hidden="true">+</span>
              <figure><img src="assets/menu/webp/480/pizza-doce-media.webp" alt="" loading="eager" decoding="async" fetchpriority="low" width="480" height="480"><figcaption>Doce</figcaption></figure>
            </div>
            <div>
              <span class="badge">Só de segunda a quinta</span>
              <h3>2 pizzas de 4 fatias cada</h3>
              <p>Escolha os sabores participantes e mate a fome em dobro.</p>
              <strong><small>A partir de</small>R$ 49,90</strong>
              <a href="https://menu.brendi.com.br/supremoburguerpizza/produto/2-pizzas-por-4990" target="_blank" rel="noreferrer">Quero minhas 2 pizzas</a>
            </div>
          </article>`;
const cards = [weekdayPromotionCard, ...gridItems.map(card)].join("\n");
const menuContextPanels = `        <section class="pizza-size-guide" data-menu-context="pizzas pizzas-doces" hidden aria-labelledby="pizza-size-title">
          <div>
            <p class="eyebrow">Primeiro escolha o sabor</p>
            <h3 id="pizza-size-title">Depois escolha o tamanho</h3>
            <p>Os cartões abaixo mostram os sabores. Na Brendi você confirma o tamanho e conclui o pedido.</p>
          </div>
          <div class="pizza-size-options">
            <a href="https://menu.brendi.com.br/supremoburguerpizza/produto/pizzas-4-fatias" target="_blank" rel="noreferrer">
              <img src="assets/menu/webp/480/pizzas-4-fatias.webp" alt="Pizza pequena de 4 fatias" loading="eager" decoding="async" fetchpriority="low" width="480" height="480">
              <span><strong>4 fatias</strong><small>Escolha 1 sabor</small></span>
            </a>
            <a href="https://menu.brendi.com.br/supremoburguerpizza/produto/pizzas-8-fatias" target="_blank" rel="noreferrer">
              <img src="assets/menu/webp/480/pizzas-8-fatias.webp" alt="Pizza grande de 8 fatias" loading="eager" decoding="async" fetchpriority="low" width="480" height="480">
              <span><strong>8 fatias</strong><small>Escolha o tamanho na Brendi</small></span>
            </a>
          </div>
        </section>
        <aside class="menu-addon" data-menu-context="burgers" hidden aria-label="Adicional para hambúrgueres">
          <img src="assets/menu/webp/480/maionese-extra.webp" alt="Maionese extra da Supremo" loading="lazy" decoding="async" width="480" height="480">
          <div><p class="eyebrow">Adicione ao pedido</p><h3>Maionese extra</h3><p>O acompanhamento fica separado dos hambúrgueres e aparece aqui como adicional.</p></div>
          <strong>R$ 2,00</strong>
          <a href="https://menu.brendi.com.br/supremoburguerpizza/produto/maionese-extra" target="_blank" rel="noreferrer">Adicionar</a>
        </aside>`;
const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Cardápio Supremo | Hambúrgueres e Pizzas em Campos</title>
    <meta name="description" content="Confira o cardápio completo da Supremo em Campos dos Goytacazes: hambúrgueres artesanais, pizzas, combos, entradas, bebidas e promoções.">
    <meta name="robots" content="index,follow,max-image-preview:large">
    <meta name="theme-color" content="#ffd400">
    <link rel="canonical" href="${siteUrl}/cardapio.html">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:title" content="Cardápio Supremo Hamburgueria & Pizzaria">
    <meta property="og:description" content="Hambúrgueres, pizzas, combos e entradas da Supremo em Campos dos Goytacazes.">
    <meta property="og:url" content="${siteUrl}/cardapio.html">
    <meta property="og:image" content="${siteUrl}/assets/hero-supremo-exato.png">
    <link rel="stylesheet" href="styles.css?v=33">
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": "Supremo Hamburgueria & Pizzaria",
        "url": "${siteUrl}/cardapio.html",
        "hasMenu": "${siteUrl}/cardapio.html",
        "servesCuisine": ["Hambúrguer artesanal", "Pizza", "Fast food"],
        "priceRange": "R$ 5 - R$ 90",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Rua Dr. João Maria, 371",
          "addressLocality": "Campos dos Goytacazes",
          "addressRegion": "RJ",
          "addressCountry": "BR"
        }
      }
    </script>
  </head>
  <body class="menu-page">
    <header class="site-header is-scrolled" id="topo">
      <a class="brand" href="index.html" aria-label="Voltar ao início da Supremo">
        <span class="brand-logo" aria-hidden="true"></span>
      </a>
      <nav class="main-nav" aria-label="Navegação principal">
        <a href="index.html">Início</a>
        <a class="is-active" href="cardapio.html" aria-current="page">Cardápio</a>
        <a href="https://www.instagram.com/supremo_campos" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://www.google.com/maps/search/?api=1&query=Rua%20Dr.%20Jo%C3%A3o%20Maria%20371%20Campos%20dos%20Goytacazes" target="_blank" rel="noreferrer">Como chegar</a>
      </nav>
    </header>

    <main>
      <section class="section menu-section menu-page-section" id="cardapio" aria-labelledby="titulo-cardapio">
        <div class="section-heading menu-heading">
          <p class="eyebrow">${gridItems.length} pratos principais</p>
          <div class="menu-title-stack">
            <h1 id="titulo-cardapio"><span>Encontre sua</span><span>próxima fome</span></h1>
          </div>
        </div>
        <div class="menu-tools">
          <label for="menu-search"><span>Buscar no cardápio</span><input id="menu-search" type="search" placeholder="Ex.: bacon ou calabresa" autocomplete="off"></label>
          <p id="menu-results" aria-live="polite">Mostrando os destaques da Supremo</p>
        </div>
        <p class="mobile-filter-hint" aria-hidden="true">Deslize as categorias &rarr;</p>
        <div class="filters" role="group" aria-label="Filtrar cardápio">
          <button class="filter is-active" type="button" data-filter="destaques" aria-pressed="true">Destaques</button>
          <button class="filter" type="button" data-filter="promocoes" aria-pressed="false">Promoções</button>
          <button class="filter" type="button" data-filter="combos" aria-pressed="false">Combos</button>
          <button class="filter" type="button" data-filter="burgers" aria-pressed="false">Hambúrgueres</button>
          <button class="filter" type="button" data-filter="pizzas" aria-pressed="false">Pizzas salgadas</button>
          <button class="filter" type="button" data-filter="pizzas-doces" aria-pressed="false">Pizzas doces</button>
          <button class="filter" type="button" data-filter="porcoes" aria-pressed="false">Porções</button>
          <button class="filter" type="button" data-filter="bebidas" aria-pressed="false">Bebidas</button>
          <button class="filter filter-all" type="button" data-filter="todos" aria-pressed="false">Todos</button>
        </div>
${menuContextPanels}
        <div class="menu-grid" id="menu-grid">
${cards}
        </div>
        <p class="menu-empty" id="menu-empty" hidden>Nenhum item encontrado. Tente outro nome ou ingrediente.</p>
      </section>
    </main>

    <a class="floating-whatsapp" href="https://wa.me/5522999252295?text=Ola%2C%20quero%20fazer%20um%20pedido%20na%20Supremo%20Hamburgueria%20%26%20Pizzaria." target="_blank" rel="noreferrer" aria-label="Pedir pelo WhatsApp">
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false"><path d="M12.04 3.25a8.54 8.54 0 0 0-7.36 12.88l-.83 3.2 3.27-.86a8.53 8.53 0 1 0 4.92-15.22Zm0 1.73a6.8 6.8 0 0 1 0 13.6 6.72 6.72 0 0 1-3.45-.95l-.38-.22-1.45.38.37-1.42-.25-.4a6.8 6.8 0 0 1 5.16-10.99Z"/><path d="M9.1 8.02c-.17-.37-.35-.38-.51-.39h-.44c-.15 0-.4.06-.61.29-.21.23-.8.78-.8 1.9s.82 2.2.94 2.36c.11.15 1.6 2.55 3.96 3.47 1.96.77 2.36.62 2.78.58.43-.04 1.38-.56 1.57-1.11.19-.54.19-1.01.13-1.1-.06-.1-.21-.16-.44-.27-.23-.12-1.38-.68-1.59-.76-.21-.08-.37-.11-.52.12-.15.23-.59.76-.72.92-.13.15-.27.17-.5.06-.23-.12-.98-.36-1.87-1.15-.69-.61-1.16-1.37-1.29-1.6-.13-.23-.01-.36.1-.47.1-.1.23-.27.34-.4.12-.13.16-.23.23-.38.08-.15.04-.29-.02-.4-.06-.12-.52-1.27-.74-1.67Z"/></svg>
      </span>
      <strong>Pedir pelo WhatsApp</strong>
    </a>

    <footer>
      <strong>Supremo Hamburgueria & Pizzaria</strong>
      <span>Hambúrgueres • Pizzas • Combos • Entradas • Bebidas</span>
    </footer>
    <script src="script.js?v=26" defer></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(__dirname, "cardapio.html"), html, "utf8");
console.log(`cardapio.html generated with ${gridItems.length} main products`);
