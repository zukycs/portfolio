(function () {
  var STR = {
    es: {
      title: "isma · @ismajrz",
      title404: "404 · isma",
      description: "isma (@ismajrz). estudiante de dam. apps, bots y webs.",
      skip: "saltar al contenido",
      langLabel: "idioma",
      bio: "estudio 1º de dam y hago apps, bots y webs. me interesan la ia en local y la automatización, y busco prácticas o trabajo donde aprender y aportar.",
      work1t: "servidores de roleplay",
      work1d: "servidores de roleplay de gta v y red dead redemption 2, y varios scripts en lua",
      work2t: "apps varias para macos e ios",
      work2d: "desarrollo con xcode.",
      work3t: "webs para pequeños negocios",
      work3d: "páginas sencillas y directas.",
      projectsTitle: "proyectos",
      private: "privado",
      projBot: "bot en python que filtra ofertas de tecnología, viajes y videojuegos y las envía por discord.",
      projZuky: "panel personal de vida",
      projFantasy: "web instalable en el móvil para llevar las multas de una liga fantasy entre amigos.",
      projVideoT: "agente productor de vídeo",
      projVideo: "pipeline en python que idea, guioniza, pone voz y renderiza vídeos para varios canales de youtube automatizados.",
      projSiteT: "este portfolio",
      projSite: "web estática en html, css y javascript, en español e inglés.",
      code: "link",
      stackTitle: "stack",
      ai: "ia local",
      newTab: "se abre en otra pestaña",
      contactTitle: "contacto",
      ctaPurpose: "para colaboraciones, trabajo o propuestas",
      ctaButton: "escríbeme",
      missing: "esta página no existe.",
      backHome: "volver al inicio"
    },
    en: {
      title: "isma · @ismajrz",
      title404: "404 · isma",
      description: "isma (@ismajrz). dam student. apps, bots and websites.",
      skip: "skip to content",
      langLabel: "language",
      bio: "i'm a first-year dam student building apps, bots and websites. i'm into local ai and automation, and looking for an internship or job where i can learn and contribute.",
      work1t: "roleplay servers",
      work1d: "roleplay servers for gta v and red dead redemption 2, plus several scripts in lua",
      work2t: "various apps for macos and ios",
      work2d: "development with xcode.",
      work3t: "websites for small businesses",
      work3d: "simple, straightforward pages.",
      projectsTitle: "projects",
      private: "private",
      projBot: "a python bot that filters offers in tech, travel and video games and sends them through discord.",
      projZuky: "personal life dashboard",
      projFantasy: "installable web app to keep track of the fines in a fantasy league among friends.",
      projVideoT: "video producer agent",
      projVideo: "python pipeline that comes up with ideas, writes scripts, adds voiceover and renders videos for several automated youtube channels.",
      projSiteT: "this portfolio",
      projSite: "static site in html, css and javascript, in spanish and english.",
      code: "link",
      stackTitle: "stack",
      ai: "local ai",
      newTab: "opens in a new tab",
      contactTitle: "contact",
      ctaPurpose: "for collaborations, work or proposals",
      ctaButton: "write me",
      missing: "this page doesn't exist.",
      backHome: "back home"
    }
  };

  var KEY = "isma-lang";

  function stored() {
    try {
      return localStorage.getItem(KEY) === "en" ? "en" : "es";
    } catch (e) {
      return "es";
    }
  }

  function apply(lang) {
    var dict = STR[lang] || STR.es;
    var page = document.body.getAttribute("data-page");
    document.documentElement.lang = lang;
    document.title = page === "404" ? dict.title404 : dict.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", page === "404" ? dict.missing : dict.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-alt")];
      if (value != null) el.alt = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-aria")];
      if (value != null) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });

    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"));
    });
  });

  apply(stored());
})();
