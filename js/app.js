(function (global) {
  'use strict';

  const data = global.PORTFOLIO_DATA;
  const skillsData = global.SKILLS_DATA;
  const ui = global.PORTFOLIO_COMPONENTS;
  const appRoot = document.getElementById('app');

  let currentRoute = null;
  let sectionObserver = null;
  let cleanupGallery = null;
  let cleanupMenu = null;
  let cleanupSkills = null;
  let cleanupAgenticPortal = null;
  let transitionInFlight = false;

  function prefersReducedMotion() {
    return (
      typeof global.matchMedia === 'function' &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function parseHash(hash) {
    const raw = (hash || '').trim();
    if (raw === '#/skills' || raw === '#/skills/') {
      return { route: 'skills', section: null };
    }
    if (raw === '#/achievements' || raw === '#/achievements/') {
      return { route: 'achievements', section: null };
    }
    if (raw === '' || raw === '#' || raw === '#/' || raw === '#home') {
      return { route: 'home', section: raw === '#home' ? 'home' : null };
    }
    if (raw.startsWith('#')) {
      return { route: 'home', section: raw.slice(1) };
    }
    return { route: 'home', section: null };
  }

  function updateDocumentMeta(route) {
    const meta = data.meta[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    document.body.classList.toggle('skills-page', route === 'skills');
    document.body.classList.toggle('achievements-page', route === 'achievements');
  }

  function setupMobileMenu() {
    if (cleanupMenu) {
      cleanupMenu();
      cleanupMenu = null;
    }

    const header = document.querySelector('header.nav');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!header || !toggle || !nav) return;

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    }

    function onToggleClick() {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    }

    function onKeyDown(event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    }

    function onNavClick(event) {
      if (event.target && event.target.closest && event.target.closest('a')) {
        setOpen(false);
      }
    }

    function onDocClick(event) {
      if (
        toggle.getAttribute('aria-expanded') === 'true' &&
        !header.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function onResize() {
      if (global.innerWidth > 700 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    }

    toggle.addEventListener('click', onToggleClick);
    nav.addEventListener('click', onNavClick);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocClick);
    global.addEventListener('resize', onResize);

    cleanupMenu = function () {
      toggle.removeEventListener('click', onToggleClick);
      nav.removeEventListener('click', onNavClick);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
      global.removeEventListener('resize', onResize);
    };
  }

  function setupSectionObserver(targetSection) {
    if (sectionObserver) {
      sectionObserver.disconnect();
      sectionObserver = null;
    }

    const sections = document.querySelectorAll('.section');
    if (!sections.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') {
      sections.forEach((section) => section.classList.add('in-view'));
      return;
    }

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((section) => {
      if (targetSection && section.id === targetSection) {
        section.classList.add('in-view');
      }
      sectionObserver.observe(section);
    });
  }

  function setupGalleryInteractions() {
    if (cleanupGallery) {
      cleanupGallery();
      cleanupGallery = null;
    }

    const gallery = document.querySelector('.certificate-gallery');
    if (!gallery) return;

    let isDown = false;
    let didDrag = false;
    let startX = 0;
    let startScroll = 0;

    function onWheel(event) {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        gallery.scrollLeft += event.deltaY;
      }
    }

    function onPointerDown(event) {
      if (event.button !== 0) return;
      isDown = true;
      didDrag = false;
      startX = event.clientX;
      startScroll = gallery.scrollLeft;
    }

    // Defer pointer capture until drag threshold so card links still click cleanly.
    function onPointerMove(event) {
      if (!isDown) return;
      const deltaX = event.clientX - startX;
      if (!didDrag && Math.abs(deltaX) > 4) {
        didDrag = true;
        gallery.classList.add('is-dragging');
        gallery.setPointerCapture(event.pointerId);
      }
      if (didDrag) {
        gallery.scrollLeft = startScroll - deltaX;
      }
    }

    function onPointerEnd(event) {
      if (
        didDrag &&
        event.pointerId !== undefined &&
        gallery.hasPointerCapture(event.pointerId)
      ) {
        gallery.releasePointerCapture(event.pointerId);
      }
      isDown = false;
      gallery.classList.remove('is-dragging');
    }

    function onClickCapture(event) {
      if (didDrag && event.target.closest('a')) {
        event.preventDefault();
        didDrag = false;
      }
    }

    function onKeyDown(event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        gallery.scrollBy({ left: 340, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        gallery.scrollBy({ left: -340, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }

    gallery.addEventListener('wheel', onWheel, { passive: false });
    gallery.addEventListener('pointerdown', onPointerDown);
    gallery.addEventListener('pointermove', onPointerMove);
    gallery.addEventListener('pointerup', onPointerEnd);
    gallery.addEventListener('pointercancel', onPointerEnd);
    gallery.addEventListener('click', onClickCapture, true);
    gallery.addEventListener('keydown', onKeyDown);

    cleanupGallery = function () {
      gallery.removeEventListener('wheel', onWheel);
      gallery.removeEventListener('pointerdown', onPointerDown);
      gallery.removeEventListener('pointermove', onPointerMove);
      gallery.removeEventListener('pointerup', onPointerEnd);
      gallery.removeEventListener('pointercancel', onPointerEnd);
      gallery.removeEventListener('click', onClickCapture, true);
      gallery.removeEventListener('keydown', onKeyDown);
    };
  }

  function scrollToSection(sectionId, instant) {
    const behavior = instant || prefersReducedMotion() ? 'auto' : 'smooth';
    if (!sectionId) {
      global.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.classList.add('in-view');
      target.scrollIntoView({ behavior });
    }
  }

  function setupSkillsInteractions() {
    if (cleanupSkills) {
      cleanupSkills();
      cleanupSkills = null;
    }

    const band = document.getElementById('skills-inventory');
    if (!band) return;

    const filterButtons = Array.prototype.slice.call(band.querySelectorAll('.skills-filter'));
    const groups = Array.prototype.slice.call(band.querySelectorAll('.skills-group'));
    const toggles = Array.prototype.slice.call(band.querySelectorAll('.skills-row-toggle'));

    function onBandClick(event) {
      const target = event.target;
      if (!target || !target.closest) return;

      const filterBtn = target.closest('.skills-filter');
      if (filterBtn) {
        const chosen = filterBtn.getAttribute('data-filter');
        filterButtons.forEach((btn) => {
          const active = btn === filterBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        groups.forEach((group) => {
          const groupId = group.getAttribute('data-group-id');
          group.hidden = chosen !== 'all' && groupId !== chosen;
        });
        return;
      }

      const toggleBtn = target.closest('.skills-row-toggle');
      if (toggleBtn) {
        const category = toggleBtn.closest('.skills-category');
        const panelId = toggleBtn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const sign = toggleBtn.querySelector('.skills-row-sign');
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        const nextOpen = !isOpen;

        toggleBtn.setAttribute('aria-expanded', String(nextOpen));
        if (category) category.classList.toggle('is-open', nextOpen);
        if (panel) panel.hidden = !nextOpen;
        if (sign) sign.textContent = nextOpen ? '−' : '+';
      }
    }

    // Also attach direct listeners on minimal DOM environments without event delegation.
    band.addEventListener('click', onBandClick);
    filterButtons.forEach((btn) => {
      if (btn.getAttribute('data-filter') !== 'all') {
        btn.setAttribute('aria-pressed', 'false');
      }
    });
    toggles.forEach((btn) => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !expanded;
    });

    cleanupSkills = function () {
      band.removeEventListener('click', onBandClick);
    };
  }

  function setupAgenticReturnReveal() {
    let raw = null;
    try {
      raw = global.sessionStorage.getItem('portfolio_transition_from_agentic');
      if (raw) {
        global.sessionStorage.removeItem('portfolio_transition_from_agentic');
      }
    } catch (_) {
      raw = null;
    }
    if (!raw || prefersReducedMotion()) return;

    let info = null;
    try {
      info = JSON.parse(raw);
    } catch (_) {
      info = null;
    }
    if (!info || Date.now() - Number(info.ts || 0) > 6000) return;

    const existing = document.getElementById('agentic-return-veil');
    if (existing) existing.remove();

    const veil = document.createElement('div');
    veil.id = 'agentic-return-veil';
    veil.className = 'agentic-return-veil';
    veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.classList.add('is-clearing');
      });
    });

    global.setTimeout(() => {
      if (veil.parentNode) veil.remove();
    }, 620);
  }

  function computeOrbDiameter(originX, originY) {
    const w = global.innerWidth || 1280;
    const h = global.innerHeight || 720;
    const maxDx = Math.max(originX, w - originX);
    const maxDy = Math.max(originY, h - originY);
    return Math.ceil(Math.hypot(maxDx, maxDy) * 2.15);
  }

  function prefetchAgenticPage() {
    if (document.getElementById('prefetch-agentic-lab')) return;
    const assets = [
      { rel: 'prefetch', href: 'agentic-ai.html', as: 'document' },
      { rel: 'prefetch', href: 'agentic-ai.css', as: 'style' },
      { rel: 'prefetch', href: 'js/agentic-ai.js', as: 'script' },
    ];
    assets.forEach((asset, index) => {
      const link = document.createElement('link');
      if (index === 0) link.id = 'prefetch-agentic-lab';
      link.rel = asset.rel;
      link.href = asset.href;
      link.as = asset.as;
      document.head.appendChild(link);
    });
  }

  function triggerAgenticTransition(targetHref, originX, originY) {
    if (transitionInFlight) return;
    transitionInFlight = true;

    const safeX = Number.isFinite(originX) ? Math.round(originX) : Math.round(global.innerWidth / 2);
    const safeY = Number.isFinite(originY) ? Math.round(originY) : Math.round(global.innerHeight / 2);

    try {
      global.sessionStorage.setItem(
        'portfolio_transition_to_agentic',
        JSON.stringify({ ts: Date.now() })
      );
    } catch (_) {
      // Navigation still proceeds without session storage.
    }

    if (prefersReducedMotion()) {
      global.location.href = targetHref;
      return;
    }

    const existing = document.getElementById('agentic-transition-veil');
    if (existing) existing.remove();

    const veil = document.createElement('div');
    veil.id = 'agentic-transition-veil';
    veil.className = 'agentic-transition-veil';
    veil.style.setProperty('--origin-x', `${safeX}px`);
    veil.style.setProperty('--origin-y', `${safeY}px`);
    veil.style.setProperty('--orb-size', `${computeOrbDiameter(safeX, safeY)}px`);
    veil.setAttribute('aria-hidden', 'true');

    const limeOrb = document.createElement('div');
    limeOrb.className = 'transition-orb transition-orb-lime';

    const whiteOrb = document.createElement('div');
    whiteOrb.className = 'transition-orb transition-orb-white';

    veil.appendChild(limeOrb);
    veil.appendChild(whiteOrb);
    document.body.appendChild(veil);

    // Force initial scale(0) style commit before triggering the GPU transform transition.
    limeOrb.getBoundingClientRect();

    requestAnimationFrame(() => {
      veil.classList.add('is-active');
    });

    // Navigate only after the white orb completely covers the viewport (80ms delay + 520ms).
    global.setTimeout(() => {
      global.location.href = targetHref;
    }, 640);

    // Fallback reset in case navigation is interrupted.
    global.setTimeout(() => {
      transitionInFlight = false;
      if (veil.parentNode) veil.remove();
    }, 3500);
  }

  function setupAgenticPortal() {
    if (cleanupAgenticPortal) {
      cleanupAgenticPortal();
      cleanupAgenticPortal = null;
    }

    const trigger = document.getElementById('agentic-portal-trigger');
    if (!trigger) return;

    prefetchAgenticPage();

    function onClick(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      const rect = trigger.getBoundingClientRect();
      const hasPointer = event.detail > 0 && event.clientX > 0 && event.clientY > 0;
      const originX = hasPointer ? event.clientX : rect.left + rect.width / 2;
      const originY = hasPointer ? event.clientY : rect.top + rect.height / 2;
      triggerAgenticTransition(trigger.getAttribute('href') || 'agentic-ai.html', originX, originY);
    }

    trigger.addEventListener('click', onClick);
    cleanupAgenticPortal = function () {
      trigger.removeEventListener('click', onClick);
    };
  }

  function renderRoute(route, targetSection) {
    const fragment = document.createDocumentFragment();
    fragment.appendChild(ui.renderSkipLink());
    fragment.appendChild(ui.renderGrain());
    fragment.appendChild(ui.renderHeader(data, route));

    if (route === 'achievements') {
      fragment.appendChild(ui.renderAchievementsMain(data));
    } else if (route === 'skills') {
      fragment.appendChild(ui.renderSkillsMain(skillsData));
    } else {
      fragment.appendChild(ui.renderHomeMain(data));
    }

    fragment.appendChild(ui.renderFooter(data));

    appRoot.innerHTML = '';
    appRoot.appendChild(fragment);
    updateDocumentMeta(route);
    document.body.classList.add('motion-ready');
    currentRoute = route;

    setupMobileMenu();
    setupSectionObserver(targetSection);
    setupGalleryInteractions();
    setupSkillsInteractions();
    setupAgenticPortal();
    if (route === 'skills') {
      setupAgenticReturnReveal();
    }
  }

  function handleNavigation(isInitial) {
    const { route, section } = parseHash(global.location.hash);

    if (section === 'main-content' && currentRoute) {
      const main = document.getElementById('main-content');
      if (main) main.focus();
      return;
    }

    if (route !== currentRoute) {
      renderRoute(route, section);
      if (section) {
        requestAnimationFrame(() => scrollToSection(section, isInitial));
      } else {
        global.scrollTo(0, 0);
      }
      return;
    }

    if (route === 'home') {
      scrollToSection(section, false);
    } else {
      global.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  global.addEventListener('hashchange', () => handleNavigation(false));
  global.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      transitionInFlight = false;
      const veil = document.getElementById('agentic-transition-veil');
      if (veil) veil.remove();
    }
  });
  handleNavigation(true);
})(window);
