(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function svgEl(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        const value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        node.setAttribute(key, String(value));
      });
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function addArrowDefs(svg, idPrefix) {
    const defs = svgEl('defs', null, [
      svgEl(
        'marker',
        {
          id: `${idPrefix}-arrow-dark`,
          viewBox: '0 0 10 10',
          refX: '8.5',
          refY: '5',
          markerWidth: '6.5',
          markerHeight: '6.5',
          orient: 'auto-start-reverse',
        },
        [svgEl('path', { d: 'M1 1.5 L9 5 L1 8.5 z', fill: '#475450' })]
      ),
      svgEl(
        'marker',
        {
          id: `${idPrefix}-arrow-accent`,
          viewBox: '0 0 10 10',
          refX: '8.5',
          refY: '5',
          markerWidth: '6.5',
          markerHeight: '6.5',
          orient: 'auto-start-reverse',
        },
        [svgEl('path', { d: 'M1 1.5 L9 5 L1 8.5 z', fill: '#0f7a4d' })]
      ),
      svgEl(
        'marker',
        {
          id: `${idPrefix}-arrow-warn`,
          viewBox: '0 0 10 10',
          refX: '8.5',
          refY: '5',
          markerWidth: '6.5',
          markerHeight: '6.5',
          orient: 'auto-start-reverse',
        },
        [svgEl('path', { d: 'M1 1.5 L9 5 L1 8.5 z', fill: '#8f4700' })]
      ),
    ]);
    svg.appendChild(defs);
  }

  function makeAccessibleNode(g, label, onActivate) {
    g.setAttribute('class', 'svg-interactive-node');
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', label);
    g.addEventListener('click', onActivate);
    g.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onActivate();
      }
    });
  }

  /* -------------------------------------------------
     Entry Cross-Page Transition Choreography
     ------------------------------------------------- */
  function revealAfterReady(html) {
    let started = false;
    function startClear() {
      if (started) return;
      started = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          html.classList.add('entry-clearing');
          window.setTimeout(() => {
            html.classList.remove('entering-from-skills', 'entry-clearing');
          }, 640);
        });
      });
    }

    // Wait briefly for web fonts so the hero text does not swap mid-fade.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startClear).catch(startClear);
      window.setTimeout(startClear, 180);
    } else {
      startClear();
    }
  }

  function setupTransitions() {
    const html = document.documentElement;
    if (html.classList.contains('entering-from-skills')) {
      try {
        window.sessionStorage.removeItem('portfolio_transition_to_agentic');
      } catch (_) {}

      if (prefersReducedMotion()) {
        html.classList.remove('entering-from-skills');
      } else {
        revealAfterReady(html);
      }
    }

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        html.classList.remove('entering-from-skills', 'entry-clearing');
      }
    });
  }

  /* -------------------------------------------------
     Mobile Menu
     ------------------------------------------------- */
  function setupMobileMenu() {
    const header = document.querySelector('.lab-header');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('lab-nav');
    if (!header || !toggle || !nav) return;

    function setOpen(open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 700) setOpen(false);
    });
  }

  /* -------------------------------------------------
     Hero Atom Visualization (canvas waveforms + pause control)
     ------------------------------------------------- */
  function setupAtomHero() {
    const hero = document.getElementById('atom-hero');
    const toggleBtn = document.getElementById('atom-motion-toggle');
    if (!hero) return;
    const canvas = hero.querySelector('canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (!ctx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let frame = 0;
    let inView = true;
    let userPlaying = !motion.matches;
    let points = [];
    let seed = 81;

    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    function size() {
      w = hero.clientWidth;
      h = hero.clientHeight;
      if (!w || !h) return;
      const d = Math.min(window.devicePixelRatio || 1, 1.8);
      canvas.width = w * d;
      canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      seed = 81;
      points = Array.from({ length: 110 }, () => ({
        a: rand() * Math.PI * 2,
        r: rand(),
        p: rand() * Math.PI * 2,
        size: rand() * 1.5 + 0.4,
      }));
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.535;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.8;
      const t = motion.matches || !userPlaying ? 0 : time * 0.00009;

      for (let ring = 1; ring < 13; ring++) {
        const r = (scale * ring) / 12;
        ctx.beginPath();
        for (let j = 0; j <= 100; j++) {
          const a = (j / 100) * Math.PI * 2;
          const d =
            r *
            (1 +
              0.11 * Math.sin(a * 4 + ring * 0.65 + t * 3) +
              0.05 * Math.cos(a * 7 - t));
          const x = cx + Math.cos(a + t) * d;
          const y = cy + Math.sin(a + t) * d * 0.79;
          if (j) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = 'rgba(97,128,182,' + (ring % 3 === 0 ? 0.19 : 0.08) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const a = p.a + t * (0.3 + p.r * 0.6);
        const r = p.r * scale * 1.26;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r * 0.85;
        ctx.fillStyle = 'rgba(105,137,193,' + (0.21 + 0.2 * Math.sin(p.p + t * 8)) + ')';
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick(t) {
      draw(t);
      frame = window.requestAnimationFrame(tick);
    }

    function syncButton() {
      hero.classList.toggle('is-paused', !userPlaying || motion.matches);
      if (toggleBtn) {
        const running = userPlaying && !motion.matches;
        toggleBtn.setAttribute('aria-pressed', String(running));
        toggleBtn.textContent = running ? 'Pause motion' : 'Play motion';
      }
    }

    function update() {
      window.cancelAnimationFrame(frame);
      syncButton();
      if (inView && userPlaying && !motion.matches && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      } else {
        draw(0);
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        userPlaying = !userPlaying;
        update();
      });
    }

    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(size).observe(hero);
    } else {
      window.addEventListener('resize', size);
    }

    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        update();
      }).observe(hero);
    }

    motion.addEventListener('change', () => {
      userPlaying = !motion.matches;
      update();
    });
    document.addEventListener('visibilitychange', update);

    size();
    update();
  }

  /* -------------------------------------------------
     Signal Overview Diagram (moved below hero)
     ------------------------------------------------- */
  function setupHeroDiagram() {
    const svg = document.getElementById('hero-signal-svg');
    const toggleBtn = document.getElementById('hero-motion-toggle');
    if (!svg) return;

    addArrowDefs(svg, 'hero');

    const nodes = [
      { x: 24, y: 42, w: 112, h: 48, title: 'Input', sub: 'User goal', fill: '#f5f7f6', stroke: '#b4c2bc' },
      { x: 162, y: 42, w: 112, h: 48, title: 'Plan', sub: 'Break down', fill: '#0e1311', stroke: '#0e1311', inverse: true },
      { x: 298, y: 42, w: 100, h: 48, title: 'Act', sub: 'Tool / RAG', fill: '#e6f4ed', stroke: '#0f7a4d' },
      { x: 224, y: 158, w: 128, h: 50, title: 'Observe', sub: 'Check result', fill: '#ffffff', stroke: '#0f7a4d' },
      { x: 34, y: 158, w: 132, h: 50, title: 'Respond', sub: 'Grounded answer', fill: '#e6f4ed', stroke: '#0f7a4d' },
    ];

    const edges = [
      { d: 'M136 66 H158', accent: true },
      { d: 'M274 66 H294', accent: true },
      { d: 'M348 90 V132 C348 144 338 148 326 148 H288 V154', accent: true },
      { d: 'M224 183 H170', accent: true },
      { d: 'M262 158 C262 126 218 126 218 94', dashed: true, warn: true },
    ];

    edges.forEach((edge) => {
      svg.appendChild(
        svgEl('path', {
          d: edge.d,
          fill: 'none',
          stroke: edge.warn ? '#8f4700' : '#0f7a4d',
          'stroke-width': edge.dashed ? '1.6' : '2',
          class: edge.dashed ? '' : 'edge-animated',
          'stroke-dasharray': edge.dashed ? '4 4' : null,
          'marker-end': edge.warn ? 'url(#hero-arrow-warn)' : 'url(#hero-arrow-accent)',
        })
      );
    });

    svg.appendChild(
      svgEl(
        'text',
        { x: 146, y: 128, 'text-anchor': 'middle', class: 'svg-sub svg-label-halo', fill: '#8f4700' },
        'Retry if incomplete'
      )
    );

    svg.appendChild(
      svgEl('text', { x: 24, y: 256, class: 'svg-label' }, 'CORE DIFFERENCE: VERIFY + ITERATE BEFORE REPLYING')
    );
    svg.appendChild(
      svgEl('line', { x1: 24, y1: 238, x2: 396, y2: 238, stroke: '#d6deda', 'stroke-width': '1' })
    );

    nodes.forEach((n) => {
      svg.appendChild(
        svgEl('g', null, [
          svgEl('rect', {
            x: n.x,
            y: n.y,
            width: n.w,
            height: n.h,
            rx: 7,
            fill: n.fill,
            stroke: n.stroke,
            'stroke-width': '1.6',
          }),
          svgEl(
            'text',
            {
              x: n.x + n.w / 2,
              y: n.y + 21,
              'text-anchor': 'middle',
              class: n.inverse ? 'svg-title svg-title-inverse' : 'svg-title',
            },
            n.title
          ),
          svgEl(
            'text',
            {
              x: n.x + n.w / 2,
              y: n.y + 37,
              'text-anchor': 'middle',
              class: n.inverse ? 'svg-sub svg-sub-inverse' : 'svg-sub',
            },
            n.sub
          ),
        ])
      );
    });

    let playing = !prefersReducedMotion();
    if (toggleBtn) {
      function sync() {
        svg.classList.toggle('is-paused', !playing);
        toggleBtn.setAttribute('aria-pressed', String(playing));
        toggleBtn.textContent = playing ? 'Pause flow' : 'Play flow';
      }
      sync();
      toggleBtn.addEventListener('click', () => {
        playing = !playing;
        sync();
      });
    }
  }

  /* -------------------------------------------------
     Diagram 01: Interactive Agentic Execution Loop
     ------------------------------------------------- */
  function setupLoopDiagram() {
    const svg = document.getElementById('loop-svg');
    if (!svg) return;

    const stages = [
      {
        id: 'perceive',
        code: '01 / PERCEIVE',
        title: 'Perceive input and goal',
        angle: -90,
        short: 'Perceive',
        summary:
          'Capture the raw request, attached documents, and runtime constraints before deciding any tool call.',
        input: 'User request: "Summarize report.pdf and draft follow-up SQL queries."',
        op: 'Normalize intent, check file references, and load system guardrails.',
        out: 'Structured goal object with required deliverables and read-only constraints.',
        risk: 'Ambiguous instructions cause wasted steps downstream.',
      },
      {
        id: 'plan',
        code: '02 / REASON & PLAN',
        title: 'Decompose into steps',
        angle: -30,
        short: 'Plan',
        summary:
          'Break the goal into ordered sub-tasks and decide whether retrieval, code, or database inspection is needed first.',
        input: 'Structured goal plus active session context (and retry feedback if looping).',
        op: 'Sequence actions: retrieve report chunks -> extract KPIs -> inspect SQL schema -> draft queries.',
        out: 'Explicit step plan with expected evidence for each step.',
        risk: 'Skipping schema inspection produces plausible but invalid SQL column names.',
      },
      {
        id: 'select',
        code: '03 / SELECT TOOL',
        title: 'Pick tool and arguments',
        angle: 30,
        short: 'Select Tool',
        summary:
          'Map the next planned sub-task to a typed tool interface instead of guessing facts from model weights.',
        input: 'Current plan step and available tool schemas.',
        op: 'Emit JSON arguments for ChromaDB retriever and read-only MySQL schema lookup.',
        out: 'Validated tool call payload matching strict parameter types.',
        risk: 'Malformed arguments or choosing a broad search when an exact SQL query fits better.',
      },
      {
        id: 'execute',
        code: '04 / EXECUTE ACTION',
        title: 'Run tool in sandbox',
        angle: 90,
        short: 'Execute',
        summary:
          'Run the external call through FastAPI/Python orchestration with timeouts, validation, and read/write permissions.',
        input: 'Validated tool call payload.',
        op: 'Fetch top-k passages from ChromaDB and inspect table columns from MySQL.',
        out: 'Raw observations: cited text chunks plus actual column definitions.',
        risk: 'Silent errors, stale documents, or oversized tool outputs crowding context.',
      },
      {
        id: 'evaluate',
        code: '05 / EVALUATE OUTPUT',
        title: 'Verify against criteria',
        angle: 150,
        short: 'Evaluate',
        summary:
          'Check whether the observations actually support every claim and whether generated queries reference real columns.',
        input: 'Draft summary, draft SQL, and raw retrieved observations.',
        op: 'Run citation check and schema dry-run. Trigger retry branch if a column or source is missing.',
        out: 'Pass verdict (proceed to answer) or targeted critique (return to Plan).',
        risk: 'Skipping verification lets confident hallucinations pass as final answers.',
      },
      {
        id: 'respond',
        code: '06 / FINAL ANSWER',
        title: 'Return grounded output',
        angle: 210,
        short: 'Respond',
        summary:
          'Package the verified findings clearly, include source references, and log useful session state for follow-ups.',
        input: 'Verified summary, validated SQL, and source passage IDs.',
        op: 'Format final response and persist episode metadata for future turns.',
        out: 'Concise report summary with referenced chunks and ready-to-review SQL.',
        risk: 'Over-long responses hiding uncertainty or omitting which source backed each fact.',
      },
    ];

    const cx = 280;
    const cy = 230;
    const r = 152;
    let activeIndex = 0;
    let retryActive = false;
    let playTimer = null;

    const codeEl = document.getElementById('loop-stage-code');
    const titleEl = document.getElementById('loop-stage-title');
    const summaryEl = document.getElementById('loop-stage-summary');
    const inputEl = document.getElementById('loop-stage-input');
    const opEl = document.getElementById('loop-stage-op');
    const outEl = document.getElementById('loop-stage-out');
    const riskEl = document.getElementById('loop-stage-risk');
    const stepBtn = document.getElementById('loop-step-btn');
    const playBtn = document.getElementById('loop-play-btn');
    const retryBtn = document.getElementById('loop-retry-btn');
    const resetBtn = document.getElementById('loop-reset-btn');

    function polar(angleDeg, radius) {
      const rad = (angleDeg * Math.PI) / 180;
      return { x: cx + Math.cos(rad) * radius, y: cy + Math.sin(rad) * radius };
    }

    function updateInspector() {
      const stage = stages[activeIndex];
      const showingRetry = retryActive && stage.id === 'evaluate';
      codeEl.textContent = showingRetry ? 'RETRY BRANCH · 05 -> 02' : stage.code;
      codeEl.classList.toggle('is-retry', showingRetry);
      titleEl.textContent = showingRetry ? 'Self-correction triggered' : stage.title;
      summaryEl.textContent = showingRetry
        ? 'Dry-run check caught a column mismatch (revenue_q4 vs. q4_revenue). Instead of guessing, execution loops back to Plan with the exact error string.'
        : stage.summary;
      inputEl.textContent = stage.input;
      opEl.textContent = showingRetry
        ? 'Attach error message from evaluator and instruct planner to re-read schema metadata.'
        : stage.op;
      outEl.textContent = showingRetry
        ? 'Revised step plan targeting the verified column name.'
        : stage.out;
      riskEl.textContent = stage.risk;
    }

    function renderLoop() {
      svg.innerHTML = '';
      addArrowDefs(svg, 'loop');

      // Subtle guide ring
      svg.appendChild(
        svgEl('circle', {
          cx,
          cy,
          r,
          fill: 'none',
          stroke: '#d6deda',
          'stroke-width': '1.5',
        })
      );

      // Center core status
      svg.appendChild(
        svgEl('circle', {
          cx,
          cy,
          r: 68,
          fill: retryActive ? '#fff4e5' : '#f5f7f6',
          stroke: retryActive ? '#e4ba82' : '#d6deda',
          'stroke-width': '1.5',
        })
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: cx,
            y: cy - 10,
            'text-anchor': 'middle',
            class: 'svg-label-accent',
            fill: retryActive ? '#8f4700' : '#0f7a4d',
          },
          retryActive ? 'RETRY PATH' : 'STEP ' + String(activeIndex + 1).padStart(2, '0')
        )
      );
      svg.appendChild(
        svgEl(
          'text',
          { x: cx, y: cy + 12, 'text-anchor': 'middle', class: 'svg-title' },
          retryActive ? '05 → 02 Loop' : stages[activeIndex].short
        )
      );
      svg.appendChild(
        svgEl(
          'text',
          { x: cx, y: cy + 30, 'text-anchor': 'middle', class: 'svg-sub' },
          retryActive ? 'Verify failed' : 'Active state'
        )
      );

      // Sequential arc arrows around the ring
      stages.forEach((stage, idx) => {
        const nextIdx = (idx + 1) % stages.length;
        const start = polar(stage.angle + 22, r);
        const end = polar(stages[nextIdx].angle - 22, r);
        const isCurrentEdge = !retryActive && idx === activeIndex;
        const pathD = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 0 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
        svg.appendChild(
          svgEl('path', {
            d: pathD,
            fill: 'none',
            stroke: isCurrentEdge ? '#0f7a4d' : '#b4c2bc',
            'stroke-width': isCurrentEdge ? '2.5' : '1.5',
            class: isCurrentEdge && !prefersReducedMotion() ? 'edge-animated' : null,
            'marker-end': isCurrentEdge ? 'url(#loop-arrow-accent)' : 'url(#loop-arrow-dark)',
          })
        );
      });

      // Retry chord: Evaluate (index 4) -> Plan (index 1)
      const evalPos = polar(stages[4].angle, r - 48);
      const planPos = polar(stages[1].angle, r - 48);
      const chordD = `M ${evalPos.x.toFixed(1)} ${evalPos.y.toFixed(1)} Q ${cx} ${cy - 76} ${planPos.x.toFixed(1)} ${planPos.y.toFixed(1)}`;
      svg.appendChild(
        svgEl('path', {
          d: chordD,
          fill: 'none',
          stroke: retryActive ? '#8f4700' : '#c6cfcb',
          'stroke-width': retryActive ? '2.4' : '1.4',
          'stroke-dasharray': '5 5',
          'marker-end': retryActive ? 'url(#loop-arrow-warn)' : 'url(#loop-arrow-dark)',
        })
      );
      svg.appendChild(
        svgEl(
          'text',
          {
            x: cx,
            y: cy - 102,
            'text-anchor': 'middle',
            class: 'svg-sub svg-label-halo',
            fill: retryActive ? '#8f4700' : '#65736d',
          },
          retryActive ? 'Feedback sent back to Plan' : 'Retry on check failure'
        )
      );

      // Nodes
      stages.forEach((stage, idx) => {
        const pos = polar(stage.angle, r);
        const isActive = idx === activeIndex;
        const isRetryEndpoint = retryActive && (idx === 4 || idx === 1);
        const fill = isRetryEndpoint
          ? '#fff4e5'
          : isActive
            ? '#0e1311'
            : '#ffffff';
        const stroke = isRetryEndpoint
          ? '#8f4700'
          : isActive
            ? '#0e1311'
            : '#9fb0a8';

        const g = svgEl('g', null, [
          svgEl('rect', {
            class: 'node-focus-ring',
            x: pos.x - 62,
            y: pos.y - 31,
            width: 124,
            height: 62,
            rx: 10,
          }),
          svgEl('rect', {
            x: pos.x - 58,
            y: pos.y - 27,
            width: 116,
            height: 54,
            rx: 8,
            fill,
            stroke,
            'stroke-width': isActive || isRetryEndpoint ? '2' : '1.5',
          }),
          svgEl(
            'text',
            {
              x: pos.x,
              y: pos.y - 6,
              'text-anchor': 'middle',
              class: isActive && !isRetryEndpoint ? 'svg-sub svg-sub-inverse' : 'svg-sub',
            },
            '0' + (idx + 1)
          ),
          svgEl(
            'text',
            {
              x: pos.x,
              y: pos.y + 13,
              'text-anchor': 'middle',
              class: isActive && !isRetryEndpoint ? 'svg-title svg-title-inverse' : 'svg-title',
            },
            stage.short
          ),
        ]);

        makeAccessibleNode(g, `${stage.code}: ${stage.title}`, () => {
          stopPlay();
          activeIndex = idx;
          if (idx !== 4 && idx !== 1) retryActive = false;
          syncRetryButton();
          renderLoop();
          updateInspector();
        });
        svg.appendChild(g);
      });
    }

    function syncRetryButton() {
      retryBtn.setAttribute('aria-pressed', String(retryActive));
      retryBtn.textContent = retryActive ? 'Exit retry branch' : 'Simulate retry branch';
    }

    function stopPlay() {
      if (playTimer) {
        window.clearInterval(playTimer);
        playTimer = null;
      }
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = 'Auto-play';
    }

    stepBtn.addEventListener('click', () => {
      stopPlay();
      if (retryActive && activeIndex === 4) {
        activeIndex = 1;
        retryActive = false;
        syncRetryButton();
      } else {
        activeIndex = (activeIndex + 1) % stages.length;
      }
      renderLoop();
      updateInspector();
    });

    playBtn.addEventListener('click', () => {
      if (playTimer) {
        stopPlay();
        return;
      }
      retryActive = false;
      syncRetryButton();
      playBtn.setAttribute('aria-pressed', 'true');
      playBtn.textContent = 'Pause trace';
      playTimer = window.setInterval(() => {
        activeIndex = (activeIndex + 1) % stages.length;
        renderLoop();
        updateInspector();
      }, 1700);
    });

    retryBtn.addEventListener('click', () => {
      stopPlay();
      retryActive = !retryActive;
      if (retryActive) activeIndex = 4;
      syncRetryButton();
      renderLoop();
      updateInspector();
    });

    resetBtn.addEventListener('click', () => {
      stopPlay();
      activeIndex = 0;
      retryActive = false;
      syncRetryButton();
      renderLoop();
      updateInspector();
    });

    renderLoop();
    updateInspector();
  }

  /* -------------------------------------------------
     Diagram 02: Dual-Lane RAG Pipeline
     ------------------------------------------------- */
  function setupRagDiagram() {
    const svg = document.getElementById('rag-svg');
    if (!svg) return;

    const laneLabelEl = document.getElementById('rag-detail-lane');
    const titleEl = document.getElementById('rag-detail-title');
    const descEl = document.getElementById('rag-detail-desc');
    const tagsEl = document.getElementById('rag-detail-tags');
    const modeButtons = document.querySelectorAll('[data-rag-mode]');

    const items = [
      {
        id: 'docs',
        lane: 'ingest',
        x: 34,
        y: 66,
        w: 158,
        h: 64,
        title: 'Source Docs',
        sub: 'PDF / DOCX / Excel',
        desc: 'Raw files are ingested from local folders, parsed into clean text, and tagged with metadata like filename and page number so citations remain traceable.',
        tags: ['Document Intelligence', 'Data Ingestion'],
      },
      {
        id: 'chunk',
        lane: 'ingest',
        x: 232,
        y: 66,
        w: 154,
        h: 64,
        title: 'Chunking',
        sub: 'Split with overlap',
        desc: 'Long documents are divided into smaller coherent passages with slight overlap so headings and sentence boundaries are not severed mid-idea.',
        tags: ['Preprocessing', 'Context Sizing'],
      },
      {
        id: 'embed-doc',
        lane: 'ingest',
        x: 426,
        y: 66,
        w: 170,
        h: 64,
        title: 'Embedding Model',
        sub: 'Sentence Transformers',
        desc: 'Each text chunk is mapped into a dense numerical vector capturing semantic meaning rather than relying on exact keyword overlap.',
        tags: ['Sentence Transformers', 'Vector Embeddings'],
      },
      {
        id: 'vectordb',
        lane: 'shared',
        x: 642,
        y: 62,
        w: 196,
        h: 72,
        title: 'ChromaDB',
        sub: 'Persistent vector store',
        desc: 'Stores chunk embeddings alongside raw text and source metadata on disk, bridging the offline ingestion pipeline and live query retrieval.',
        tags: ['ChromaDB', 'Vector Databases', 'Persistent Storage'],
      },
      {
        id: 'query',
        lane: 'query',
        x: 34,
        y: 236,
        w: 158,
        h: 64,
        title: 'User Query',
        sub: 'Text or Speech-to-Text',
        desc: 'Questions arrive either as typed prompts or transcribed voice input before entering the semantic lookup pipeline.',
        tags: ['Speech-to-Text', 'Google Speech Recognition'],
      },
      {
        id: 'embed-q',
        lane: 'query',
        x: 232,
        y: 236,
        w: 154,
        h: 64,
        title: 'Query Vector',
        sub: 'Same embedding space',
        desc: 'The incoming question is encoded with the exact same embedding model used during ingestion so cosine similarity comparisons stay meaningful.',
        tags: ['Vector Embeddings', 'Semantic Search'],
      },
      {
        id: 'retrieve',
        lane: 'query',
        x: 426,
        y: 236,
        w: 170,
        h: 64,
        title: 'Similarity Search',
        sub: 'Top-k ranked chunks',
        desc: 'Compares the query vector against indexed embeddings in ChromaDB and pulls back the closest relevant passages plus source metadata.',
        tags: ['RAG', 'Top-k Retrieval'],
      },
      {
        id: 'prompt',
        lane: 'query',
        x: 642,
        y: 236,
        w: 162,
        h: 64,
        title: 'Prompt Assembly',
        sub: 'Context + instructions',
        desc: 'Packs the retrieved passages, explicit grounding rules, and the user question into a clean structured prompt template.',
        tags: ['Prompt Engineering', 'Context Window'],
      },
      {
        id: 'llm',
        lane: 'query',
        x: 844,
        y: 236,
        w: 162,
        h: 64,
        title: 'LLM Generation',
        sub: 'Ollama / Groq / Router',
        desc: 'Generates the final grounded answer from the assembled evidence, using either local open-source models or fast API inference.',
        tags: ['Ollama', 'Qwen Models', 'Groq API', 'OpenRouter'],
      },
    ];

    let activeMode = 'all';
    let selectedId = 'vectordb';

    function updateDetail() {
      const item = items.find((i) => i.id === selectedId) || items[3];
      laneLabelEl.textContent =
        item.lane === 'ingest'
          ? 'OFFLINE INGESTION COMPONENT'
          : item.lane === 'query'
            ? 'ONLINE QUERY COMPONENT'
            : 'SHARED STORAGE BRIDGE';
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      tagsEl.innerHTML = '';
      item.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'detail-tag';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }

    function laneOpacity(lane) {
      if (activeMode === 'all' || lane === 'shared') return '1';
      return activeMode === lane ? '1' : '0.28';
    }

    function renderRag() {
      svg.innerHTML = '';
      addArrowDefs(svg, 'rag');

      // Lane backgrounds
      svg.appendChild(
        svgEl('rect', {
          x: 16,
          y: 26,
          width: 842,
          height: 128,
          rx: 10,
          fill: '#f5f7f6',
          stroke: '#d6deda',
          opacity: laneOpacity('ingest'),
        })
      );
      svg.appendChild(
        svgEl(
          'text',
          { x: 34, y: 48, class: 'svg-label-accent', opacity: laneOpacity('ingest') },
          'LANE A · OFFLINE INGESTION (RUN WHEN DOCUMENTS CHANGE)'
        )
      );

      svg.appendChild(
        svgEl('rect', {
          x: 16,
          y: 196,
          width: 1008,
          height: 128,
          rx: 10,
          fill: '#ffffff',
          stroke: '#d6deda',
          opacity: laneOpacity('query'),
        })
      );
      svg.appendChild(
        svgEl(
          'text',
          { x: 34, y: 218, class: 'svg-label-accent', opacity: laneOpacity('query') },
          'LANE B · ONLINE QUERY (RUN ON EACH USER QUESTION)'
        )
      );

      // Horizontal connectors
      const ingestEdges = ['M192 98 H228', 'M386 98 H422', 'M596 98 H638'];
      ingestEdges.forEach((d) => {
        svg.appendChild(
          svgEl('path', {
            d,
            fill: 'none',
            stroke: '#0f7a4d',
            'stroke-width': '2',
            opacity: laneOpacity('ingest'),
            'marker-end': 'url(#rag-arrow-accent)',
          })
        );
      });

      const queryEdges = ['M192 268 H228', 'M386 268 H422', 'M596 268 H638', 'M804 268 H840'];
      queryEdges.forEach((d) => {
        svg.appendChild(
          svgEl('path', {
            d,
            fill: 'none',
            stroke: '#0f7a4d',
            'stroke-width': '2',
            opacity: laneOpacity('query'),
            'marker-end': 'url(#rag-arrow-accent)',
          })
        );
      });

      // Vertical retrieval bridge between ChromaDB and Similarity Search
      svg.appendChild(
        svgEl('path', {
          d: 'M712 134 V172 C712 180 704 184 694 184 H522 C514 184 510 188 510 198 V232',
          fill: 'none',
          stroke: '#0f7a4d',
          'stroke-width': '2',
          'stroke-dasharray': '5 5',
          class: activeMode !== 'ingest' && !prefersReducedMotion() ? 'edge-animated' : null,
          'marker-end': 'url(#rag-arrow-accent)',
        })
      );
      svg.appendChild(
        svgEl(
          'text',
          { x: 604, y: 175, 'text-anchor': 'middle', class: 'svg-sub svg-label-halo', fill: '#0f7a4d' },
          'Fetch matching chunks'
        )
      );

      // Output note
      svg.appendChild(
        svgEl('text', { x: 34, y: 350, class: 'svg-sub' }, 'Tip: click any block above to inspect its role and related tools.')
      );

      items.forEach((item) => {
        const isSelected = item.id === selectedId;
        const isShared = item.lane === 'shared';
        const fill = isSelected
          ? '#0e1311'
          : isShared
            ? '#e6f4ed'
            : '#ffffff';
        const stroke = isSelected
          ? '#0e1311'
          : isShared
            ? '#0f7a4d'
            : '#9fb0a8';

        const g = svgEl('g', { opacity: laneOpacity(item.lane) }, [
          svgEl('rect', {
            class: 'node-focus-ring',
            x: item.x - 4,
            y: item.y - 4,
            width: item.w + 8,
            height: item.h + 8,
            rx: 10,
          }),
          svgEl('rect', {
            x: item.x,
            y: item.y,
            width: item.w,
            height: item.h,
            rx: 8,
            fill,
            stroke,
            'stroke-width': isSelected || isShared ? '2' : '1.4',
          }),
          svgEl(
            'text',
            {
              x: item.x + item.w / 2,
              y: item.y + 27,
              'text-anchor': 'middle',
              class: isSelected ? 'svg-title svg-title-inverse' : 'svg-title',
            },
            item.title
          ),
          svgEl(
            'text',
            {
              x: item.x + item.w / 2,
              y: item.y + 46,
              'text-anchor': 'middle',
              class: isSelected ? 'svg-sub svg-sub-inverse' : 'svg-sub',
            },
            item.sub
          ),
        ]);

        makeAccessibleNode(g, `${item.title}: ${item.sub}`, () => {
          selectedId = item.id;
          renderRag();
          updateDetail();
        });
        svg.appendChild(g);
      });
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode = btn.getAttribute('data-rag-mode');
        modeButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderRag();
      });
    });

    renderRag();
    updateDetail();
  }

  /* -------------------------------------------------
     Diagram 03: Orchestration Topology Switcher
     ------------------------------------------------- */
  function setupTopologyDiagram() {
    const svg = document.getElementById('topo-svg');
    const panel = document.getElementById('topo-panel');
    const tabs = document.querySelectorAll('.topo-tab');
    const titleEl = document.getElementById('topo-title');
    const summaryEl = document.getElementById('topo-summary');
    const bestEl = document.getElementById('topo-best');
    const tradeEl = document.getElementById('topo-tradeoff');
    const avoidEl = document.getElementById('topo-avoid');
    if (!svg) return;

    const specs = {
      react: {
        title: 'Single ReAct Agent',
        summary:
          'One central model reasons step by step and calls tools directly on spokes, returning to the same loop until ready to answer.',
        best: 'Focused apps with 2 to 5 clear tools, such as local document Q&A or simple SQL assistants.',
        tradeoff: 'Simple to debug and trace, but long prompts degrade focus when too many tools compete.',
        avoid: 'Large multi-domain workflows requiring isolated permissions or parallel sub-tasks.',
      },
      router: {
        title: 'Router / Supervisor Pattern',
        summary:
          'A lightweight triage agent classifies each task and dispatches it to specialized workers with narrower tool sets and clearer prompts.',
        best: 'Distinct task types such as document research, relational SQL reporting, and draft writing.',
        tradeoff: 'Cleaner separation of prompts and tools, at the cost of extra routing hops and latency.',
        avoid: 'Straightforward single-step requests where direct tool calling already succeeds reliably.',
      },
      evaluator: {
        title: 'Evaluator-Optimizer Loop',
        summary:
          'One agent drafts the artifact while a separate checker tests it against concrete rules, SQL schemas, or rubrics and requests targeted fixes.',
        best: 'Code generation, structured JSON outputs, or analytical summaries where verification rules are explicit.',
        tradeoff: 'Improves output reliability on hard checks, while increasing token use on revision rounds.',
        avoid: 'Open-ended creative chat where no clear pass/fail rubric exists.',
      },
    };

    function drawBox(x, y, w, h, title, sub, style) {
      const fill =
        style === 'dark'
          ? '#0e1311'
          : style === 'accent'
            ? '#e6f4ed'
            : style === 'warn'
              ? '#fff4e5'
              : '#ffffff';
      const stroke =
        style === 'dark'
          ? '#0e1311'
          : style === 'accent'
            ? '#0f7a4d'
            : style === 'warn'
              ? '#8f4700'
              : '#9fb0a8';
      const inv = style === 'dark';

      return svgEl('g', null, [
        svgEl('rect', { x, y, width: w, height: h, rx: 8, fill, stroke, 'stroke-width': '1.8' }),
        svgEl(
          'text',
          {
            x: x + w / 2,
            y: y + h / 2 - 4,
            'text-anchor': 'middle',
            class: inv ? 'svg-title svg-title-inverse' : 'svg-title',
          },
          title
        ),
        svgEl(
          'text',
          {
            x: x + w / 2,
            y: y + h / 2 + 14,
            'text-anchor': 'middle',
            class: inv ? 'svg-sub svg-sub-inverse' : 'svg-sub',
          },
          sub
        ),
      ]);
    }

    function drawEdge(d, accent, dashed, warn) {
      return svgEl('path', {
        d,
        fill: 'none',
        stroke: warn ? '#8f4700' : accent ? '#0f7a4d' : '#73827c',
        'stroke-width': accent || warn ? '2' : '1.6',
        'stroke-dasharray': dashed ? '5 5' : null,
        class: accent && !dashed && !prefersReducedMotion() ? 'edge-animated' : null,
        'marker-end': warn
          ? 'url(#topo-arrow-warn)'
          : accent
            ? 'url(#topo-arrow-accent)'
            : 'url(#topo-arrow-dark)',
      });
    }

    function renderTopo(key) {
      const s = specs[key];
      titleEl.textContent = s.title;
      summaryEl.textContent = s.summary;
      bestEl.textContent = s.best;
      tradeEl.textContent = s.tradeoff;
      avoidEl.textContent = s.avoid;
      panel.setAttribute('aria-labelledby', `tab-${key}`);

      svg.innerHTML = '';
      addArrowDefs(svg, 'topo');

      if (key === 'react') {
        svg.appendChild(drawEdge('M146 180 H258', true));
        svg.appendChild(drawEdge('M434 156 C500 156 496 76 544 76', false));
        svg.appendChild(drawEdge('M434 180 H544', false));
        svg.appendChild(drawEdge('M434 204 C500 204 496 284 544 284', false));
        svg.appendChild(drawEdge('M346 218 V276 C346 300 296 300 296 222', true, true));

        svg.appendChild(drawBox(24, 150, 122, 60, 'User Task', 'Goal + constraints', 'plain'));
        svg.appendChild(drawBox(262, 144, 172, 72, 'ReAct Agent', 'Single control loop', 'dark'));
        svg.appendChild(drawBox(548, 46, 178, 60, 'ChromaDB RAG', 'Document lookup', 'accent'));
        svg.appendChild(drawBox(548, 150, 178, 60, 'MySQL Tool', 'Read-only SQL', 'accent'));
        svg.appendChild(drawBox(548, 254, 178, 60, 'Python Exec', 'Data transforms', 'accent'));
        svg.appendChild(
          svgEl('text', { x: 320, y: 318, 'text-anchor': 'middle', class: 'svg-sub' }, 'Observe & repeat until done')
        );
      } else if (key === 'router') {
        svg.appendChild(drawEdge('M140 180 H208', true));
        svg.appendChild(drawEdge('M352 156 C410 156 404 72 454 72', true));
        svg.appendChild(drawEdge('M352 180 H454', true));
        svg.appendChild(drawEdge('M352 204 C410 204 404 288 454 288', true));
        svg.appendChild(drawEdge('M618 72 C658 72 652 156 676 156', false));
        svg.appendChild(drawEdge('M618 180 H676', false));
        svg.appendChild(drawEdge('M618 288 C658 288 652 204 676 204', false));

        svg.appendChild(drawBox(18, 150, 122, 60, 'Request', 'Incoming prompt', 'plain'));
        svg.appendChild(drawBox(212, 144, 140, 72, 'Supervisor', 'Route & merge', 'dark'));
        svg.appendChild(drawBox(458, 42, 160, 60, 'Research Agent', 'RAG + sources', 'accent'));
        svg.appendChild(drawBox(458, 150, 160, 60, 'Data Agent', 'SQL + Pandas', 'accent'));
        svg.appendChild(drawBox(458, 258, 160, 60, 'Writer Agent', 'Draft + format', 'accent'));
        svg.appendChild(drawBox(680, 146, 62, 68, 'Out', 'Final', 'plain'));
      } else {
        svg.appendChild(drawEdge('M148 156 H224', true));
        svg.appendChild(drawEdge('M388 156 H464', true));
        svg.appendChild(drawEdge('M628 156 H658', true));
        svg.appendChild(drawEdge('M546 196 C546 286 306 286 306 198', false, true, true));

        svg.appendChild(drawBox(20, 126, 128, 60, 'Task Spec', 'Goal + rubric', 'plain'));
        svg.appendChild(drawBox(228, 122, 160, 68, 'Generator', 'Drafts answer / SQL', 'dark'));
        svg.appendChild(drawBox(468, 122, 160, 68, 'Evaluator', 'Tests rules & schema', 'warn'));
        svg.appendChild(drawBox(662, 126, 80, 60, 'Pass', 'Return', 'accent'));

        svg.appendChild(
          svgEl(
            'text',
            { x: 426, y: 294, 'text-anchor': 'middle', class: 'svg-sub', fill: '#8f4700' },
            'Fail: send concrete critique back to Generator'
          )
        );
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-topo');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderTopo(key);
      });
    });

    renderTopo('react');
  }

  /* -------------------------------------------------
     Diagram 04: Memory Horizons & Context Budget
     ------------------------------------------------- */
  function setupMemoryDiagram() {
    const svg = document.getElementById('memory-svg');
    const opButtons = document.querySelectorAll('[data-mem-op]');
    const scenarioButtons = document.querySelectorAll('[data-scenario]');
    const barEl = document.getElementById('budget-bar');
    const legendEl = document.getElementById('budget-legend');
    if (!svg) return;

    const layers = [
      {
        y: 36,
        h: 58,
        title: 'Working Memory (Context Window)',
        sub: 'System rules, active prompt, latest tool output',
        badge: 'EPHEMERAL',
        fill: '#0e1311',
        stroke: '#0e1311',
        inv: true,
      },
      {
        y: 118,
        h: 58,
        title: 'Episodic Memory (Session Logs)',
        sub: 'Prior turns, executed actions, error trace history',
        badge: 'SHORT-TERM',
        fill: '#f5f7f6',
        stroke: '#b4c2bc',
      },
      {
        y: 200,
        h: 58,
        title: 'Semantic Memory (ChromaDB)',
        sub: 'Embedded document chunks retrieved by similarity',
        badge: 'PERSISTENT',
        fill: '#e6f4ed',
        stroke: '#0f7a4d',
      },
      {
        y: 282,
        h: 58,
        title: 'Structured Memory (MySQL)',
        sub: 'Exact relational records, schemas, deterministic SQL',
        badge: 'PERSISTENT',
        fill: '#e6f4ed',
        stroke: '#0f7a4d',
      },
    ];

    const scenarios = {
      qa: [
        { label: 'System rules', pct: 25, color: '#0e1311' },
        { label: 'Conversation turns', pct: 35, color: '#0f7a4d' },
        { label: 'Retrieved context', pct: 10, color: '#78b89b' },
        { label: 'Response headroom', pct: 30, color: '#dce4e0' },
      ],
      rag: [
        { label: 'System rules', pct: 18, color: '#0e1311' },
        { label: 'Conversation turns', pct: 14, color: '#0f7a4d' },
        { label: 'Retrieved context', pct: 48, color: '#78b89b' },
        { label: 'Response headroom', pct: 20, color: '#dce4e0' },
      ],
      tools: [
        { label: 'System & tool schemas', pct: 26, color: '#0e1311' },
        { label: 'Tool observations', pct: 42, color: '#8f4700' },
        { label: 'Retrieved context', pct: 12, color: '#78b89b' },
        { label: 'Response headroom', pct: 20, color: '#dce4e0' },
      ],
    };

    let activeOp = 'all';

    function opOpacity(op) {
      return activeOp === 'all' || activeOp === op ? '1' : '0.18';
    }

    function renderMemory() {
      svg.innerHTML = '';
      addArrowDefs(svg, 'mem');

      layers.forEach((l) => {
        svg.appendChild(
          svgEl('g', null, [
            svgEl('rect', {
              x: 24,
              y: l.y,
              width: 470,
              height: l.h,
              rx: 8,
              fill: l.fill,
              stroke: l.stroke,
              'stroke-width': '1.6',
            }),
            svgEl(
              'text',
              { x: 42, y: l.y + 24, class: l.inv ? 'svg-title svg-title-inverse' : 'svg-title' },
              l.title
            ),
            svgEl(
              'text',
              { x: 42, y: l.y + 42, class: l.inv ? 'svg-sub svg-sub-inverse' : 'svg-sub' },
              l.sub
            ),
            svgEl(
              'text',
              {
                x: 476,
                y: l.y + 24,
                'text-anchor': 'end',
                class: l.inv ? 'svg-sub svg-sub-inverse' : 'svg-label-accent',
              },
              l.badge
            ),
          ])
        );
      });

      // Right-hand flow channels: Read (up to working memory), Write (down to stores), Prune (evict/summarize)
      const readG = svgEl('g', { opacity: opOpacity('read') }, [
        svgEl('path', {
          d: 'M532 311 H558 V65 H500',
          fill: 'none',
          stroke: '#0f7a4d',
          'stroke-width': '2',
          class: activeOp === 'read' && !prefersReducedMotion() ? 'edge-animated' : null,
          'marker-end': 'url(#mem-arrow-accent)',
        }),
        svgEl('path', { d: 'M494 229 H558', fill: 'none', stroke: '#0f7a4d', 'stroke-width': '1.6' }),
        svgEl('path', { d: 'M494 147 H558', fill: 'none', stroke: '#0f7a4d', 'stroke-width': '1.6' }),
        svgEl('text', { x: 568, y: 192, class: 'svg-label-accent svg-label-halo' }, 'READ'),
        svgEl('text', { x: 568, y: 207, class: 'svg-sub svg-label-halo' }, 'Load context'),
      ]);

      const writeG = svgEl('g', { opacity: opOpacity('write') }, [
        svgEl('path', {
          d: 'M494 78 H668 V316 H500',
          fill: 'none',
          stroke: '#475450',
          'stroke-width': '1.8',
          'marker-end': 'url(#mem-arrow-dark)',
        }),
        svgEl('path', {
          d: 'M668 147 H500',
          fill: 'none',
          stroke: '#475450',
          'stroke-width': '1.5',
          'marker-end': 'url(#mem-arrow-dark)',
        }),
        svgEl('text', { x: 678, y: 130, class: 'svg-label' }, 'WRITE'),
        svgEl('text', { x: 678, y: 145, class: 'svg-sub' }, 'Persist state'),
      ]);

      const pruneG = svgEl('g', { opacity: opOpacity('prune') }, [
        svgEl('path', {
          d: 'M256 94 V114',
          fill: 'none',
          stroke: '#8f4700',
          'stroke-width': '2',
          'stroke-dasharray': '4 3',
          'marker-end': 'url(#mem-arrow-warn)',
        }),
        svgEl(
          'text',
          { x: 266, y: 109, class: 'svg-sub', fill: '#8f4700' },
          'Summarize & evict old turns'
        ),
      ]);

      svg.appendChild(readG);
      svg.appendChild(writeG);
      svg.appendChild(pruneG);
    }

    function renderBudget(key) {
      const rows = scenarios[key];
      barEl.innerHTML = '';
      legendEl.innerHTML = '';
      rows.forEach((row) => {
        const seg = document.createElement('div');
        seg.className = 'budget-segment';
        seg.style.width = `${row.pct}%`;
        seg.style.background = row.color;
        seg.title = `${row.label}: ${row.pct}%`;
        barEl.appendChild(seg);

        const li = document.createElement('li');
        li.innerHTML =
          `<span class="legend-left"><span class="legend-swatch" style="background:${row.color}"></span>${row.label}</span>` +
          `<span class="legend-pct">${row.pct}%</span>`;
        legendEl.appendChild(li);
      });
    }

    opButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeOp = btn.getAttribute('data-mem-op');
        opButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderMemory();
      });
    });

    scenarioButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-scenario');
        scenarioButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderBudget(key);
      });
    });

    renderMemory();
    renderBudget('qa');
  }

  /* -------------------------------------------------
     Diagram 05: Local-First Privacy-Aware Stack
     ------------------------------------------------- */
  function setupStackDiagram() {
    const svg = document.getElementById('stack-svg');
    const titleEl = document.getElementById('stack-summary-title');
    const descEl = document.getElementById('stack-summary-desc');
    const modeButtons = document.querySelectorAll('[data-stack-mode]');
    if (!svg) return;

    let mode = 'local';

    function drawLayer(x, y, w, h, label, items, accent) {
      svg.appendChild(
        svgEl('rect', {
          x,
          y,
          width: w,
          height: h,
          rx: 9,
          fill: accent ? '#e6f4ed' : '#f5f7f6',
          stroke: accent ? '#0f7a4d' : '#d6deda',
          'stroke-width': '1.4',
        })
      );
      svg.appendChild(
        svgEl('text', { x: x + 18, y: y + 24, class: accent ? 'svg-label-accent' : 'svg-label' }, label)
      );

      const gap = 14;
      const boxW = (w - 36 - gap * (items.length - 1)) / items.length;
      items.forEach((item, i) => {
        const bx = x + 18 + i * (boxW + gap);
        svg.appendChild(
          svgEl('rect', {
            x: bx,
            y: y + 36,
            width: boxW,
            height: 44,
            rx: 6,
            fill: item.dark ? '#0e1311' : '#ffffff',
            stroke: item.stroke || '#b4c2bc',
            'stroke-width': '1.4',
          })
        );
        svg.appendChild(
          svgEl(
            'text',
            {
              x: bx + boxW / 2,
              y: y + 56,
              'text-anchor': 'middle',
              class: item.dark ? 'svg-title svg-title-inverse' : 'svg-title',
            },
            item.name
          )
        );
        svg.appendChild(
          svgEl(
            'text',
            {
              x: bx + boxW / 2,
              y: y + 71,
              'text-anchor': 'middle',
              class: item.dark ? 'svg-sub svg-sub-inverse' : 'svg-sub',
            },
            item.sub
          )
        );
      });
    }

    function renderStack() {
      const isHybrid = mode === 'hybrid';
      svg.innerHTML = '';
      addArrowDefs(svg, 'stack');

      // Device boundary rectangle
      svg.appendChild(
        svgEl('rect', {
          x: 20,
          y: 16,
          width: isHybrid ? 690 : 940,
          height: 376,
          rx: 12,
          fill: 'none',
          stroke: '#0f7a4d',
          'stroke-width': '2',
          'stroke-dasharray': '7 6',
        })
      );
      svg.appendChild(
        svgEl('text', { x: 38, y: 36, class: 'svg-label-accent' }, 'ON-DEVICE TRUST BOUNDARY (LOCAL STORAGE & PROCESSING)')
      );

      // Layers inside local boundary
      const innerW = isHybrid ? 654 : 904;
      drawLayer(38, 52, innerW, 92, 'LAYER 01 · INTERFACE', [
        { name: 'Web UI', sub: 'HTML / CSS / JS' },
        { name: 'Voice Input', sub: 'Speech-to-Text' },
        { name: 'Output View', sub: 'Citations + logs' },
      ]);
      drawLayer(38, 166, innerW, 92, 'LAYER 02 · API & ORCHESTRATION', [
        { name: 'FastAPI + Uvicorn', sub: 'ASGI backend', dark: true },
        { name: 'Tool Router', sub: 'Typed schemas' },
        { name: 'Guardrails', sub: 'Read-only checks' },
      ]);
      drawLayer(
        38,
        280,
        innerW,
        92,
        'LAYER 03 · LOCAL INFERENCE & PERSISTENT STORAGE',
        [
          { name: 'Ollama + Qwen', sub: 'Local weights', stroke: '#0f7a4d' },
          { name: 'ChromaDB', sub: 'Vectors on disk', stroke: '#0f7a4d' },
          { name: 'MySQL', sub: 'Relational records', stroke: '#0f7a4d' },
        ],
        true
      );

      // Vertical flow connectors
      [144, 258].forEach((y) => {
        const cx = 38 + innerW / 2;
        svg.appendChild(
          svgEl('path', {
            d: `M${cx} ${y} V${y + 20}`,
            fill: 'none',
            stroke: '#0f7a4d',
            'stroke-width': '2',
            'marker-end': 'url(#stack-arrow-accent)',
          })
        );
      });

      if (isHybrid) {
        // External API Zone
        svg.appendChild(
          svgEl('rect', {
            x: 734,
            y: 16,
            width: 226,
            height: 376,
            rx: 12,
            fill: '#fff4e5',
            stroke: '#8f4700',
            'stroke-width': '2',
            'stroke-dasharray': '7 6',
          })
        );
        svg.appendChild(
          svgEl('text', { x: 752, y: 36, class: 'svg-label', fill: '#8f4700' }, 'EXTERNAL API ZONE')
        );
        svg.appendChild(
          svgEl('rect', {
            x: 756,
            y: 158,
            width: 182,
            height: 68,
            rx: 8,
            fill: '#ffffff',
            stroke: '#8f4700',
            'stroke-width': '1.6',
          })
        );
        svg.appendChild(
          svgEl('text', { x: 847, y: 186, 'text-anchor': 'middle', class: 'svg-title' }, 'Groq API')
        );
        svg.appendChild(
          svgEl('text', { x: 847, y: 205, 'text-anchor': 'middle', class: 'svg-sub' }, 'Fast inference')
        );

        svg.appendChild(
          svgEl('rect', {
            x: 756,
            y: 252,
            width: 182,
            height: 68,
            rx: 8,
            fill: '#ffffff',
            stroke: '#8f4700',
            'stroke-width': '1.6',
          })
        );
        svg.appendChild(
          svgEl('text', { x: 847, y: 280, 'text-anchor': 'middle', class: 'svg-title' }, 'OpenRouter')
        );
        svg.appendChild(
          svgEl('text', { x: 847, y: 299, 'text-anchor': 'middle', class: 'svg-sub' }, 'Multi-model API')
        );

        // Crossing arrow across boundary
        svg.appendChild(
          svgEl('path', {
            d: 'M692 212 H752',
            fill: 'none',
            stroke: '#8f4700',
            'stroke-width': '2.2',
            class: !prefersReducedMotion() ? 'edge-animated' : null,
            'marker-end': 'url(#stack-arrow-warn)',
          })
        );
        svg.appendChild(
          svgEl('path', {
            d: 'M722 212 V286 H752',
            fill: 'none',
            stroke: '#8f4700',
            'stroke-width': '2',
            'marker-end': 'url(#stack-arrow-warn)',
          })
        );
        svg.appendChild(
          svgEl('text', { x: 752, y: 354, class: 'svg-sub', fill: '#8f4700' }, 'Redacted prompt only')
        );

        titleEl.textContent = 'Hybrid routing with explicit external boundary';
        descEl.textContent =
          'Private documents stay indexed in local ChromaDB and MySQL, while only sanitized prompt payloads cross out to Groq API or OpenRouter when heavier reasoning or lower latency is desired.';
      } else {
        titleEl.textContent = 'On-device inference via Ollama and Qwen';
        descEl.textContent =
          'All document parsing, embeddings, retrieval, database reads, and model generation stay inside the local machine boundary with no outbound inference calls.';
      }
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-stack-mode');
        modeButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderStack();
      });
    });

    renderStack();
  }

  /* -------------------------------------------------
     Initialize
     ------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupMobileMenu();
  setupAtomHero();
  setupHeroDiagram();
  setupLoopDiagram();
  setupRagDiagram();
  setupTopologyDiagram();
  setupMemoryDiagram();
  setupStackDiagram();
  setupTransitions();
})();
