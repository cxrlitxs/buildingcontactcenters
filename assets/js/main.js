/**
 * Building Contact Centers — Configuration, i18n dictionary, and UI helpers.
 *
 * - To show the author portrait: add `assets/me.jpg` and set `MEDIA.portrait`.
 * - To show a project image/GIF: add the file under `assets/img/` and set `image`.
 * - To flip a project card from "Coming soon" to live: set `live: true`.
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Media & project configuration
     -------------------------------------------------------------------------- */
  const MEDIA = {
    portrait: '/assets/me.jpg',
  };

  const PROJECTS = {
    ccaasManagement: {
      live: false, // Flip to `true` once the repository is public
      repoUrl: 'https://github.com/cxrlitxs/ccaas-management',
      image: '/assets/img/ccaas-management.png',
    },
    contactCenterSkills: {
      live: false, // Flip to `true` once the repository is public
      repoUrl: 'https://github.com/cxrlitxs/contact-center-skills',
      image: '/assets/img/contact-center-skills.png',
    },
  };

  /* --------------------------------------------------------------------------
     Bilingual dictionary (EN default + natural Spain Spanish)
     -------------------------------------------------------------------------- */
  const DICTIONARY = {
    en: {
      meta: {
        title: 'Building Contact Centers — By Carlos Castanedo Perea',
        description:
          'Open-source tools for building and running contact centers, by Carlos Castanedo Perea.',
        notFoundTitle: 'Page not found — Building Contact Centers',
        notFoundDescription: 'The page you are looking for does not exist.',
      },
      ui: {
        skipToContent: 'Skip to main content',
        langSwitchLabel: 'Language',
        brandName: 'Building Contact Centers',
      },
      hero: {
        title: 'Building Contact Centers',
        tagline: 'Open-source tools for building and running contact centers.',
        byline: 'By Carlos Castanedo Perea',
        photoAlt: 'Portrait of Carlos Castanedo Perea',
      },
      flow: {
        caption:
          'Contact center routing flow: Inbound to Routing, branching to Data Action and AI Agent, then handing off to Queue and Agent.',
        channels: 'voice · digital · api',
        inboundTitle: 'Inbound',
        inboundSub: 'Voice · Digital',
        routingTitle: 'Routing',
        routingSub: 'Intent & rules',
        dataTitle: 'Data Action',
        dataSub: 'CRM & APIs',
        aiTitle: 'AI Agent',
        aiSub: 'Skills & tools',
        queueTitle: 'Queue / Agent',
        queueSub: 'Context handoff',
      },
      about: {
        label: 'About',
        text: "I'm a software developer specializing in contact centers. I build practical open-source tools to design, compare, migrate and operate configurations reliably.",
      },
      projects: {
        label: 'Projects',
        heading: 'Open-source projects',
        comingSoon: 'Coming soon',
        live: 'Live',
        viewOnGithub: 'View on GitHub',
        licenseLabel: 'Licence',
        ccaasManagement: {
          description:
            'Open-source web app to compare, migrate, and snapshot Genesys Cloud orgs, and manage users and flows.',
          imageAlt: 'ccaas-management comparing a PRE and a PRO environment, with the differences per item',
          license: 'AGPL-3.0',
        },
        contactCenterSkills: {
          description:
            'Open-source AI agent skills for Genesys Cloud (Architect flows, Data Actions, routing, flow analytics…) and Amazon Connect, with evals and a with/without benchmark.',
          imageAlt: 'Benchmark chart: the same model passes 39% of the grading criteria without the skills and 100% with them',
          license: 'MIT',
        },
      },
      footer: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Email',
        emailAria: 'Email carloscastanedo.dev@gmail.com',
        disclaimer: 'Not affiliated with Genesys or Amazon.',
      },
      notFound: {
        code: 'ERROR 404',
        title: 'Page not found',
        message:
          "The page you're looking for doesn't exist or may have moved.",
        backHome: 'Back to home',
      },
    },

    es: {
      meta: {
        title: 'Building Contact Centers — Por Carlos Castanedo Perea',
        description:
          'Herramientas open-source para construir y operar contact centers, por Carlos Castanedo Perea.',
        notFoundTitle: 'Página no encontrada — Building Contact Centers',
        notFoundDescription: 'La página que buscas no existe.',
      },
      ui: {
        skipToContent: 'Ir al contenido principal',
        langSwitchLabel: 'Idioma',
        brandName: 'Building Contact Centers',
      },
      hero: {
        title: 'Building Contact Centers',
        tagline: 'Herramientas open-source para construir y operar contact centers.',
        byline: 'Por Carlos Castanedo Perea',
        photoAlt: 'Retrato de Carlos Castanedo Perea',
      },
      flow: {
        caption:
          'Flujo de enrutamiento de contact center: de Entrada a Enrutamiento, bifurcándose hacia Data Action y Agente IA, hasta Cola y Agente.',
        channels: 'voz · digital · api',
        inboundTitle: 'Entrada',
        inboundSub: 'Voz · Digital',
        routingTitle: 'Enrutamiento',
        routingSub: 'Reglas e intención',
        dataTitle: 'Data Action',
        dataSub: 'CRM y APIs',
        aiTitle: 'Agente IA',
        aiSub: 'Skills y herramientas',
        queueTitle: 'Cola / Agente',
        queueSub: 'Transferencia',
      },
      about: {
        label: 'Sobre mí',
        text: 'Soy desarrollador de software especializado en contact centers. Creo herramientas open-source prácticas para diseñar, comparar, migrar y operar configuraciones de forma fiable.',
      },
      projects: {
        label: 'Proyectos',
        heading: 'Proyectos open-source',
        comingSoon: 'Próximamente',
        live: 'Disponible',
        viewOnGithub: 'Ver en GitHub',
        licenseLabel: 'Licencia',
        ccaasManagement: {
          description:
            'Aplicación web open-source para comparar, migrar y hacer snapshots de organizaciones de Genesys Cloud, además de gestionar usuarios y flujos.',
          imageAlt: 'ccaas-management comparando un entorno PRE y uno PRO, con las diferencias de cada elemento',
          license: 'AGPL-3.0',
        },
        contactCenterSkills: {
          description:
            'Skills open-source para agentes de IA en Genesys Cloud (flujos de Architect, Data Actions, enrutamiento, analítica de flujos…) y Amazon Connect, con evaluaciones y un benchmark con y sin skill.',
          imageAlt: 'Gráfico del benchmark: el mismo modelo cumple el 39 % de los criterios sin las skills y el 100 % con ellas',
          license: 'MIT',
        },
      },
      footer: {
        github: 'GitHub',
        linkedin: 'LinkedIn',
        email: 'Correo',
        emailAria: 'Enviar correo a carloscastanedo.dev@gmail.com',
        disclaimer: 'Sin afiliación con Genesys ni Amazon.',
      },
      notFound: {
        code: 'ERROR 404',
        title: 'Página no encontrada',
        message: 'La página que buscas no existe o puede haberse movido.',
        backHome: 'Volver al inicio',
      },
    },
  };

  const STORAGE_KEY = 'bcc_lang';
  const SUPPORTED_LANGS = ['en', 'es'];

  function getNestedValue(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && typeof acc === 'object' ? acc[key] : undefined;
    }, obj);
  }

  function readStoredLang() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      if (value && SUPPORTED_LANGS.indexOf(value) !== -1) {
        return value;
      }
    } catch (_err) {
      // Ignore storage restrictions (e.g. private mode or blocked storage)
    }
    return null;
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage restrictions
    }
  }

  function detectBrowserLang() {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || 'en'];

    for (let i = 0; i < candidates.length; i += 1) {
      const code = String(candidates[i] || '').toLowerCase();
      if (code.startsWith('es')) {
        return 'es';
      }
      if (code.startsWith('en')) {
        return 'en';
      }
    }
    return 'en';
  }

  function createGithubIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'currentColor');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute(
      'd',
      'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z'
    );
    svg.appendChild(path);
    return svg;
  }

  function renderPortrait(dict) {
    const slot = document.querySelector('[data-portrait-slot]');
    if (!slot) {
      return;
    }

    if (!MEDIA.portrait) {
      slot.hidden = true;
      slot.textContent = '';
      return;
    }

    let img = slot.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.className = 'hero-photo';
      img.width = 160;
      img.height = 160;
      img.decoding = 'async';
      img.setAttribute('fetchpriority', 'high');
      slot.appendChild(img);
    }
    img.src = MEDIA.portrait;
    img.alt = dict.hero.photoAlt;
    slot.hidden = false;
  }

  function renderProjectCards(dict) {
    const cards = document.querySelectorAll('[data-project]');
    cards.forEach(function (card) {
      const key = card.getAttribute('data-project');
      const config = PROJECTS[key];
      if (!config) {
        return;
      }

      const mediaSlot = card.querySelector('[data-project-media]');
      if (mediaSlot) {
        if (config.image) {
          let img = mediaSlot.querySelector('img');
          if (!img) {
            img = document.createElement('img');
            img.width = 1200;
            img.height = 675;
            img.loading = 'lazy';
            img.decoding = 'async';
            mediaSlot.appendChild(img);
          }
          img.src = config.image;
          img.alt =
            (dict.projects[key] && dict.projects[key].imageAlt) || key;
          mediaSlot.hidden = false;
        } else {
          mediaSlot.hidden = true;
          mediaSlot.textContent = '';
        }
      }

      const badge = card.querySelector('[data-project-badge]');
      if (badge) {
        badge.textContent = config.live
          ? dict.projects.live
          : dict.projects.comingSoon;
        badge.classList.toggle('badge--live', Boolean(config.live));
      }

      const actionSlot = card.querySelector('[data-project-action]');
      if (actionSlot) {
        actionSlot.textContent = '';

        if (config.live && config.repoUrl) {
          const link = document.createElement('a');
          link.className = 'btn btn--primary';
          link.href = config.repoUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.appendChild(createGithubIcon());
          link.appendChild(document.createTextNode(dict.projects.viewOnGithub));
          actionSlot.appendChild(link);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn--disabled';
          btn.disabled = true;
          btn.appendChild(createGithubIcon());
          btn.appendChild(document.createTextNode(dict.projects.viewOnGithub));
          actionSlot.appendChild(btn);
        }
      }
    });
  }

  function applyLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.indexOf(lang) !== -1 ? lang : 'en';
    const dict = DICTIONARY[safeLang];

    document.documentElement.lang = safeLang;

    // Update page title & meta description
    const isNotFound = document.body.getAttribute('data-page') === '404';
    document.title = isNotFound ? dict.meta.notFoundTitle : dict.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        isNotFound ? dict.meta.notFoundDescription : dict.meta.description
      );
    }

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    // Update alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('alt', value);
      }
    });

    // Update aria-label attributes
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria-label');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    // Update toggle pressed state
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const isSelected = btn.getAttribute('data-lang-btn') === safeLang;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    // Render portrait and project cards
    renderPortrait(dict);
    renderProjectCards(dict);
  }

  function initYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function init() {
    initYear();

    const initialLang = readStoredLang() || detectBrowserLang();
    applyLanguage(initialLang);

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = btn.getAttribute('data-lang-btn');
        if (chosen && SUPPORTED_LANGS.indexOf(chosen) !== -1) {
          writeStoredLang(chosen);
          applyLanguage(chosen);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
