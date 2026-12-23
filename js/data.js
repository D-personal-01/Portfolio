(function (global) {
  'use strict';

  global.PORTFOLIO_DATA = {
    meta: {
      home: {
        title: 'Daksh Joshi | Personal Portfolio',
        description: 'Personal website for Daksh Joshi.',
      },
      skills: {
        title: 'Skills | Daksh Joshi',
        description: "Daksh Joshi's complete inventory of hard and soft skills.",
      },
      achievements: {
        title: 'Achievements | Daksh Joshi',
        description: "Daksh Joshi's achievements and certificates.",
      },
    },
    brand: {
      text: 'DJ',
      dot: '.',
      ariaLabel: 'Daksh Joshi home',
    },
    nav: [
      { label: 'About', href: '#about', route: 'home' },
      { label: 'Skills', href: '#/skills', route: 'skills' },
      { label: 'Achievements', href: '#/achievements', route: 'achievements' },
      { label: 'Focus', href: '#work', route: 'home' },
      { label: 'Contact', href: '#contact', route: 'home' },
    ],
    hero: {
      eyebrow: 'Hello, I’m',
      firstName: 'Daksh',
      lastName: 'Joshi.',
      intro: 'A curious mind creating thoughtful things, one detail at a time.',
      primaryAction: { label: 'Let’s connect', icon: '', href: '#contact' },
      secondaryAction: { label: 'More about me', icon: '↓', href: '#about' },
      art: {
        cardTop: 'EST. 2026',
        monogram: 'DJ',
        cardBottom: 'CREATIVE / CURIOUS',
        sideNoteLines: ['MADE WITH', 'INTENTION'],
      },
    },
    about: {
      label: '01 / ABOUT',
      headingStart: 'Quietly ambitious.',
      headingLineTwoPrefix: 'Always ',
      headingEmphasis: 'learning.',
      paragraphs: [
        'I’m Daksh, someone who enjoys turning ideas into experiences that feel simple, useful, and a little unexpected.',
        'This is my small corner of the internet: a place for what I’m exploring, making, and becoming.',
      ],
      links: [
        { label: 'What drives me', icon: '', href: '#work', className: 'text-link' },
        {
          label: 'View skills',
          icon: '',
          href: '#/skills',
          className: 'text-link',
        },
        {
          label: 'View certificates',
          icon: '',
          href: '#/achievements',
          className: 'text-link certificate-link',
        },
      ],
    },
    focus: {
      label: '02 / FOCUS',
      subtitle: 'Things I care about.',
      items: [
        {
          number: '01',
          titleLines: ['Make the world', 'a better place'],
          description:
            'Building meaningful, empathetic solutions that create positive impact for everyone.',
        },
        {
          number: '02',
          titleLines: ['Creative', 'thinking'],
          description: 'Finding fresh angles and making ideas feel alive.',
        },
        {
          number: '03',
          titleLines: ['Digital', 'craft'],
          description: 'Building clear, memorable experiences for the screen.',
        },
        {
          number: '04',
          titleLines: ['Constant', 'growth'],
          description: 'Staying curious, improving often, and enjoying the process.',
        },
      ],
    },
    contact: {
      label: '03 / CONTACT',
      prompt: 'Have an idea, opportunity, or just want to say hi?',
      cta: { label: 'Let’s talk', icon: '', href: 'mailto:joshidaksh085@gmail.com' },
      email: 'joshidaksh085@gmail.com',
      linkedin: 'https://www.linkedin.com/in/daksh-joshi-44282137b/',
    },
    achievements: {
      hero: {
        eyebrow: 'A SMALL RECORD OF PROGRESS',
        titleStart: 'Learning in',
        titleEmphasis: 'public.',
        intro: 'Each certificate marks a new skill and a new perspective.',
      },
      sectionLabel: '01 / ACHIEVEMENTS',
      galleryHint: 'Scroll or drag to explore',
      galleryAriaLabel: 'Certificates. Scroll sideways to view more.',
      joyLinePath:
        'M-35 300 C120 300 88 115 265 157 S457 335 592 232 S799 95 937 216 S1120 327 1254 170 S1465 83 1580 235 S1780 329 1900 197 S2080 94 2200 190 S2400 320 2520 205 S2720 90 2850 210 S3040 330 3180 180 S3360 85 3490 225 S3680 325 3820 195 S4000 95 4150 210',
      certificates: [
        {
          theme: 'warm',
          title: 'Claude Code 101',
          issuer: 'Anthropic · 2026',
          image: 'assets/certificates/claude-code-101.jpg',
          pdf: 'assets/certificates/claude-code-101.pdf',
          alt: 'Claude Code 101 certificate',
        },
        {
          theme: 'blue',
          title: 'Claude 101',
          issuer: 'Anthropic · 2026',
          image: 'assets/certificates/claude-101.jpg',
          pdf: 'assets/certificates/claude-101.pdf',
          alt: 'Claude 101 certificate',
        },
        {
          theme: 'yellow',
          title: 'AI-ML Engineer Course',
          issuer: 'Reliance Foundation · Sep 2026',
          image: 'assets/certificates/reliance-ai-ml.jpg',
          pdf: 'assets/certificates/reliance-ai-ml.pdf',
          alt: 'AI-Machine Learning Engineer Certificate',
        },
        {
          theme: 'lilac',
          title: 'Deep Learning for Beginners',
          issuer: 'Simplilearn SkillUp · Aug 2026',
          image: 'assets/certificates/deep-learning.jpg',
          pdf: 'assets/certificates/deep-learning.pdf',
          alt: 'Deep Learning for Beginners certificate',
        },
        {
          theme: 'green',
          title: 'ML Using Python',
          issuer: 'SWAYAM & BHU · Jan 2026',
          image: 'assets/certificates/swayam-machine-learning.jpg',
          pdf: 'assets/certificates/swayam-machine-learning.pdf',
          alt: 'Machine Learning Using Python Programming certificate',
        },
        {
          theme: 'warm',
          title: 'Data Analytics Job Simulation',
          issuer: 'Deloitte · Jul 2026',
          image: 'assets/certificates/data-analytics.jpg',
          pdf: 'assets/certificates/data-analytics.pdf',
          alt: 'Data Analytics Job Simulation certificate',
        },
        {
          theme: 'blue',
          title: 'Power BI for Beginners',
          issuer: 'Simplilearn SkillUp · Jul 2026',
          image: 'assets/certificates/power-bi.jpg',
          pdf: 'assets/certificates/power-bi.pdf',
          alt: 'Power BI for Beginners certificate',
        },
        {
          theme: 'yellow',
          title: 'Advance MS Excel',
          issuer: 'Ocean Computer Centre · Aug 2026',
          image: 'assets/certificates/advance-ms-excel.jpg',
          pdf: 'assets/certificates/advance-ms-excel.pdf',
          alt: 'Advance MS Excel Offline certificate',
          isPortrait: true,
        },
        {
          theme: 'lilac',
          title: 'AI Skills Passport',
          issuer: 'EY & Microsoft · Jul 2026',
          image: 'assets/certificates/ai-skills-passport.jpg',
          pdf: 'assets/certificates/ai-skills-passport.pdf',
          alt: 'AI Skills Passport certificate',
        },
        {
          theme: 'green',
          title: 'AI Tools Workshop',
          issuer: 'be10X · Jul 2026',
          image: 'assets/certificates/ai-tools-workshop.jpg',
          pdf: 'assets/certificates/ai-tools-workshop.pdf',
          alt: 'AI Tools Workshop certificate',
        },
      ],
      note: {
        lines: ['The collection keeps growing.', 'So does the curiosity.'],
        action: { label: 'Back home', icon: '', href: '#/' },
      },
    },
    footer: {
      owner: 'Daksh Joshi',
      links: [
        { label: 'Email', href: 'mailto:joshidaksh085@gmail.com', external: false },
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/in/daksh-joshi-44282137b/',
          external: true,
        },
      ],
      tagline: 'Designed with intention',
    },
  };
})(window);

