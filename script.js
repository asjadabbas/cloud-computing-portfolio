(() => {
  'use strict';

  // Optional: Add your email address here to open a pre-filled mailto link when the form is submitted.
  const CONTACT_EMAIL = '';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Footer Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     2. Mobile Navigation Toggle
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('open', isOpen);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('open') &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ========================================================================
     3. Header Scroll State & Scroll Progress Bar
     ======================================================================== */
  const siteHeader = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 20);
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ========================================================================
     4. Active Navigation Section Highlighting
     ======================================================================== */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${currentId}`;
              link.classList.toggle('active', isMatch);
            });
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     5. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     6. Interactive Skills Category Filter
     ======================================================================== */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !matches);
        if (matches) {
          card.classList.add('in-view');
        }
      });
    });
  });

  /* ========================================================================
     7. Sign to Speech — Interactive Pipeline Showcase
     ======================================================================== */
  const pipelineStages = [
    {
      tag: 'Stage 01 · Video Capture',
      heading: 'Camera Hand Gesture Capture',
      description:
        'A live camera feed captures the user\'s American Sign Language (ASL) hand gestures frame by frame in Python as input to the recognition workflow.',
      icon: `
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/>
          <circle cx="12" cy="13" r="3.5"/>
        </svg>
      `
    },
    {
      tag: 'Stage 02 · MediaPipe',
      heading: 'Hand Detection & Landmark Extraction',
      description:
        'MediaPipe detects the hand in each video frame and extracts structured hand keypoint coordinates, creating clean numerical features for gesture analysis.',
      icon: `
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/>
          <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/>
          <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/>
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>
        </svg>
      `
    },
    {
      tag: 'Stage 03 · Deep Neural Network',
      heading: 'Trained ASL Gesture Classification',
      description:
        'The extracted landmark features are passed into a trained Deep Neural Network, which classifies the hand pose into the corresponding trained ASL sign.',
      icon: `
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="5" cy="6" r="2"/>
          <circle cx="5" cy="18" r="2"/>
          <circle cx="12" cy="12" r="2.5"/>
          <circle cx="19" cy="6" r="2"/>
          <circle cx="19" cy="18" r="2"/>
          <path d="M7 7.5 10 10.5M7 16.5 10 13.5M14 10.5 17 7.5M14 13.5 17 16.5"/>
        </svg>
      `
    },
    {
      tag: 'Stage 04 · Accessible Output',
      heading: 'On-Screen Text & Spoken Audio',
      description:
        'Recognized signs are displayed immediately on screen as readable text and converted into spoken audio so gestures can be both seen and heard.',
      icon: `
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
        </svg>
      `
    }
  ];

  const pipelineButtons = Array.from(document.querySelectorAll('.pipeline-step'));
  const stageVisual = document.getElementById('stage-visual');
  const stageTag = document.getElementById('stage-tag');
  const stageHeading = document.getElementById('stage-heading');
  const stageDescription = document.getElementById('stage-description');

  function renderStage(index) {
    const stage = pipelineStages[index];
    if (!stage || !stageVisual || !stageTag || !stageHeading || !stageDescription) return;

    pipelineButtons.forEach((btn, idx) => {
      const isSelected = idx === index;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    stageVisual.innerHTML = stage.icon;
    stageTag.textContent = stage.tag;
    stageHeading.textContent = stage.heading;
    stageDescription.textContent = stage.description;
  }

  if (pipelineButtons.length > 0) {
    renderStage(0);
    pipelineButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const stageIndex = Number(button.dataset.stage || 0);
        renderStage(stageIndex);
      });
    });
  }

  /* ========================================================================
     8. Contact Form Validation & Feedback
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const formFeedback = document.getElementById('form-feedback');

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    input.classList.toggle('invalid', Boolean(message));
    errorEl.textContent = message;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function clearFeedback() {
    if (!formFeedback) return;
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';
  }

  if (contactForm && nameInput && emailInput && messageInput) {
    [nameInput, emailInput, messageInput].forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('invalid');
        if (field === nameInput && errorName) errorName.textContent = '';
        if (field === emailInput && errorEmail) errorEmail.textContent = '';
        if (field === messageInput && errorMessage) errorMessage.textContent = '';
        clearFeedback();
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFeedback();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      let hasError = false;

      if (name.length < 2) {
        setFieldError(nameInput, errorName, 'Please enter your name.');
        hasError = true;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (!isValidEmail(email)) {
        setFieldError(emailInput, errorEmail, 'Please enter a valid email address.');
        hasError = true;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (message.length < 10) {
        setFieldError(messageInput, errorMessage, 'Please write a brief message (at least 10 characters).');
        hasError = true;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      if (hasError) {
        if (formFeedback) {
          formFeedback.textContent = 'Please review the highlighted fields before sending.';
          formFeedback.className = 'form-feedback visible error';
        }
        return;
      }

      if (CONTACT_EMAIL) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

        if (formFeedback) {
          formFeedback.textContent = `Thank you, ${name}. Your email client has been opened with your message draft.`;
          formFeedback.className = 'form-feedback visible success';
        }
      } else if (formFeedback) {
        formFeedback.textContent = `Thank you, ${name}. Your inputs look good, but this static contact form is not connected to an email backend yet—no email was sent. Please connect via LinkedIn or GitHub.`;
        formFeedback.className = 'form-feedback visible info';
      }

      contactForm.reset();
    });
  }

  /* ========================================================================
     9. Subtle Ambient Network Canvas (Lightweight & Respects Reduced Motion)
     ======================================================================== */
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let particles = [];
      let animationId = null;

      function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const count = Math.min(34, Math.max(14, Math.floor(width / 46)));
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.6 + 1,
          hue: Math.random() > 0.5 ? '139, 92, 246' : '56, 189, 248'
        }));
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, 0.55)`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j += 1) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);

            if (dist < 145) {
              const alpha = (1 - dist / 145) * 0.16;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(124, 92, 246, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        animationId = window.requestAnimationFrame(draw);
      }

      initCanvas();
      draw();

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(initCanvas, 200);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && animationId) {
          window.cancelAnimationFrame(animationId);
          animationId = null;
        } else if (!document.hidden && !animationId) {
          draw();
        }
      });
    }
  }
})();
