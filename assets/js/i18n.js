"use strict";

(function () {
  const TRANSLATIONS = {
    az: {
      skip_to_content: "Əsas məzmuna keç",
      page_home_title: "ORION — Premium hədiyyələr",
      page_about_title: "ORION — Haqqımızda",
      page_products_title: "ORION — Məhsullar",
      page_contact_title: "ORION — Əlaqə",
      nav_home: "Ana Səhifə",
      nav_about: "Haqqımızda",
      nav_products: "Məhsullar",
      nav_contact: "Əlaqə",
      brand_tagline: "Real kişilər üçün premium hədiyyələr",
      home_eyebrow: "Port Baku Mall-da premium butik",
      home_cta: "Kolleksiyaya bax",
      featured_eyebrow: "Seçilmiş kolleksiya",
      featured_title: "Xüsusi hədiyyələr",
      view_all: "Hamısına bax",
      about_eyebrow: "ORION haqqında",
      about_teaser_title: "Zövq, xarakter və status üçün seçilən hədiyyələr",
      about_teaser_text: "ORION kişilər üçün premium saatlar, aksesuarlar, dekorativ fiqurlar və unikal hədiyyələr təqdim edən butikdir.",
      learn_more: "Daha ətraflı",
      why_eyebrow: "Niyə ORION",
      why_title: "Hədiyyəni xüsusi edən detallar",
      why_quality_title: "Premium keyfiyyət",
      why_quality_text: "Seçilmiş materiallar, etibarlı brendlər və zərif təqdimat.",
      why_exclusive_title: "Eksklüziv hədiyyələr",
      why_exclusive_text: "Adi hədiyyədən daha çox — yadda qalan seçimlər.",
      why_delivery_title: "Sürətli çatdırılma",
      why_delivery_text: "Bakı daxilində rahat sifariş və operativ əlaqə.",
      why_service_title: "Şəxsi xidmət",
      why_service_text: "Hər hədiyyə üçün individual seçim və məsləhət.",
      footer_visit: "Bizi ziyarət edin",
      about_title: "ORION-un hekayəsi",
      about_intro: "Port Baku Mall-da yerləşən ORION premium zövq və kişiyə xas xarakteri birləşdirir.",
      story_eyebrow: "Hekayə",
      story_title: "Premium seçim fəlsəfəsi",
      story_1_title: "Başlanğıc",
      story_1_text: "ORION xüsusi hədiyyənin insanın statusunu və zövqünü əks etdirməli olduğu ideyası ilə yaradılıb.",
      story_2_title: "Seçim",
      story_2_text: "Kolleksiyamız saatlar, fiqurlar, aksesuarlar və dekorativ əşyalardan ibarət diqqətlə seçilmiş istiqamətləri əhatə edir.",
      story_3_title: "Təqdimat",
      story_3_text: "Hər məhsul premium atmosfer, incə qablaşdırma və düzgün məsləhətlə təqdim olunur.",
      story_4_title: "Məkan",
      story_4_text: "Port Baku Mall-da yerləşən butikimiz müasir Bakının lüks alış-veriş ruhuna uyğundur.",
      values_eyebrow: "Dəyərlər",
      values_title: "Bizim prinsiplərimiz",
      value_heritage_title: "Klassik xarakter",
      value_heritage_text: "Zamana tabe olmayan dizayn və kişiyə xas güclü estetika.",
      value_selection_title: "Dəqiq seçim",
      value_selection_text: "Hər məhsul hədiyyə dəyəri, keyfiyyət və təqdimat balansına görə seçilir.",
      value_presence_title: "Premium təcrübə",
      value_presence_text: "Butikdən onlayn sifarişə qədər hər detal rahat və zərifdir.",
      store_photo_placeholder: "Butik / komanda fotosu üçün yer",
      products_eyebrow: "Kolleksiya",
      products_title: "Məhsullar",
      products_intro: "Saatlar, fiqurlar, aksesuarlar, mini barlar və premium hədiyyə seçimləri.",
      search_label: "Məhsul axtar",
      cat_all: "Hamısı",
      cat_watches: "Saatlar",
      cat_lamps: "Lampalar",
      cat_figurines: "Fiqurlar",
      cat_pens: "Qələmlər",
      cat_accessories: "Aksesuarlar",
      cat_mini_bars: "Mini barlar",
      no_results_title: "Nəticə tapılmadı",
      no_results_text: "Axtarış sözünü dəyişərək yenidən yoxlayın.",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      contact_eyebrow: "Əlaqə",
      contact_title: "Bizimlə əlaqə",
      contact_intro: "ORION butikini Port Baku Mall-da ziyarət edin və ya birbaşa mesaj yazın.",
      contact_info_title: "Əlaqə məlumatları",
      working_hours: "Hər gün: 10:00–22:00"
    },
    ru: {
      skip_to_content: "Перейти к основному содержанию",
      page_home_title: "ORION — Премиум подарки",
      page_about_title: "ORION — О нас",
      page_products_title: "ORION — Товары",
      page_contact_title: "ORION — Контакты",
      nav_home: "Главная",
      nav_about: "О нас",
      nav_products: "Товары",
      nav_contact: "Контакты",
      brand_tagline: "Премиум подарки для настоящих мужчин",
      home_eyebrow: "Премиальный бутик в Port Baku Mall",
      home_cta: "Смотреть коллекцию",
      featured_eyebrow: "Избранная коллекция",
      featured_title: "Особенные подарки",
      view_all: "Смотреть все",
      about_eyebrow: "О ORION",
      about_teaser_title: "Подарки для вкуса, характера и статуса",
      about_teaser_text: "ORION — бутик премиальных часов, аксессуаров, декоративных фигур и уникальных подарков для мужчин.",
      learn_more: "Подробнее",
      why_eyebrow: "Почему ORION",
      why_title: "Детали, которые делают подарок особенным",
      why_quality_title: "Премиальное качество",
      why_quality_text: "Отборные материалы, надежные бренды и элегантная подача.",
      why_exclusive_title: "Эксклюзивные подарки",
      why_exclusive_text: "Больше, чем обычный подарок — выбор, который запоминается.",
      why_delivery_title: "Быстрая доставка",
      why_delivery_text: "Удобный заказ и оперативная связь по Баку.",
      why_service_title: "Персональный сервис",
      why_service_text: "Индивидуальный подбор и консультация для каждого подарка.",
      footer_visit: "Посетите нас",
      about_title: "История ORION",
      about_intro: "ORION в Port Baku Mall объединяет премиальный вкус и мужской характер.",
      story_eyebrow: "История",
      story_title: "Философия премиального выбора",
      story_1_title: "Начало",
      story_1_text: "ORION создан с идеей, что особенный подарок должен отражать статус и вкус человека.",
      story_2_title: "Выбор",
      story_2_text: "Наша коллекция включает часы, фигуры, аксессуары и декоративные предметы, подобранные с вниманием.",
      story_3_title: "Подача",
      story_3_text: "Каждый товар представлен с премиальной атмосферой, аккуратной упаковкой и правильной консультацией.",
      story_4_title: "Локация",
      story_4_text: "Бутик в Port Baku Mall соответствует духу современной роскошной покупки в Баку.",
      values_eyebrow: "Ценности",
      values_title: "Наши принципы",
      value_heritage_title: "Классический характер",
      value_heritage_text: "Вневременной дизайн и сильная мужская эстетика.",
      value_selection_title: "Точный подбор",
      value_selection_text: "Каждый товар выбран по балансу ценности, качества и презентации.",
      value_presence_title: "Премиальный опыт",
      value_presence_text: "От бутика до онлайн-заказа — каждая деталь удобна и элегантна.",
      store_photo_placeholder: "Место для фото бутика / команды",
      products_eyebrow: "Коллекция",
      products_title: "Товары",
      products_intro: "Часы, фигуры, аксессуары, мини-бары и премиальные варианты подарков.",
      search_label: "Поиск товара",
      cat_all: "Все",
      cat_watches: "Часы",
      cat_lamps: "Лампы",
      cat_figurines: "Фигуры",
      cat_pens: "Ручки",
      cat_accessories: "Аксессуары",
      cat_mini_bars: "Мини-бары",
      no_results_title: "Ничего не найдено",
      no_results_text: "Попробуйте изменить поисковый запрос.",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      contact_eyebrow: "Контакты",
      contact_title: "Свяжитесь с нами",
      contact_intro: "Посетите бутик ORION в Port Baku Mall или напишите нам напрямую.",
      contact_info_title: "Контактная информация",
      working_hours: "Ежедневно: 10:00–22:00"
    }
  };

  const DEFAULT_LANGUAGE = "az";
  const STORAGE_KEY = "orion_language";

  function getCurrentLanguage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return Object.prototype.hasOwnProperty.call(TRANSLATIONS, stored) ? stored : DEFAULT_LANGUAGE;
  }

  function translatePage(language) {
    const dictionary = TRANSLATIONS[language] || TRANSLATIONS[DEFAULT_LANGUAGE];
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
        node.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.classList.toggle("is-active", button.getAttribute("data-lang") === language);
    });

    const searchInput = document.querySelector("[data-search-input]");
    if (searchInput) {
      searchInput.setAttribute("placeholder", dictionary.search_label || "");
    }

    document.dispatchEvent(new CustomEvent("orion:languageChanged", { detail: { language } }));
  }

  function initI18n() {
    const initialLanguage = getCurrentLanguage();
    translatePage(initialLanguage);

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (!button) return;

      const language = button.getAttribute("data-lang");
      if (!Object.prototype.hasOwnProperty.call(TRANSLATIONS, language)) return;

      localStorage.setItem(STORAGE_KEY, language);
      translatePage(language);
    });
  }

  window.ORION_I18N = {
    getCurrentLanguage,
    translatePage,
    translations: TRANSLATIONS
  };

  document.addEventListener("DOMContentLoaded", initI18n);
})();
