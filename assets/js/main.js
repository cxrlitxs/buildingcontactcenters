/**
 * Building Contact Centers: project switches and the EN/ES dictionary.
 *
 * - To flip a project from "Coming soon" to live: set `live: true` in PROJECTS.
 * - Every visible string lives in DICTIONARY; index.html holds the English text.
 * - es/index.html is generated from index.html and the Spanish strings by scripts/build-es.mjs:
 *   after changing either, run `node scripts/build-es.mjs` (CI fails while it is stale).
 * - On / and /es/ the page's own language wins; the EN/ES links store the choice for the next visit.
 *   The 404 page has buttons and switches its language in place.
 * - The layout, motion, diagrams and effects come from the kit in /assets (system.js and friends).
 */
(function () {
  'use strict';

  const PROJECTS = {
    ccaasManagement: {
      name: 'ccaas-management',
      live: false, // flip to `true` once the repository is public
      repoUrl: 'https://github.com/cxrlitxs/ccaas-management',
      licence: 'AGPL-3.0',
    },
    contactCenterSkills: {
      name: 'contact-center-skills',
      live: false, // flip to `true` once the repository is public
      repoUrl: 'https://github.com/cxrlitxs/contact-center-skills',
      licence: 'MIT',
    },
  };

  const SUPPORTED_LANGS = ['en', 'es'];
  const STORAGE_KEY = 'bcc_lang';

  const DICTIONARY = {
    en: {
      meta: {
        title: 'Open-source Genesys Cloud tools | Building Contact Centers',
        description:
          'Two open-source projects by Carlos Castanedo Perea: ccaas-management for Genesys Cloud orgs, and contact-center-skills for AI agents.',
        notFoundTitle: 'Page not found: Building Contact Centers',
        notFoundDescription: 'The page you are looking for does not exist on Building Contact Centers.',
        shareDescription: 'ccaas-management and contact-center-skills, two open-source projects by Carlos Castanedo Perea.',
        shareImageAlt:
          'Building Contact Centers: open-source tools for building and running contact centers on Genesys Cloud, by Carlos Castanedo Perea.',
      },
      ui: { skip: 'Skip to content', navLabel: 'Main', langLabel: 'Language', menu: 'Menu' },
      nav: { about: 'About', projects: 'Projects' },
      cta: { projects: 'See the projects', home: 'Go to the home page' },
      hero: {
        lead: 'Open-source tools for building and running contact centers on Genesys Cloud.',
        byline: 'By Carlos Castanedo Perea',
      },
      facts: { projects: 'Projects', licences: 'Licences', platforms: 'Platform' },
      about: {
        title: 'About Carlos Castanedo Perea',
        text: "I'm a software developer specializing in contact centers. I build practical open-source tools to design, compare, migrate and operate configurations reliably.",
        linkedin: 'Follow Carlos on LinkedIn',
        github: 'See Carlos on GitHub',
        photoAlt: 'Portrait of Carlos Castanedo Perea',
      },
      projects: {
        title: 'Open-source projects',
        comingSoon: 'Coming soon',
        live: 'Live',
        licence: 'Licence',
        platform: 'Platform',
        notYet: 'GitHub link on launch day',
        viewOnGithub: 'View on GitHub',
        ccaasShort: 'Compare, migrate and snapshot Genesys Cloud orgs.',
        skillsShort: 'AI agent skills for Genesys Cloud, with evals and a benchmark.',
        ccaasManagement:
          'Open-source web app to compare, migrate and snapshot Genesys Cloud orgs, and manage users and flows.',
        contactCenterSkills:
          'Open-source AI agent skills for Genesys Cloud (Architect flows, Data Actions, routing, flow analytics), with evals and a with/without benchmark.',
      },
      close: {
        title: 'Follow the launch on LinkedIn',
        line: 'Each repository opens on GitHub the day it launches, announced on LinkedIn.',
        button: 'Follow on LinkedIn',
      },
      footer: {
        lede: 'Open-source tools for contact center teams, by Carlos Castanedo Perea.',
        contact: 'Contact',
        email: 'Email',
        disclaimer: 'Not affiliated with Genesys or Amazon.',
      },
      notFound: {
        label: 'Error 404',
        title: 'This page does not exist',
        message: 'The address may be mistyped, or the page has moved. The projects are on the home page.',
      },
    },

    es: {
      meta: {
        title: 'Herramientas open-source para Genesys Cloud | Building Contact Centers',
        description:
          'Dos proyectos open-source de Carlos Castanedo Perea: ccaas-management para organizaciones de Genesys Cloud y contact-center-skills para agentes de IA.',
        notFoundTitle: 'Página no encontrada: Building Contact Centers',
        notFoundDescription: 'La página que buscas no existe en Building Contact Centers.',
        shareDescription: 'ccaas-management y contact-center-skills, dos proyectos open-source de Carlos Castanedo Perea.',
        shareImageAlt:
          'Building Contact Centers: herramientas open-source para construir y operar contact centers en Genesys Cloud, por Carlos Castanedo Perea.',
      },
      ui: { skip: 'Ir al contenido', navLabel: 'Principal', langLabel: 'Idioma', menu: 'Menú' },
      nav: { about: 'Sobre mí', projects: 'Proyectos' },
      cta: { projects: 'Ver los proyectos', home: 'Ir a la página de inicio' },
      hero: {
        lead: 'Herramientas open-source para construir y operar contact centers en Genesys Cloud.',
        byline: 'Por Carlos Castanedo Perea',
      },
      facts: { projects: 'Proyectos', licences: 'Licencias', platforms: 'Plataforma' },
      about: {
        title: 'Sobre Carlos Castanedo Perea',
        text: 'Soy desarrollador de software especializado en contact centers. Creo herramientas open-source prácticas para diseñar, comparar, migrar y operar configuraciones de forma fiable.',
        linkedin: 'Seguir a Carlos en LinkedIn',
        github: 'Ver a Carlos en GitHub',
        photoAlt: 'Retrato de Carlos Castanedo Perea',
      },
      projects: {
        title: 'Proyectos open-source',
        comingSoon: 'Próximamente',
        live: 'Disponible',
        licence: 'Licencia',
        platform: 'Plataforma',
        notYet: 'Enlace a GitHub el día del lanzamiento',
        viewOnGithub: 'Ver en GitHub',
        ccaasShort: 'Compara, migra y hace snapshots de organizaciones de Genesys Cloud.',
        skillsShort: 'Skills de agentes de IA para Genesys Cloud, con evals y benchmark.',
        ccaasManagement:
          'Aplicación web open-source para comparar, migrar y hacer snapshots de organizaciones de Genesys Cloud, además de gestionar usuarios y flujos.',
        contactCenterSkills:
          'Skills open-source para agentes de IA en Genesys Cloud (flujos de Architect, Data Actions, enrutamiento, analítica de flujos), con evaluaciones y un benchmark con y sin skill.',
      },
      close: {
        title: 'Sigue el lanzamiento en LinkedIn',
        line: 'Cada repositorio se abre en GitHub el día de su lanzamiento, y se anuncia en LinkedIn.',
        button: 'Seguir en LinkedIn',
      },
      footer: {
        lede: 'Herramientas open-source para equipos de contact center, por Carlos Castanedo Perea.',
        contact: 'Contacto',
        email: 'Email',
        disclaimer: 'Sin relación con Genesys ni Amazon.',
      },
      notFound: {
        label: 'Error 404',
        title: 'Esta página no existe',
        message: 'Puede que la dirección esté mal escrita o que la página se haya movido. Los proyectos están en la página de inicio.',
      },
    },
  };

  function lookup(dict, key) {
    return key.split('.').reduce(function (obj, part) {
      return obj && obj[part] !== undefined ? obj[part] : undefined;
    }, dict);
  }

  function readStoredLang() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.indexOf(value) !== -1 ? value : null;
    } catch (_err) {
      return null; // storage blocked (private mode, policies)
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // storage blocked: the choice lasts for this page view only
    }
  }

  function detectBrowserLang() {
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (let i = 0; i < list.length; i += 1) {
      const code = String(list[i] || '').toLowerCase();
      if (code.startsWith('es')) return 'es';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  // Each project card shows a badge (Coming soon / Live) and, once live, a link to its repository.
  function renderProjects(dict) {
    document.querySelectorAll('[data-project]').forEach(function (card) {
      const config = PROJECTS[card.getAttribute('data-project')];
      if (!config) return;
      const badge = card.querySelector('[data-project-badge]');
      if (badge) badge.textContent = config.live ? dict.projects.live : dict.projects.comingSoon;
      const action = card.querySelector('[data-project-action]');
      if (!action) return;
      action.textContent = '';
      if (config.live && config.repoUrl) {
        const link = document.createElement('a');
        link.className = 'link';
        link.href = config.repoUrl;
        link.rel = 'noopener noreferrer';
        link.textContent = dict.projects.viewOnGithub;
        action.appendChild(link);
      } else {
        const note = document.createElement('span');
        note.className = 't-label';
        note.textContent = dict.projects.notYet;
        action.appendChild(note);
      }
    });
  }

  // Each diagram holds its English spec in data-diagram and its Spanish one in data-diagram-es.
  // Before the kit's mount.js runs, the right spec is put in place; after that, a change of
  // language redraws the diagram through the kit's own mount().
  let diagramsMounted = false;
  function swapDiagrams(lang) {
    const els = document.querySelectorAll('.dg[data-diagram-es]');
    els.forEach(function (el) {
      if (!el.hasAttribute('data-diagram-en')) el.setAttribute('data-diagram-en', el.getAttribute('data-diagram'));
      el.setAttribute('data-diagram', el.getAttribute(lang === 'es' ? 'data-diagram-es' : 'data-diagram-en'));
    });
    if (!diagramsMounted) return;
    import('/assets/diagrams/diagram.js').then(function (mod) {
      els.forEach(function (el) {
        try {
          mod.default.mount(el, JSON.parse(el.getAttribute('data-diagram')));
        } catch (err) {
          console.error(err);
        }
      });
    });
  }

  function applyLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.indexOf(lang) !== -1 ? lang : 'en';
    const dict = DICTIONARY[safeLang];
    const isNotFound = document.body.getAttribute('data-page') === '404';

    document.documentElement.lang = safeLang;
    document.title = isNotFound ? dict.meta.notFoundTitle : dict.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', isNotFound ? dict.meta.notFoundDescription : dict.meta.description);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = lookup(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    // a heading with a grey second sentence: [main sentence, muted sentence], built as nodes
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const value = lookup(dict, el.getAttribute('data-i18n-html'));
      if (!Array.isArray(value)) return;
      const muted = document.createElement('span');
      muted.className = 'muted';
      muted.textContent = value[1];
      el.replaceChildren(document.createTextNode(value[0]), muted);
    });

    [['data-i18n-alt', 'alt'], ['data-i18n-aria-label', 'aria-label']].forEach(function (pair) {
      document.querySelectorAll('[' + pair[0] + ']').forEach(function (el) {
        const value = lookup(dict, el.getAttribute(pair[0]));
        if (typeof value === 'string') el.setAttribute(pair[1], value);
      });
    });

    swapDiagrams(safeLang);

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === safeLang ? 'true' : 'false');
    });

    renderProjects(dict);
  }

  function init() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    // / and /es/ say which language they are in (they carry hreflang alternates); the 404 page does not
    const pageLang = document.querySelector('link[rel="alternate"][hreflang]') ? document.documentElement.lang : null;
    applyLanguage(pageLang || readStoredLang() || detectBrowserLang());
    diagramsMounted = true;

    document.querySelectorAll('[data-lang-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        writeStoredLang(link.getAttribute('data-lang-link'));
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = btn.getAttribute('data-lang-btn');
        if (SUPPORTED_LANGS.indexOf(chosen) === -1) return;
        writeStoredLang(chosen);
        applyLanguage(chosen);
      });
    });

    // In-page links glide to their section. Only clicks animate: keyboard focus and the skip link
    // stay instant, and so does everything under prefers-reduced-motion.
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest && e.target.closest('a[href^="#"]');
      if (!link || link.classList.contains('skip-link')) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', link.getAttribute('href'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
