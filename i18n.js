(function () {
  const TRANSLATIONS = {
    ru: {
      page_title: "Андрей Куликов — CG Generalist | 3D, Моушн-дизайн, VFX",
      nav_about: "Компетенции",
      nav_clients: "Заказчики",
      nav_portfolio: "Портфолио",
      nav_experience: "Опыт",
      nav_faq: "Вопросы",
      hero_name: "АНДРЕЙ КУЛИКОВ",
      hero_role: "CG GENERALIST",
      hero_copy:
        "Решаю задачи по графике любого уровня — от 2D-анимации до фотореалистичного 3D и VFX. Не нужно искать разных специалистов: вы ставите задачу и получаете готовый результат.",
      hero_cta_primary: "Обсудить задачу →",
      hero_cta_works: "Смотреть работы",
      stat_1_val: "4+ ГОДА",
      stat_1_lbl: "В индустрии CG",
      stat_2_val: "8+ ЛЕТ",
      stat_2_lbl: "В дизайне",
      band_1: "Полный CG-пайплайн",
      band_2: "Работа по договору с ИП",
      band_3: "Удалённо из любой точки",
      band_4: "AI-ускорение продакшна",
      about_kicker: "Компетенции и стек",
      about_h2: "Инструменты и подход",
      about_sub:
        "Дипломированный художник визуальных эффектов (программа «Моушн-дизайн и основы VFX»). Сочетаю инженерную точность реального производства с художественной подачей.",
      comp_1_tag: "01 · 3D & Hard Surface",
      comp_1_h3: "Blender и Houdini",
      comp_1_p:
        "Полигональное и процедурное моделирование, сложный Hard Surface, UV-развёртка, процедурный шейдинг, физически корректный рендеринг (Cycles / Eevee, Karma / Mantra) и анимация механизмов.",
      comp_2_tag: "02 · Моушн-дизайн и VFX",
      comp_2_h3: "After Effects и Premiere Pro",
      comp_2_p:
        "Рекламная и презентационная 2D/3D-анимация, инфографика, композитинг, интеграция 3D-элементов в видео, кеинг, трекинг, сведение шотов и цветокоррекция.",
      comp_3_tag: "03 · Инженерная точность",
      comp_3_h3: "Чертежи, масштабы и 3D-печать",
      comp_3_p:
        "Опыт работы на реальном производстве рекламы и конструкций: чтение инженерных чертежей и схем, строгое соблюдение масштабов, пропорций и физических допусков.",
      comp_4_tag: "04 · Генеративный ИИ",
      comp_4_h3: "AI-пайплайн в CG",
      comp_4_p:
        "Stable Diffusion, Midjourney, Kling AI, ChatGPT и Gemini: генерация сложных фонов, текстур, концепт-артов и раскадровок для многократного ускорения производства.",
      support_h3: "Графика и допечатная подготовка",
      support_p:
        "Adobe Photoshop, Adobe Illustrator, CorelDRAW — пост-обработка рендеров, matte painting, подготовка текстурных карт, векторная графика и чертёжная документация.",
      support_btn: "Смотреть кейсы",
      memo_kicker: "Форматы задач",
      memo_h2: "С чем можно обратиться",
      memo_1_h3: "Продуктовый 3D",
      memo_1_p:
        "Фотореалистичные рендеры товаров, упаковок, техники и медикаментов для маркетплейсов и рекламы.",
      memo_2_h3: "Промышленность и механизмы",
      memo_2_p:
        "Технические макеты узлов под 3D-печать, судостроение, архитектурные карты и анимация сборки.",
      memo_3_h3: "Моушн и YouTube / Шоу",
      memo_3_p:
        "Динамическая инфографика, анимация логотипов, графика для экранов мероприятий и каналов-миллионников.",
      clients_kicker: "Опыт с крупными брендами",
      clients_h2: "Заказчики и проекты",
      cl_yandex_h3: "Yandex Cloud",
      cl_yandex_p: "Технические 3D-макеты механизмов.",
      cl_vdnh_h3: "ВДНХ",
      cl_vdnh_p: "3D-модели для физической карты.",
      cl_tret_h3: "Третьяковская галерея",
      cl_tret_p: "3D-моделирование для экспозиции.",
      cl_museum_h3: "Музей транспорта Москвы",
      cl_museum_p: "3D-макеты экспонатов музея.",
      cl_gero_h3: "Герофарм",
      cl_gero_p: "Продуктовая 3D/2D визуализация.",
      cl_petya_h3: "Petya English",
      cl_petya_p: "YouTube канал Petya English, >8 млн подписчиков.",
      cl_stud_h3: "Студент года 2024",
      cl_stud_p: "Графическое оформление премии.",
      cl_ros_h3: "Росвидео",
      cl_ros_p: "2D/3D-графика, проморолики и моушн-дизайн.",
      port_kicker: "Портфолио по папкам",
      port_h2: "Мои работы",
      exp_kicker: "Бэкграунд",
      exp_h2: "Опыт работы и образование",
      exp_1_period: "2025 - н.в.",
      exp_1_h3: "CG Specialist / 3D-дженералист",
      exp_1_place: "Фриланс · Проектная работа",
      exp_1_li1: "Получил соцконтракт, обновил рабочую станцию и перешёл на фриланс.",
      exp_1_li2: "Полгода делал графику для YouTube-блогера с 8+ млн подписчиков (Petya English).",
      exp_1_li3: "Графика для рок-мюзикла на льду «Ассоль» и премии «Студент года 2024».",
      exp_1_li4: "3D-модели для физической карты ВДНХ, Третьяковской галереи, Музея транспорта Москвы и Московской судостроительной верфи.",
      exp_1_li5: "Проекты для Yandex Cloud, «Герофарм» и десятков других заказчиков.",
      exp_2_period: "2 года в продакшне (2023 — 2025)",
      exp_2_h3: "Motion Designer / CG Generalist",
      exp_2_place: "Видеопродакшн «Росвидео»",
      exp_2_li1: "Графика в рекламу и проморолики для Роснефть, Сибур, IEK, Penoplex, Газпром и нацпроекта «Национальность.ру».",
      exp_2_li2: "Моделирование, процедурный шейдинг, свет и рендеринг сцен в Blender.",
      exp_2_li3: "Композитинг, трекинг, интеграция 3D в видео и постобработка в After Effects и Premiere Pro.",
      exp_2_li4: "Разработка визуальных концептов и раскадровок с помощью Midjourney и Stable Diffusion.",
      exp_3_period: "Образование и курсы",
      exp_3_h3: "Профильная подготовка",
      exp_3_place: "Вятский ГАТУ · Повышение квалификации",
      exp_3_li1: "Диплом «Художник визуальных эффектов» — Моушн-дизайн и основы VFX.",
      exp_3_li2: "Высшее образование: Вятский ГАТУ (2023), специальность «Менеджмент».",
      exp_3_li3: "Вольница: BLNDR v 4.0 и HOUDINI x BLENDER.",
      exp_3_li4: "Родион Жабрев: курс Easy Houdini.",
      faq_kicker: "Частые вопросы",
      faq_h2: "Вопросы по сотрудничеству",
      faq_1_q: "В каком формате вы работаете?",
      faq_1_a: "Работаю удалённо с заказчиками по всей России и за рубежом — как на проектной основе, так и в формате постоянного сотрудничества со студиями и брендами.",
      faq_2_q: "Можете ли работать по инженерным чертежам и под 3D-печать?",
      faq_2_a: "Да, у меня есть опыт работы на реальном производстве рекламы и конструкций: читаю чертежи и схемы, строго соблюдаю масштабы, допуски и готовлю модели под печать (в том числе для Yandex Cloud, ВДНХ и Музея транспорта Москвы).",
      faq_3_q: "Какие программы входят в ваш основной пайплайн?",
      faq_3_a: "3D и процедурка: Blender, Houdini. Моушн и композитинг: After Effects, Premiere Pro. Растр/вектор: Photoshop, Illustrator, CorelDRAW. AI-инструменты: Stable Diffusion, Midjourney, Kling AI.",
      cta_kicker: "Связаться со мной",
      cta_h2: "Обсудим ваш проект",
      cta_sub: "Напишите в Telegram или на почту — пришлите бриф, референсы или задачу, и я предложу оптимальный пайплайн и сроки.",
      cta_tg: "Telegram @andrey_kulikov21",
      foot_brand: "ANDREY KULIKOV · CG GENERALIST",
      foot_portfolio: "Портфолио",
      foot_col1_title: "Специалист",
      foot_col1_body: "Андрей Куликов · CG Generalist / 3D & Motion<br>Удалённая работа по РФ и миру",
      foot_col2_title: "Контакты",
      foot_phone_lbl: "Телефон",
      foot_col3_title: "Основной стек",
      filter_all: "Все",
      empty_folder: "Раздел в процессе наполнения. Материалы появятся в ближайшее время."
    },
    en: {
      page_title: "Andrey Kulikov — CG Generalist | 3D, Motion Design, VFX",
      nav_about: "Skills",
      nav_clients: "Clients",
      nav_portfolio: "Portfolio",
      nav_experience: "Experience",
      nav_faq: "FAQ",
      hero_name: "ANDREY KULIKOV",
      hero_role: "CG GENERALIST",
      hero_copy:
        "I solve graphics tasks of any complexity — from 2D animation to photorealistic 3D and VFX. No need to look for multiple specialists: you set the goal and get the finished result.",
      hero_cta_primary: "Discuss a project →",
      hero_cta_works: "View works",
      stat_1_val: "4+ YEARS",
      stat_1_lbl: "In CG industry",
      stat_2_val: "8+ YEARS",
      stat_2_lbl: "In design",
      band_1: "Full CG Pipeline",
      band_2: "Official Contract (IE)",
      band_3: "Remote Worldwide",
      band_4: "AI-Accelerated Production",
      about_kicker: "Skills & Stack",
      about_h2: "Tools & Approach",
      about_sub:
        "Certified Visual Effects Artist (Motion Design & VFX Foundations). Combining engineering precision from real-world manufacturing with artistic presentation.",
      comp_1_tag: "01 · 3D & Hard Surface",
      comp_1_h3: "Blender & Houdini",
      comp_1_p:
        "Polygonal and procedural modeling, complex Hard Surface, UV unwrapping, procedural shading, physically accurate rendering (Cycles / Eevee, Karma / Mantra), and mechanism animation.",
      comp_2_tag: "02 · Motion Design & VFX",
      comp_2_h3: "After Effects & Premiere Pro",
      comp_2_p:
        "Commercial and presentation 2D/3D animation, infographics, compositing, 3D integration into live-action footage, keying, tracking, shot assembly, and color grading.",
      comp_3_tag: "03 · Engineering Precision",
      comp_3_h3: "CAD, Scale & 3D Printing",
      comp_3_p:
        "Hands-on experience in physical sign & structure manufacturing: reading engineering blueprints and schematics, strict adherence to scale, proportions, and physical tolerances.",
      comp_4_tag: "04 · Generative AI",
      comp_4_h3: "AI Pipeline in CG",
      comp_4_p:
        "Stable Diffusion, Midjourney, Kling AI, ChatGPT, and Gemini: generating complex environments, textures, concept art, and storyboards to accelerate production.",
      support_h3: "Graphic Design & Prepress",
      support_p:
        "Adobe Photoshop, Adobe Illustrator, CorelDRAW — render post-processing, matte painting, texture map preparation, vector graphics, and technical documentation.",
      support_btn: "View cases",
      memo_kicker: "Task Formats",
      memo_h2: "How I Can Help",
      memo_1_h3: "Product 3D",
      memo_1_p:
        "Photorealistic renders of products, packaging, electronics, and pharmaceuticals for e-commerce and ads.",
      memo_2_h3: "Industry & Mechanisms",
      memo_2_p:
        "Precision technical mockups for 3D printing, shipbuilding, architectural maps, and assembly animations.",
      memo_3_h3: "Motion & YouTube / Shows",
      memo_3_p:
        "Dynamic infographics, logo animation, stage screen graphics for live events, and major YouTube channels.",
      clients_kicker: "Trusted by Major Brands",
      clients_h2: "Clients & Projects",
      cl_yandex_h3: "Yandex Cloud",
      cl_yandex_p: "Technical 3D mechanism mockups.",
      cl_vdnh_h3: "VDNH",
      cl_vdnh_p: "3D models for an interactive physical map.",
      cl_tret_h3: "Tretyakov Gallery",
      cl_tret_p: "3D modeling for exhibition displays.",
      cl_museum_h3: "Moscow Transport Museum",
      cl_museum_p: "3D mockups of museum exhibits.",
      cl_gero_h3: "Geropharm",
      cl_gero_p: "Product 3D/2D visualization.",
      cl_petya_h3: "Petya English",
      cl_petya_p: "Graphics for Petya English YouTube channel (>8M subscribers).",
      cl_stud_h3: "Student of the Year 2024",
      cl_stud_p: "Visual graphics package for the awards.",
      cl_ros_h3: "Rosvideo",
      cl_ros_p: "2D/3D graphics, promo videos, and motion design.",
      port_kicker: "Portfolio by Category",
      port_h2: "My Works",
      exp_kicker: "Background",
      exp_h2: "Experience & Education",
      exp_1_period: "2025 - Present",
      exp_1_h3: "CG Specialist / 3D Generalist",
      exp_1_place: "Freelance · Project Work",
      exp_1_li1: "Upgraded workstation and transitioned to full-time freelance.",
      exp_1_li2: "Produced graphics for a YouTube creator with 8M+ subscribers (Petya English).",
      exp_1_li3: "Stage screen graphics for the ice rock musical \"Assol\" and \"Student of the Year 2024\" awards.",
      exp_1_li4: "3D models for the physical map of VDNH, Tretyakov Gallery, Moscow Transport Museum, and Moscow Shipyard.",
      exp_1_li5: "Projects for Yandex Cloud, Geropharm, and dozens of other clients.",
      exp_2_period: "2 Years in Production (2023 — 2025)",
      exp_2_h3: "Motion Designer / CG Generalist",
      exp_2_place: "Rosvideo Production Studio",
      exp_2_li1: "Commercial and promo graphics for Rosneft, Sibur, IEK, Penoplex, Gazprom, and national projects.",
      exp_2_li2: "Modeling, procedural shading, lighting, and rendering in Blender.",
      exp_2_li3: "Compositing, tracking, 3D integration into live footage, and post-production in After Effects & Premiere Pro.",
      exp_2_li4: "Visual concept development and storyboarding using Midjourney and Stable Diffusion.",
      exp_3_period: "Education & Courses",
      exp_3_h3: "Professional Training",
      exp_3_place: "Vyatka State Agrotechnological University",
      exp_3_li1: "Diploma \"Visual Effects Artist\" — Motion Design & VFX Foundations.",
      exp_3_li2: "Bachelor's Degree: Vyatka GATU (2023), Management.",
      exp_3_li3: "Volnitsa: BLNDR v 4.0 and HOUDINI x BLENDER.",
      exp_3_li4: "Rodion Zhabrev: Easy Houdini course.",
      faq_kicker: "FAQ",
      faq_h2: "Collaboration Details",
      faq_1_q: "How do you work with clients?",
      faq_1_a: "I work remotely with clients worldwide — both on individual projects and on an ongoing basis with studios and brands.",
      faq_2_q: "Can you work from engineering blueprints and prepare models for 3D printing?",
      faq_2_a: "Yes, I have real manufacturing experience: I read blueprints and schematics, strictly follow scale and tolerances, and prepare print-ready models (including projects for Yandex Cloud, VDNH, and the Moscow Transport Museum).",
      faq_3_q: "What software is in your main pipeline?",
      faq_3_a: "3D & Procedural: Blender, Houdini. Motion & Compositing: After Effects, Premiere Pro. Raster/Vector: Photoshop, Illustrator, CorelDRAW. AI tools: Stable Diffusion, Midjourney, Kling AI.",
      cta_kicker: "Get in Touch",
      cta_h2: "Let's Discuss Your Project",
      cta_sub: "Message me on Telegram or email — send your brief, references, or task, and I will suggest the best pipeline and timeline.",
      cta_tg: "Telegram @andrey_kulikov21",
      foot_brand: "ANDREY KULIKOV · CG GENERALIST",
      foot_portfolio: "Portfolio",
      foot_col1_title: "Specialist",
      foot_col1_body: "Andrey Kulikov · CG Generalist / 3D & Motion<br>Remote Worldwide",
      foot_col2_title: "Contacts",
      foot_phone_lbl: "Phone",
      foot_col3_title: "Core Stack",
      filter_all: "All",
      empty_folder: "Section is being updated. New works coming soon."
    }
  };

  const FOLDER_EN = {
    simulatoin: {
      title: "Simulations (Houdini)",
      subtitle: "Procedural effects, physics, and dynamic simulations"
    },
    "3d_modeling": {
      title: "3D Modeling",
      subtitle: "Hard surface, architecture, machinery, and product assets in Blender & Houdini"
    },
    "3d_animation": {
      title: "3D Animation",
      subtitle: "Commercials, mechanism animation, industrial and show shots"
    },
    product_design: {
      title: "Product Design",
      subtitle: "Visualization of products, packaging, hardware, and brand renders"
    },
    logo_animation: {
      title: "Logo Animation",
      subtitle: "Intros, outros, and dynamic idents for brands and YouTube channels"
    },
    models_for_3d_pirnt: {
      title: "3D Print Models",
      subtitle: "Precision technical mockups, mechanical assemblies, and custom merch"
    },
    "2d_animation_infografic": {
      title: "2D Animation & Infographics",
      subtitle: "Motion design, presentation videos, TV and event graphics"
    },
    AGR: {
      title: "AGR (Architectural Graphics)",
      subtitle: "Architectural visualization and exterior renders"
    },
    sfx: {
      title: "Sound Design & SFX",
      subtitle: "Sound design for videos, sound effects, and atmosphere"
    }
  };

  const CIS_COUNTRIES = new Set(["RU", "BY", "KZ", "KG", "AM", "AZ", "UZ", "TJ", "MD", "TM"]);
  const CIS_TIMEZONES = [
    "Europe/Moscow", "Europe/Kirov", "Europe/Samara", "Europe/Volgograd",
    "Europe/Saratov", "Europe/Ulyanovsk", "Europe/Astrakhan", "Europe/Kaliningrad",
    "Asia/Yekaterinburg", "Asia/Omsk", "Asia/Novosibirsk", "Asia/Barnaul",
    "Asia/Tomsk", "Asia/Novokuznetsk", "Asia/Krasnoyarsk", "Asia/Irkutsk",
    "Asia/Chita", "Asia/Yakutsk", "Asia/Vladivostok", "Asia/Magadan",
    "Asia/Sakhalin", "Asia/Srednekolymsk", "Asia/Kamchatka", "Asia/Anadyr",
    "Europe/Minsk", "Asia/Almaty", "Asia/Qyzylorda", "Asia/Aqtobe", "Asia/Bishkek", "Asia/Tashkent"
  ];

  let currentLang = "ru";

  window.getSiteLang = function () {
    return currentLang;
  };

  window.tSite = function (key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.ru[key] || key;
  };

  window.getPortfolioFolderText = function (folder) {
    if (currentLang === "en" && FOLDER_EN[folder.id]) {
      return FOLDER_EN[folder.id];
    }
    return { title: folder.title, subtitle: folder.subtitle };
  };

  function applyLanguage(lang, saveManual) {
    currentLang = lang === "en" ? "en" : "ru";
    if (saveManual) {
      try {
        localStorage.setItem("site_lang", currentLang);
      } catch (e) {}
    }

    document.documentElement.lang = currentLang;
    document.title = window.tSite("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = window.tSite(key);
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    window.dispatchEvent(new CustomEvent("siteLangChange", { detail: { lang: currentLang } }));
  }

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("site_lang");
      if (saved === "ru" || saved === "en") {
        applyLanguage(saved, false);
        return;
      }
    } catch (e) {}

    // Instant heuristic before GeoIP returns
    let tz = "";
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch (e) {}
    const navLang = (navigator.language || "").toLowerCase();
    const looksCIS = CIS_TIMEZONES.includes(tz) || /^(ru|be|kk|ky)\b/.test(navLang);
    applyLanguage(looksCIS ? "ru" : "en", false);

    // Refine via IP geolocation if user hasn't manually switched yet
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 1800) : null;

    fetch("https://api.country.is/", controller ? { signal: controller.signal } : undefined)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (timer) clearTimeout(timer);
        try {
          if (localStorage.getItem("site_lang")) return;
        } catch (e) {}
        if (data && data.country) {
          const geoLang = CIS_COUNTRIES.has(data.country.toUpperCase()) ? "ru" : "en";
          if (geoLang !== currentLang) {
            applyLanguage(geoLang, false);
          }
        }
      })
      .catch(() => {
        if (timer) clearTimeout(timer);
      });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  detectInitialLang();
})();
