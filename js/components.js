(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        const value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === 'className') {
          node.className = value;
        } else {
          node.setAttribute(key, value === true ? '' : String(value));
        }
      });
    }
    appendChildren(node, children);
    return node;
  }

  function svgEl(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    appendChildren(node, children);
    return node;
  }

  function appendChildren(parent, children) {
    if (children === null || children === undefined) return;
    const list = Array.isArray(children) ? children : [children];
    list.forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      if (typeof child === 'string' || typeof child === 'number') {
        parent.appendChild(document.createTextNode(String(child)));
      } else {
        parent.appendChild(child);
      }
    });
  }

  function linesWithBreaks(lines) {
    const out = [];
    lines.forEach((line, index) => {
      if (index > 0) out.push(el('br'));
      out.push(line);
    });
    return out;
  }

  function actionContent(label, icon) {
    return icon ? [label, ' ', el('span', { 'aria-hidden': 'true' }, icon)] : [label];
  }

  function renderSkipLink() {
    return el('a', { className: 'skip-link', href: '#main-content' }, 'Skip to content');
  }

  function renderGrain() {
    return el('div', { className: 'grain', 'aria-hidden': 'true' });
  }

  function renderHeader(data, activeRoute) {
    const navLinks = data.nav.map((item) => {
      const attrs = { href: item.href };
      if (activeRoute !== 'home' && item.route === activeRoute) {
        attrs.className = 'active';
        attrs['aria-current'] = 'page';
      }
      return el('a', attrs, item.label);
    });

    return el('header', { className: 'nav wrap' }, [
      el(
        'a',
        {
          className: 'brand',
          href: activeRoute !== 'home' ? '#/' : '#home',
          'aria-label': data.brand.ariaLabel,
        },
        [data.brand.text, el('span', null, data.brand.dot)]
      ),
      el(
        'button',
        {
          className: 'menu-toggle',
          type: 'button',
          'aria-expanded': 'false',
          'aria-controls': 'main-nav',
        },
        'Menu'
      ),
      el('nav', { id: 'main-nav', 'aria-label': 'Main navigation' }, navLinks),
    ]);
  }

  function renderFooter(data) {
    const links = data.footer.links.map((link) => {
      const attrs = { href: link.href };
      if (link.external) {
        attrs.target = '_blank';
        attrs.rel = 'noopener noreferrer';
      }
      return el('a', attrs, link.label);
    });

    return el('footer', { className: 'footer wrap' }, [
      el('span', null, [
        '© ',
        el('span', { id: 'year' }, String(new Date().getFullYear())),
        ` ${data.footer.owner}`,
      ]),
      el('div', { className: 'footer-links' }, links),
      el('span', null, data.footer.tagline),
    ]);
  }

  function renderHeroSection(hero) {
    return el('section', { className: 'hero wrap', id: 'home' }, [
      el('div', { className: 'hero-copy reveal' }, [
        el('p', { className: 'eyebrow' }, hero.eyebrow),
        el('h1', null, [hero.firstName, el('br'), el('em', null, hero.lastName)]),
        el('p', { className: 'intro' }, hero.intro),
        el('div', { className: 'hero-actions' }, [
          el(
            'a',
            { className: 'button button-dark', href: hero.primaryAction.href },
            actionContent(hero.primaryAction.label, hero.primaryAction.icon)
          ),
          el(
            'a',
            { className: 'text-link', href: hero.secondaryAction.href },
            actionContent(hero.secondaryAction.label, hero.secondaryAction.icon)
          ),
        ]),
      ]),
      el('div', { className: 'hero-art reveal', 'aria-hidden': 'true' }, [
        el('div', { className: 'orb orb-one' }),
        el('div', { className: 'orb orb-two' }),
        el('div', { className: 'portrait-card' }, [
          el('span', { className: 'card-top' }, hero.art.cardTop),
          el('span', { className: 'monogram' }, hero.art.monogram),
          el('span', { className: 'card-bottom' }, hero.art.cardBottom),
        ]),
        el('p', { className: 'side-note' }, linesWithBreaks(hero.art.sideNoteLines)),
      ]),
    ]);
  }

  function renderAboutSection(about) {
    const paragraphs = about.paragraphs.map((text) => el('p', null, text));
    const links = about.links.map((link) =>
      el(
        'a',
        { className: link.className, href: link.href },
        actionContent(link.label, link.icon)
      )
    );

    return el('section', { className: 'about wrap section', id: 'about' }, [
      el('p', { className: 'section-label' }, about.label),
      el('div', { className: 'about-grid' }, [
        el('h2', null, [
          about.headingStart,
          el('br'),
          about.headingLineTwoPrefix,
          el('em', null, about.headingEmphasis),
        ]),
        el('div', { className: 'about-text' }, paragraphs.concat(el('div', { className: 'about-links' }, links))),
      ]),
    ]);
  }

  function renderFocusSection(focus) {
    const items = focus.items.map((item) =>
      el('article', { className: 'focus-item' }, [
        el('span', null, item.number),
        el('h3', null, linesWithBreaks(item.titleLines)),
        el('p', null, item.description),
      ])
    );

    return el('section', { className: 'focus wrap section', id: 'work' }, [
      el('div', { className: 'focus-head' }, [
        el('p', { className: 'section-label' }, focus.label),
        el('p', null, focus.subtitle),
      ]),
      el('div', { className: 'focus-list' }, items),
    ]);
  }

  function renderContactSection(contact) {
    return el('section', { className: 'contact wrap section', id: 'contact' }, [
      el('p', { className: 'section-label' }, contact.label),
      el('div', { className: 'contact-card' }, [
        el('p', null, contact.prompt),
        el(
          'a',
          { className: 'contact-cta', href: contact.cta.href },
          actionContent(contact.cta.label, contact.cta.icon)
        ),
        el('div', { className: 'contact-links' }, [
          el('a', { className: 'contact-link', href: `mailto:${contact.email}` }, contact.email),
          el(
            'a',
            {
              className: 'contact-link',
              href: contact.linkedin,
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            actionContent('LinkedIn', '↗')
          ),
        ]),
        el('div', { className: 'contact-glow', 'aria-hidden': 'true' }),
      ]),
    ]);
  }

  function renderHomeMain(data) {
    return el('main', { id: 'main-content', tabindex: '-1' }, [
      renderHeroSection(data.hero),
      renderAboutSection(data.about),
      renderFocusSection(data.focus),
      renderContactSection(data.contact),
    ]);
  }

  function renderCertificateCard(cert, index, total) {
    const number = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    const imageClass = cert.isPortrait ? 'certificate-image is-portrait' : 'certificate-image';
    const img = el('img', {
      src: cert.image,
      alt: cert.alt,
      loading: 'lazy',
      decoding: 'async',
      draggable: 'false',
    });
    const imageFrame = el('div', { className: imageClass }, [img]);

    img.addEventListener('error', () => {
      imageFrame.classList.add('is-error');
      imageFrame.innerHTML = '';
      imageFrame.appendChild(
        el(
          'p',
          { className: 'certificate-fallback' },
          'Preview unavailable. Open the PDF certificate below.'
        )
      );
    });

    return el('article', { className: `certificate-card ${cert.theme}` }, [
      el('p', { className: 'card-number' }, number),
      imageFrame,
      el('div', { className: 'certificate-copy' }, [
        el('p', null, cert.title),
        el('span', null, cert.issuer),
      ]),
      el(
        'a',
        { href: cert.pdf, target: '_blank', rel: 'noopener noreferrer' },
        ['Open certificate ', el('b', { 'aria-hidden': 'true' }, '↗')]
      ),
    ]);
  }

  function renderAchievementsMain(data) {
    const { achievements } = data;
    const certs = Array.isArray(achievements.certificates) ? achievements.certificates : [];
    const total = certs.length;

    let galleryContent;
    if (total === 0) {
      galleryContent = el('div', { className: 'certificate-empty wrap' }, [
        el('p', null, 'No certificates are listed yet. Return home or check back later.'),
      ]);
    } else {
      const joyLine = svgEl(
        'svg',
        {
          class: 'joy-line',
          viewBox: '0 0 4200 410',
          preserveAspectRatio: 'none',
          'aria-hidden': 'true',
        },
        [svgEl('path', { d: achievements.joyLinePath })]
      );
      const cards = certs.map((cert, index) => renderCertificateCard(cert, index, total));

      galleryContent = el(
        'div',
        {
          className: 'certificate-gallery',
          tabindex: '0',
          role: 'region',
          'aria-label': achievements.galleryAriaLabel,
        },
        [joyLine].concat(cards)
      );
    }

    return el('main', { id: 'main-content', tabindex: '-1' }, [
      el('section', { className: 'achievements-hero wrap' }, [
        el('div', null, [
          el('p', { className: 'eyebrow' }, achievements.hero.eyebrow),
          el('h1', null, [
            achievements.hero.titleStart,
            el('br'),
            el('em', null, achievements.hero.titleEmphasis),
          ]),
        ]),
        el('p', { className: 'achievements-intro' }, achievements.hero.intro),
      ]),
      el('section', { className: 'certificate-section' }, [
        el('div', { className: 'gallery-title wrap' }, [
          el('p', { className: 'section-label' }, achievements.sectionLabel),
          total > 0
            ? el('p', { className: 'gallery-hint' }, [
                el('span', { 'aria-hidden': 'true' }, '←'),
                ` ${achievements.galleryHint} `,
                el('span', { 'aria-hidden': 'true' }, '→'),
              ])
            : null,
        ]),
        galleryContent,
      ]),
      el('section', { className: 'achievement-note wrap' }, [
        el('p', null, linesWithBreaks(achievements.note.lines)),
        el(
          'a',
          { className: 'button button-dark', href: achievements.note.action.href },
          actionContent(achievements.note.action.label, achievements.note.action.icon)
        ),
      ]),
    ]);
  }

  function renderSkillCategory(category, index, isFirstOpen) {
    const num = String(index + 1).padStart(2, '0');
    const panelId = `skill-panel-${category.id}`;
    const skillItems = (Array.isArray(category.skills) ? category.skills : []).map((skill) =>
      el('div', { className: 'skill-entry' }, [
        el('dt', null, skill.name),
        el('dd', null, skill.description),
      ])
    );

    const panel = el(
      'div',
      {
        className: 'skills-panel',
        id: panelId,
        hidden: !isFirstOpen,
      },
      [el('dl', { className: 'skills-grid' }, skillItems)]
    );

    return el('article', { className: isFirstOpen ? 'skills-category is-open' : 'skills-category' }, [
      el('h3', { className: 'skills-row-heading' }, [
        el(
          'button',
          {
            className: 'skills-row-toggle',
            type: 'button',
            'aria-expanded': String(Boolean(isFirstOpen)),
            'aria-controls': panelId,
          },
          [
            el('span', { className: 'skills-row-num' }, num),
            el('span', { className: 'skills-row-title' }, category.title),
            el(
              'span',
              { className: 'skills-row-count' },
              `${skillItems.length} ${skillItems.length === 1 ? 'skill' : 'skills'}`
            ),
            el(
              'span',
              { className: 'skills-row-sign', 'aria-hidden': 'true' },
              isFirstOpen ? '−' : '+'
            ),
          ]
        ),
      ]),
      panel,
    ]);
  }

  function renderAgenticPortalGlyph() {
    return svgEl(
      'svg',
      {
        className: 'agentic-portal-glyph',
        viewBox: '0 0 88 52',
        width: '88',
        height: '52',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      [
        svgEl('path', {
          class: 'glyph-wire',
          d: 'M18 26 H34 L44 13 H66 M34 26 L44 39 H66 M66 13 L73 26 L66 39',
          fill: 'none',
        }),
        svgEl('circle', { class: 'glyph-node glyph-node-entry', cx: '14', cy: '26', r: '6' }),
        svgEl('circle', { class: 'glyph-node', cx: '44', cy: '13', r: '4.5' }),
        svgEl('circle', { class: 'glyph-node', cx: '44', cy: '39', r: '4.5' }),
        svgEl('circle', { class: 'glyph-node glyph-node-out', cx: '73', cy: '26', r: '5.5' }),
      ]
    );
  }

  function renderAgenticPortal() {
    return el('section', { className: 'agentic-portal-strip wrap', 'aria-label': 'Agentic AI Lab' }, [
      el(
        'a',
        {
          className: 'agentic-portal',
          href: 'agentic-ai.html',
          id: 'agentic-portal-trigger',
        },
        [
          el('span', { className: 'agentic-portal-preview' }, [renderAgenticPortalGlyph()]),
          el('span', { className: 'agentic-portal-body' }, [
            el('span', { className: 'agentic-portal-title' }, 'Agentic AI Lab'),
          ]),
          el('span', { className: 'agentic-portal-action' }, [
            'Open ',
            el('span', { className: 'agentic-portal-arrow', 'aria-hidden': 'true' }, '→'),
          ]),
        ]
      ),
    ]);
  }

  function renderSkillsMain(skillsData) {
    const groups = Array.isArray(skillsData && skillsData.groups) ? skillsData.groups : [];
    const totalCategories = groups.reduce(
      (sum, group) => sum + (Array.isArray(group.categories) ? group.categories.length : 0),
      0
    );

    const filterButtons = (skillsData.filters || []).map((filter) => {
      let count = totalCategories;
      if (filter.id !== 'all') {
        const match = groups.find((group) => group.id === filter.id);
        count = match && Array.isArray(match.categories) ? match.categories.length : 0;
      }
      return el(
        'button',
        {
          className: filter.id === 'all' ? 'skills-filter is-active' : 'skills-filter',
          type: 'button',
          'data-filter': filter.id,
          'aria-pressed': String(filter.id === 'all'),
        },
        [`${filter.label} `, el('span', null, `(${count})`)]
      );
    });

    let openedFirst = false;
    const groupNodes = groups.map((group) => {
      const categories = Array.isArray(group.categories) ? group.categories : [];
      const rows = categories.map((category, index) => {
        const openNow = !openedFirst;
        openedFirst = true;
        return renderSkillCategory(category, index, openNow);
      });

      return el(
        'div',
        { className: 'skills-group', 'data-group-id': group.id },
        [
          el('h2', { className: 'skills-group-label' }, group.label),
          el('div', { className: 'skills-list' }, rows),
        ]
      );
    });

    const summaryItems = (skillsData.summary && skillsData.summary.items
      ? skillsData.summary.items
      : []
    ).map((item) =>
      el('div', { className: 'summary-item' }, [
        el('h3', null, item.label),
        el('p', null, item.text),
      ])
    );

    return el('main', { id: 'main-content', tabindex: '-1' }, [
      el('div', { className: 'skills-hero-band' }, [
        el('section', { className: 'skills-hero wrap' }, [
          el('div', null, [
            el('p', { className: 'eyebrow' }, skillsData.hero.eyebrow),
            el('h1', null, [
              skillsData.hero.titleStart,
              el('br'),
              el('em', null, skillsData.hero.titleEmphasis),
            ]),
          ]),
          el('p', { className: 'skills-intro' }, skillsData.hero.intro),
        ]),
        renderAgenticPortal(),
      ]),
      el('section', { className: 'skills-band', id: 'skills-inventory' }, [
        el('div', { className: 'wrap' }, [
          el('div', { className: 'skills-controls' }, [
            el('p', { className: 'section-label' }, skillsData.sectionLabel),
            el(
              'div',
              {
                className: 'skills-filters',
                role: 'group',
                'aria-label': 'Filter skill groups',
              },
              filterButtons
            ),
          ]),
          totalCategories === 0
            ? el('div', { className: 'skills-empty' }, [
                el('p', null, 'No skills are listed yet. Return home or check back later.'),
              ])
            : el('div', { className: 'skills-groups' }, groupNodes),
        ]),
      ]),
      el('section', { className: 'skills-summary wrap section' }, [
        el('p', { className: 'section-label' }, skillsData.summary.label),
        el('div', { className: 'summary-grid' }, summaryItems),
        el('p', { className: 'skills-note' }, skillsData.summary.note),
      ]),
      el('section', { className: 'achievement-note wrap' }, [
        el('p', null, linesWithBreaks(skillsData.cta.lines)),
        el(
          'a',
          { className: 'button button-dark', href: skillsData.cta.action.href },
          actionContent(skillsData.cta.action.label, '')
        ),
      ]),
    ]);
  }

  global.PORTFOLIO_COMPONENTS = {
    renderSkipLink,
    renderGrain,
    renderHeader,
    renderFooter,
    renderHomeMain,
    renderSkillsMain,
    renderAchievementsMain,
  };
})(window);
