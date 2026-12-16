/**
 * Building Contact Centers: project switches and the EN/ES dictionary.
 *
 * - To flip a project from "Coming soon" to live: set `live: true` in PROJECTS.
 * - Every visible string lives in DICTIONARY; the HTML holds the English text as the fallback.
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
        title: 'Building Contact Centers: open-source tools for contact center teams',
        description:
          'Two open-source projects by Carlos Castanedo Perea: ccaas-management for Genesys Cloud orgs, and contact-center-skills for AI agents.',
        notFoundTitle: 'Page not found: Building Contact Centers',
        notFoundDescription: 'The page you are looking for does not exist on Building Contact Centers.',
      },
      ui: { skip: 'Skip to content', navLabel: 'Main', langLabel: 'Language', menu: 'Menu' },
      nav: {
        projects: 'Projects',
        skills: 'Skills',
        about: 'About',
        faq: 'Questions',
        menuGroup: 'Open-source projects',
        menuCcaas: 'Compare and migrate Genesys Cloud orgs',
        menuSkills: 'Skills and evals for AI agents',
      },
      cta: { main: 'Email Carlos', projects: 'See the projects', home: 'Go to the home page' },
      hero: {
        title: 'Open-source tools for contact center teams',
        lead: 'ccaas-management compares, migrates and snapshots Genesys Cloud orgs. contact-center-skills teaches AI agents to build Architect flows, Data Actions and routing.',
      },
      facts: { projects: 'Projects', licences: 'Licences', platforms: 'Platforms' },
      projects: { comingSoon: 'Coming soon', github: 'on GitHub' },
      ccaas: {
        title: 'ccaas-management compares two Genesys Cloud orgs',
        lead: 'Pick a source and a target org. It lists every queue, flow, skill and wrap-up code that differs, shows each change line by line and copies it across.',
        windowAlt:
          'ccaas-management comparing a PRE and a PRO org: a list of objects that differ beside the line-by-line change to the main inbound call flow',
      },
      skills: {
        title: ['AI agent skills for contact centers. ', 'MIT licence.'],
        lead: 'contact-center-skills covers Genesys Cloud and Amazon Connect, with evals and a with/without benchmark.',
        card1Title: 'Skills for Architect flows, Data Actions and routing',
        card1Body: 'Ask for a change and the agent loads the skill that knows that part of the platform.',
        card2Title: 'Contact center skills, measured with evals',
        card2Body: 'The same model passes 39% of the grading criteria without the skills and 100% with them.',
        card2Alt:
          'Benchmark chart: the same model passes 39% of the grading criteria without the skills and 100% with them',
      },
      open: {
        title: 'Contact center tooling, in the open',
        lead: 'Both projects come from day-to-day work designing, comparing and migrating Genesys Cloud configurations.',
      },
      about: {
        title: 'About Carlos Castanedo Perea',
        text: "I'm a software developer who works on contact centers. I build tools to design, compare, migrate and run Genesys Cloud configurations, and publish them as open source.",
        linkedin: 'Follow Carlos on LinkedIn',
        github: 'See Carlos on GitHub',
        photoAlt: 'Portrait of Carlos Castanedo Perea',
      },
      faq: {
        title: 'Questions',
        lead: 'About the launch, the licences and who is behind the projects.',
        link: 'See contact details',
        q1: 'When do the contact center tools go public?',
        a1: "Both are still private. Each project gets its GitHub link the day its repository opens, announced on Carlos's LinkedIn.",
        q2: 'Are they affiliated with Genesys or Amazon?',
        a2: 'No. They are independent projects. Genesys Cloud and Amazon Connect are named only to say what they work with.',
        q3: 'What do the licences allow?',
        a3: 'ccaas-management is AGPL-3.0: run it and change it, and share your changes if you offer it as a service. contact-center-skills is MIT.',
        q4: 'Which platforms do they cover?',
        a4: 'ccaas-management works with Genesys Cloud. contact-center-skills covers Genesys Cloud and Amazon Connect.',
        q5: 'How do I send feedback on the projects?',
        a5: 'Email Carlos with the button at the end of this page. Feedback is welcome before launch.',
      },
      close: {
        title: 'Email Carlos about the projects',
        line: 'Feedback on either project is welcome before launch.',
      },
      footer: {
        lede: 'Open-source tools for contact center teams, by Carlos Castanedo Perea.',
        elsewhere: 'Elsewhere',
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
        title: 'Building Contact Centers: herramientas open-source para equipos de contact center',
        description:
          'Dos proyectos open-source de Carlos Castanedo Perea: ccaas-management para organizaciones de Genesys Cloud y contact-center-skills para agentes de IA.',
        notFoundTitle: 'Página no encontrada: Building Contact Centers',
        notFoundDescription: 'La página que buscas no existe en Building Contact Centers.',
      },
      ui: { skip: 'Ir al contenido', navLabel: 'Principal', langLabel: 'Idioma', menu: 'Menú' },
      nav: {
        projects: 'Proyectos',
        skills: 'Skills',
        about: 'Sobre Carlos',
        faq: 'Preguntas',
        menuGroup: 'Proyectos open-source',
        menuCcaas: 'Compara y migra organizaciones de Genesys Cloud',
        menuSkills: 'Skills y evals para agentes de IA',
      },
      cta: { main: 'Escribir a Carlos', projects: 'Ver los proyectos', home: 'Ir a la página de inicio' },
      hero: {
        title: 'Herramientas open-source para contact centers',
        lead: 'ccaas-management compara, migra y guarda snapshots de organizaciones de Genesys Cloud. contact-center-skills enseña a los agentes de IA a montar flujos de Architect, Data Actions y enrutamiento.',
      },
      facts: { projects: 'Proyectos', licences: 'Licencias', platforms: 'Plataformas' },
      projects: { comingSoon: 'Muy pronto', github: 'en GitHub' },
      ccaas: {
        title: 'ccaas-management compara dos organizaciones de Genesys Cloud',
        lead: 'Eliges una organización de origen y otra de destino. Te lista cada cola, flujo, skill y código de cierre que no coincide, te enseña el cambio línea a línea y lo copia.',
        windowAlt:
          'ccaas-management comparando una organización PRE y otra PRO: la lista de objetos que difieren junto al cambio línea a línea del flujo de entrada principal',
      },
      skills: {
        title: ['Skills de agentes de IA para contact centers. ', 'Licencia MIT.'],
        lead: 'contact-center-skills cubre Genesys Cloud y Amazon Connect, con evals y un benchmark con y sin skills.',
        card1Title: 'Skills para flujos de Architect, Data Actions y enrutamiento',
        card1Body: 'Pides un cambio y el agente carga la skill que conoce esa parte de la plataforma.',
        card2Title: 'Skills de contact center, medidas con evals',
        card2Body: 'El mismo modelo cumple el 39 % de los criterios sin las skills y el 100 % con ellas.',
        card2Alt:
          'Gráfico del benchmark: el mismo modelo cumple el 39 % de los criterios sin las skills y el 100 % con ellas',
      },
      open: {
        title: 'Herramientas de contact center, en abierto',
        lead: 'Los dos proyectos salen del día a día: diseñar, comparar y migrar configuraciones de Genesys Cloud.',
      },
      about: {
        title: 'Sobre Carlos Castanedo Perea',
        text: 'Soy desarrollador de software y trabajo con contact centers. Creo herramientas para diseñar, comparar, migrar y operar configuraciones de Genesys Cloud, y las publico como open source.',
        linkedin: 'Seguir a Carlos en LinkedIn',
        github: 'Ver a Carlos en GitHub',
        photoAlt: 'Retrato de Carlos Castanedo Perea',
      },
      faq: {
        title: 'Preguntas',
        lead: 'Sobre el lanzamiento, las licencias y quién está detrás de los proyectos.',
        link: 'Ver los datos de contacto',
        q1: '¿Cuándo se publican las herramientas de contact center?',
        a1: 'De momento los dos son privados. Cada proyecto tendrá su enlace a GitHub el día que abra su repositorio, y se anunciará en el LinkedIn de Carlos.',
        q2: '¿Tienen relación con Genesys o Amazon?',
        a2: 'No. Son proyectos independientes. Genesys Cloud y Amazon Connect se nombran solo para decir con qué funcionan.',
        q3: '¿Qué permiten las licencias?',
        a3: 'ccaas-management es AGPL-3.0: puedes usarlo y modificarlo, y compartir tus cambios si lo ofreces como servicio. contact-center-skills es MIT.',
        q4: '¿Qué plataformas cubren?',
        a4: 'ccaas-management funciona con Genesys Cloud. contact-center-skills cubre Genesys Cloud y Amazon Connect.',
        q5: '¿Cómo envío comentarios sobre los proyectos?',
        a5: 'Escribe a Carlos con el botón del final de esta página. Los comentarios son bienvenidos antes del lanzamiento.',
      },
      close: {
        title: 'Escribe a Carlos sobre los proyectos',
        line: 'Cualquier comentario sobre los proyectos es bienvenido antes del lanzamiento.',
      },
      footer: {
        lede: 'Herramientas open-source para equipos de contact center, por Carlos Castanedo Perea.',
        elsewhere: 'En otros sitios',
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

  function renderProjects(dict) {
    document.querySelectorAll('[data-project]').forEach(function (host) {
      const config = PROJECTS[host.getAttribute('data-project')];
      if (!config) return;
      host.textContent = '';
      if (config.live && config.repoUrl) {
        const link = document.createElement('a');
        link.className = 'link';
        link.href = config.repoUrl;
        link.rel = 'noopener noreferrer';
        link.textContent = config.name + ' ' + dict.projects.github;
        host.appendChild(link);
      } else {
        const status = document.createElement('span');
        status.className = 't-label';
        status.textContent = dict.projects.comingSoon + ' · ' + config.licence;
        host.appendChild(status);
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

    applyLanguage(readStoredLang() || detectBrowserLang());
    diagramsMounted = true;

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = btn.getAttribute('data-lang-btn');
        if (SUPPORTED_LANGS.indexOf(chosen) === -1) return;
        writeStoredLang(chosen);
        applyLanguage(chosen);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
