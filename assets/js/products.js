"use strict";

(function () {
  const PHONE = "994554333357";
  const TELEGRAM = "orionbaku";
  let products = [];
  let activeCategory = "all";
  let searchTerm = "";

  function getLanguage() {
    return window.ORION_I18N ? window.ORION_I18N.getCurrentLanguage() : "az";
  }

  function getTranslation(key) {
    const language = getLanguage();
    return window.ORION_I18N && window.ORION_I18N.translations[language]
      ? window.ORION_I18N.translations[language][key] || key
      : key;
  }

  function getCategoryLabel(category) {
    const map = {
      watches: "cat_watches",
      lamps: "cat_lamps",
      figurines: "cat_figurines",
      pens: "cat_pens",
      accessories: "cat_accessories",
      "mini-bars": "cat_mini_bars"
    };
    return getTranslation(map[category] || "cat_all");
  }

  function createProductCard(product) {
    const language = getLanguage();
    const card = document.createElement("article");
    card.className = "product-card reveal visible";
    card.dataset.productId = String(product.id);

    const media = document.createElement("div");
    media.className = "product-card__media";

    const image = document.createElement("img");
    image.className = "product-card__img";
    image.src = product.image;
    image.alt = product[`name_${language}`] || product.name_az;
    image.loading = "lazy";
    image.width = 600;
    image.height = 450;
    media.appendChild(image);

    const body = document.createElement("div");
    body.className = "product-card__body";

    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = getCategoryLabel(product.category);

    const title = document.createElement("h2");
    title.className = "product-card__title";
    title.textContent = product[`name_${language}`] || product.name_az;

    const text = document.createElement("p");
    text.className = "product-card__text";
    text.textContent = product[`description_${language}`] || product.description_az;

    const actions = document.createElement("div");
    actions.className = "product-card__actions";

    const message = product[`whatsapp_message_${language}`] || product.whatsapp_message_az;
    const encoded = encodeURIComponent(message);

    const whatsapp = document.createElement("a");
    whatsapp.className = "btn btn--primary";
    whatsapp.href = `https://wa.me/${PHONE}?text=${encoded}`;
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.textContent = getTranslation("whatsapp");

    const telegram = document.createElement("a");
    telegram.className = "btn btn--outline";
    telegram.href = `https://t.me/${TELEGRAM}?text=${encoded}`;
    telegram.target = "_blank";
    telegram.rel = "noopener noreferrer";
    telegram.textContent = getTranslation("telegram");

    actions.append(whatsapp, telegram);
    body.append(badge, title, text, actions);
    card.append(media, body);
    return card;
  }

  function getFilteredProducts() {
    const language = getLanguage();
    const term = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const name = String(product[`name_${language}`] || "").toLowerCase();
      const description = String(product[`description_${language}`] || "").toLowerCase();
      const matchesSearch = !term || name.includes(term) || description.includes(term);
      return matchesCategory && matchesSearch;
    });
  }

  function renderProducts(target, list) {
    target.replaceChildren();
    const fragment = document.createDocumentFragment();
    list.forEach((product) => fragment.appendChild(createProductCard(product)));
    target.appendChild(fragment);
  }

  function renderCatalog() {
    const grid = document.querySelector("[data-product-grid]");
    const empty = document.querySelector("[data-empty-state]");
    if (!grid) return;

    const filtered = getFilteredProducts();
    renderProducts(grid, filtered);

    if (empty) {
      empty.hidden = filtered.length !== 0;
    }
  }

  function renderFeatured() {
    const grid = document.querySelector("[data-featured-products]");
    if (!grid) return;
    renderProducts(grid, products.slice(0, 3));
  }

  async function loadProducts() {
    try {
      const response = await fetch("data/products.json");
      if (!response.ok) throw new Error("Products could not be loaded");
      products = await response.json();
      renderFeatured();
      renderCatalog();
    } catch (error) {
      console.error(error);
    }
  }

  function initCatalogControls() {
    const tabs = document.querySelector("[data-filter-tabs]");
    const search = document.querySelector("[data-search-input]");
    const debounce = window.ORION_UTILS ? window.ORION_UTILS.debounce : (callback) => callback;

    if (tabs) {
      tabs.addEventListener("click", (event) => {
        const button = event.target.closest("[data-category]");
        if (!button) return;

        activeCategory = button.getAttribute("data-category") || "all";

        tabs.querySelectorAll("[data-category]").forEach((item) => {
          item.classList.toggle("filter-tabs__btn--active", item === button);
        });

        renderCatalog();
      });
    }

    if (search) {
      search.addEventListener("input", debounce((event) => {
        searchTerm = event.target.value || "";
        renderCatalog();
      }, 300));
    }
  }

  document.addEventListener("orion:languageChanged", () => {
    renderFeatured();
    renderCatalog();
  });

  document.addEventListener("DOMContentLoaded", () => {
    initCatalogControls();
    loadProducts();
  });
})();
