(function () {
  var STR = {
    es: {
      title: "zuky · @zukycs",
      title404: "404 · zuky",
      description: "Isma (@zukycs). Desarrollador de webs, apps y bots.",
      skip: "Saltar al contenido",
      langLabel: "Idioma",
      photoAlt: "Foto de Isma",
      bio: "Desarrollador de webs, apps y bots. Centrado en automatización e IA en local.",
      work1t: "Servidores de roleplay",
      work1d: "Servidores de roleplay de GTA V y Red Dead Redemption 2, y varios scripts en Lua.",
      work2t: "Apps para macOS e iOS",
      work2d: "Desarrollo con Xcode.",
      work3t: "Webs para pequeños negocios",
      work3d: "Páginas claras y directas.",
      projectsTitle: "Proyectos",
      projExtT: "Extensiones de navegador",
      projExt: "Extensiones ligeras hechas por mí.",
      projBotT: "Bot de ofertas",
      projBot: "Bot en Python que filtra ofertas de tecnología, viajes y videojuegos y las envía por Discord.",
      projZuky: "Panel personal para apuntar gastos (ocio, comida, transporte) y trabajos de clase con sus fechas de entrega.",
      projFantasy: "Web instalable en el móvil para llevar las multas de una liga fantasy entre amigos.",
      projVideoT: "Agente productor de vídeo",
      projVideo: "Pipeline en Python que idea, guioniza, pone voz y renderiza vídeos para varios canales de YouTube automatizados.",
      projSiteT: "Este portfolio",
      projSite: "Web estática en HTML, CSS y JavaScript, en español e inglés.",
      stackTitle: "Stack",
      ai: "IA local",
      newTab: "Se abre en otra pestaña",
      contactTitle: "Contacto",
      ctaPurpose: "Para colaboraciones, trabajo o propuestas",
      ctaButton: "Escríbeme",
      copyMail: "Copiar correo",
      copied: "Correo copiado",
      missing: "Esta página no existe.",
      backHome: "Volver al inicio"
    },
    en: {
      title: "zuky · @zukycs",
      title404: "404 · zuky",
      description: "Isma (@zukycs). Developer of websites, apps and bots.",
      skip: "Skip to content",
      langLabel: "Language",
      photoAlt: "Photo of Isma",
      bio: "Developer of websites, apps and bots. Focused on automation and local AI.",
      work1t: "Roleplay servers",
      work1d: "Roleplay servers for GTA V and Red Dead Redemption 2, plus several Lua scripts.",
      work2t: "Apps for macOS and iOS",
      work2d: "Development with Xcode.",
      work3t: "Websites for small businesses",
      work3d: "Clear, straightforward pages.",
      projectsTitle: "Projects",
      projExtT: "Browser extensions",
      projExt: "Lightweight extensions I made myself.",
      projBotT: "Deals bot",
      projBot: "A Python bot that filters tech, travel and video game deals and sends them through Discord.",
      projZuky: "Personal dashboard for tracking spending (leisure, food, transport) and class assignments with their due dates.",
      projFantasy: "Installable web app to keep track of the fines in a fantasy league among friends.",
      projVideoT: "Video producer agent",
      projVideo: "Python pipeline that comes up with ideas, writes scripts, adds voiceover and renders videos for several automated YouTube channels.",
      projSiteT: "This portfolio",
      projSite: "Static site in HTML, CSS and JavaScript, in Spanish and English.",
      stackTitle: "Stack",
      ai: "Local AI",
      newTab: "Opens in a new tab",
      contactTitle: "Contact",
      ctaPurpose: "For collaborations, work or proposals",
      ctaButton: "Write me",
      copyMail: "Copy email",
      copied: "Email copied",
      missing: "This page doesn't exist.",
      backHome: "Back home"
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

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      area.remove();
      if (ok) resolve();
      else reject();
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.querySelector("[data-i18n]");
    var timer;
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy")).then(function () {
        label.textContent = STR[stored()].copied;
        clearTimeout(timer);
        timer = setTimeout(function () {
          label.textContent = STR[stored()].copyMail;
        }, 2000);
      }, function () {});
    });
  });

  apply(stored());
})();
