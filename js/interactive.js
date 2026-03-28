/* ============================================================
   KEILANCE — Interactive Enhancements
   Video Section, Ingredient Animation, Section Morphing,
   Sound Design, Text Scramble, Parallax Depth
   ============================================================ */

'use strict';

// ══════════════════════════════════════════════════════════════
// 0. HERO — Interactive enhancements
// ══════════════════════════════════════════════════════════════

// -- A. Mouse-reactive parallax layers --
(function initHeroParallax() {
  const hero = document.getElementById('hero-section');
  if (!hero) return;
  const isDesktop = window.matchMedia('(pointer: fine)').matches;
  if (!isDesktop) return;

  const layers = hero.querySelectorAll('[data-parallax-layer]');
  const vignette = document.getElementById('hero-vignette');
  const bg = hero.querySelector('.hero-bg');

  let mouseX = 0.5, mouseY = 0.5;
  let currentX = 0.5, currentY = 0.5;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width;
    mouseY = (e.clientY - rect.top) / rect.height;
  });

  hero.addEventListener('mouseleave', () => {
    mouseX = 0.5;
    mouseY = 0.5;
  });

  function animate() {
    currentX += (mouseX - currentX) * 0.06;
    currentY += (mouseY - currentY) * 0.06;

    const dx = (currentX - 0.5) * 2;
    const dy = (currentY - 0.5) * 2;

    // Move parallax layers
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallaxLayer) || 0.02;
      const tx = dx * speed * 100;
      const ty = dy * speed * 100;
      layer.style.transform = `translate(${tx}px, ${ty}px)`;
    });

    // Move background slightly
    if (bg) {
      const bgTx = dx * 8;
      const bgTy = dy * 5;
      bg.style.transform = `translate(${bgTx}px, ${bgTy}px) scale(1.05)`;
    }

    // Move vignette focus point
    if (vignette) {
      vignette.style.setProperty('--vignette-x', (currentX * 100) + '%');
      vignette.style.setProperty('--vignette-y', (currentY * 100) + '%');
    }

    requestAnimationFrame(animate);
  }
  animate();
})();

// -- B. Golden floating orbs (mouse-reactive) --
(function initHeroOrbs() {
  const canvas = document.getElementById('hero-orbs');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const hero = canvas.closest('.hero');
  let animId = null;
  let isVisible = true;

  const orbs = [];
  const ORB_COUNT = 12;
  let mouseX = -1000, mouseY = -1000;

  function resize() {
    if (!hero) return;
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Track mouse
  if (hero) {
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => {
      mouseX = -1000;
      mouseY = -1000;
    });
  }

  // Create orbs
  for (let i = 0; i < ORB_COUNT; i++) {
    orbs.push({
      x: Math.random() * (canvas.width || 1200),
      y: Math.random() * (canvas.height || 800),
      baseRadius: 20 + Math.random() * 60,
      radius: 0,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.003 + Math.random() * 0.006,
      opacity: 0.02 + Math.random() * 0.04,
      hue: Math.random() > 0.5 ? 'warm' : 'gold',
    });
  }

  function drawOrb(o) {
    const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.radius);
    if (o.hue === 'warm') {
      grad.addColorStop(0, `rgba(200, 180, 152, ${o.opacity * 1.5})`);
      grad.addColorStop(0.4, `rgba(200, 180, 152, ${o.opacity * 0.6})`);
      grad.addColorStop(1, `rgba(200, 180, 152, 0)`);
    } else {
      grad.addColorStop(0, `rgba(220, 200, 160, ${o.opacity * 1.2})`);
      grad.addColorStop(0.4, `rgba(220, 200, 160, ${o.opacity * 0.5})`);
      grad.addColorStop(1, `rgba(220, 200, 160, 0)`);
    }
    ctx.beginPath();
    ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function animate() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const o of orbs) {
      o.phase += o.phaseSpeed;
      o.radius = o.baseRadius + Math.sin(o.phase) * o.baseRadius * 0.3;

      // Gentle drift
      o.x += o.vx + Math.sin(o.phase * 0.7) * 0.15;
      o.y += o.vy + Math.cos(o.phase * 0.5) * 0.1;

      // Mouse attraction — orbs drift toward cursor
      const dx = mouseX - o.x;
      const dy = mouseY - o.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 400 && dist > 0) {
        const force = (1 - dist / 400) * 0.4;
        o.x += (dx / dist) * force;
        o.y += (dy / dist) * force;
        // Brighten near cursor
        o.opacity = Math.min(0.08, o.opacity + 0.001);
      } else {
        o.opacity = Math.max(0.02, o.opacity - 0.0005);
      }

      // Wrap
      if (o.x < -100) o.x = canvas.width + 100;
      if (o.x > canvas.width + 100) o.x = -100;
      if (o.y < -100) o.y = canvas.height + 100;
      if (o.y > canvas.height + 100) o.y = -100;

      drawOrb(o);
    }

    animId = requestAnimationFrame(animate);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animId) animate();
      if (!isVisible && animId) { cancelAnimationFrame(animId); animId = null; }
    });
  }, { threshold: 0 });
  if (hero) obs.observe(hero);
  animate();
})();

// -- C. Scroll indicator — hide on scroll --
(function initScrollIndicator() {
  const indicator = document.getElementById('hero-scroll-indicator');
  if (!indicator) return;

  let hidden = false;
  window.addEventListener('scroll', () => {
    if (!hidden && window.scrollY > 100) {
      hidden = true;
      indicator.classList.add('hidden');
    } else if (hidden && window.scrollY <= 50) {
      hidden = false;
      indicator.classList.remove('hidden');
    }
  }, { passive: true });
})();

// ══════════════════════════════════════════════════════════════
// 1. VIDEO MODAL — Fullscreen brand film player
// ══════════════════════════════════════════════════════════════
(function initVideoModal() {
  const overlay = document.getElementById('video-modal');
  if (!overlay) return;

  const closeBtn = overlay.querySelector('.video-modal-close');
  const playBtns = document.querySelectorAll('[data-video-play]');
  const video = overlay.querySelector('video');

  function openModal() {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }

  playBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });
})();

// ══════════════════════════════════════════════════════════════
// 2. INGREDIENT FLOATING ANIMATION — Canvas molecules
// ══════════════════════════════════════════════════════════════
(function initIngredientAnimation() {
  const canvas = document.getElementById('ingredient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const section = canvas.closest('.treatment');
  let animId = null;
  let isVisible = false;

  const molecules = [];
  const MOLECULE_COUNT = 35;

  const ingredientColors = [
    { r: 200, g: 180, b: 152, label: 'LA' },  // Lactic Acid — amber
    { r: 180, g: 200, b: 220, label: 'HA' },  // Hyaluronic — blue
    { r: 220, g: 200, b: 160, label: 'VC' },  // Vitamin C — gold
    { r: 200, g: 190, b: 210, label: 'AR' },  // Arbutin — lavender
    { r: 210, g: 195, b: 175, label: 'TX' },  // Tranexamic — warm
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }

  function init() {
    resize();
    molecules.length = 0;
    for (let i = 0; i < MOLECULE_COUNT; i++) {
      const color = ingredientColors[Math.floor(Math.random() * ingredientColors.length)];
      molecules.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 3 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3 - 0.15,
        opacity: 0.1 + Math.random() * 0.25,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02,
        color: color,
        orbitRadius: 15 + Math.random() * 30,
        orbitPhase: Math.random() * Math.PI * 2,
        orbitSpeed: 0.003 + Math.random() * 0.005,
      });
    }
  }

  function drawMolecule(m) {
    const pulseScale = 1 + Math.sin(m.pulse) * 0.15;
    const r = m.radius * pulseScale;
    const { color } = m;

    // Outer glow
    const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 2.5);
    grad.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${m.opacity * 0.5})`);
    grad.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${m.opacity * 0.15})`);
    grad.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
    ctx.beginPath();
    ctx.arc(m.x, m.y, r * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Core
    ctx.beginPath();
    ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${m.opacity * 0.8})`;
    ctx.fill();

    // Highlight
    ctx.beginPath();
    ctx.arc(m.x - r * 0.25, m.y - r * 0.25, r * 0.35, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${m.opacity * 0.3})`;
    ctx.fill();
  }

  function drawConnections() {
    const maxDist = 80;
    for (let i = 0; i < molecules.length; i++) {
      for (let j = i + 1; j < molecules.length; j++) {
        const dx = molecules[i].x - molecules[j].x;
        const dy = molecules[i].y - molecules[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.08;
          ctx.beginPath();
          ctx.moveTo(molecules[i].x, molecules[i].y);
          ctx.lineTo(molecules[j].x, molecules[j].y);
          ctx.strokeStyle = `rgba(200, 180, 152, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawConnections();

    for (const m of molecules) {
      m.orbitPhase += m.orbitSpeed;
      m.pulse += m.pulseSpeed;
      m.x += m.vx + Math.sin(m.orbitPhase) * 0.3;
      m.y += m.vy + Math.cos(m.orbitPhase) * 0.2;

      // Wrap around edges
      if (m.x < -20) m.x = canvas.width + 20;
      if (m.x > canvas.width + 20) m.x = -20;
      if (m.y < -20) m.y = canvas.height + 20;
      if (m.y > canvas.height + 20) m.y = -20;

      drawMolecule(m);
    }

    animId = requestAnimationFrame(animate);
  }

  init();
  window.addEventListener('resize', () => { resize(); });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animId) animate();
      if (!isVisible && animId) { cancelAnimationFrame(animId); animId = null; }
    });
  }, { threshold: 0 });
  if (section) obs.observe(section);
})();

// ══════════════════════════════════════════════════════════════
// 3. SECTION COLOR MORPHING — Scroll-driven backgrounds
// ══════════════════════════════════════════════════════════════
(function initSectionMorphing() {
  const sections = document.querySelectorAll('[data-morph-bg]');
  if (!sections.length) return;

  function updateMorphing() {
    const vh = window.innerHeight;
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const progress = 1 - Math.max(0, Math.min(1, rect.top / vh));
      const fromColor = section.dataset.morphFrom || 'transparent';
      const toColor = section.dataset.morphTo || 'transparent';

      if (progress > 0 && progress < 1) {
        section.style.setProperty('--morph-progress', progress);
      }
    });
  }

  window.addEventListener('scroll', updateMorphing, { passive: true });
})();

// ══════════════════════════════════════════════════════════════
// 4. AMBIENT SOUND DESIGN — Toggleable spa atmosphere
// ══════════════════════════════════════════════════════════════
(function initSoundDesign() {
  const toggle = document.getElementById('sound-toggle');
  if (!toggle) return;

  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;
  let nodes = [];

  function createAmbience() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioCtx.destination);

    // Gentle water/nature drone using filtered noise
    function createNoiseLayer(freq, q, gain) {
      const bufferSize = audioCtx.sampleRate * 4;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
      }

      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = q;

      const layerGain = audioCtx.createGain();
      layerGain.gain.value = gain;

      source.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(masterGain);
      source.start();

      nodes.push(source);
      return { source, filter, gain: layerGain };
    }

    // Layered ambient soundscape
    createNoiseLayer(200, 0.5, 0.03);   // Deep rumble
    createNoiseLayer(800, 2, 0.015);     // Mid presence
    createNoiseLayer(2000, 3, 0.008);    // Air/shimmer
    createNoiseLayer(400, 1, 0.02);      // Water-like

    // Gentle sine pad
    [220, 330, 440].forEach(freq => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const oscGain = audioCtx.createGain();
      oscGain.gain.value = 0.003;

      // Slow tremolo
      const lfo = audioCtx.createOscillator();
      lfo.frequency.value = 0.1 + Math.random() * 0.15;
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 0.002;
      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);
      lfo.start();

      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();

      nodes.push(osc, lfo);
    });
  }

  function fadeIn() {
    if (!audioCtx) createAmbience();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 2);
  }

  function fadeOut() {
    if (!audioCtx || !masterGain) return;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
  }

  toggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    toggle.classList.toggle('active', isPlaying);
    toggle.setAttribute('aria-pressed', String(isPlaying));
    if (isPlaying) fadeIn(); else fadeOut();
  });
})();

// ══════════════════════════════════════════════════════════════
// 5. TEXT SCRAMBLE EFFECT — On hover for section titles
// ══════════════════════════════════════════════════════════════
(function initTextScramble() {
  const isDesktop = window.matchMedia('(pointer: fine)').matches;
  if (!isDesktop) return;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const jpChars = '美構精均恒間和丁静桧石水光輝肌';

  function scramble(el) {
    const original = el.dataset.scrambleOriginal || el.textContent;
    el.dataset.scrambleOriginal = original;

    const len = original.length;
    let iteration = 0;
    const maxIterations = len;

    if (el._scrambleInterval) clearInterval(el._scrambleInterval);

    el._scrambleInterval = setInterval(() => {
      el.textContent = original.split('').map((char, i) => {
        if (char === ' ' || char === '\n') return char;
        if (i < iteration) return original[i];
        const pool = /[\u3000-\u9fff]/.test(original) ? jpChars : chars;
        return pool[Math.floor(Math.random() * pool.length)];
      }).join('');

      iteration += 1 / 2;
      if (iteration >= maxIterations) {
        clearInterval(el._scrambleInterval);
        el.textContent = original;
      }
    }, 30);
  }

  document.querySelectorAll('.section-title-display, .pillar-en, .aesthetic-romaji, .spa-element-en').forEach(el => {
    el.style.cursor = 'default';
    el.addEventListener('mouseenter', () => {
      if (el.dataset.scrambleDone) return;
      el.dataset.scrambleDone = '1';
      scramble(el);
    });
  });
})();

// ══════════════════════════════════════════════════════════════
// 6. PHILOSOPHY PILLAR PARALLAX DEPTH
// ══════════════════════════════════════════════════════════════
(function initPillarParallax() {
  const isDesktop = window.matchMedia('(pointer: fine)').matches;
  if (!isDesktop) return;

  const pillars = document.querySelectorAll('.pillar');
  if (!pillars.length) return;

  const container = pillars[0].parentElement;

  container.addEventListener('mousemove', e => {
    const rect = container.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width - 0.5;
    const my = (e.clientY - rect.top) / rect.height - 0.5;

    pillars.forEach((pillar, i) => {
      const depth = 1 + (i * 0.3);
      const tx = mx * depth * 8;
      const ty = my * depth * 5;
      pillar.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  });

  container.addEventListener('mouseleave', () => {
    pillars.forEach(pillar => {
      pillar.style.transform = '';
      pillar.style.transition = 'transform 0.6s ease';
      setTimeout(() => { pillar.style.transition = ''; }, 600);
    });
  });
})();

// ══════════════════════════════════════════════════════════════
// 7. ENHANCED SCROLL REVEALS — Staggered entrance types
// ══════════════════════════════════════════════════════════════
(function initEnhancedReveals() {
  // Scale-up reveal for special elements
  const scaleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scale-visible');
        scaleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal-scale').forEach(el => scaleObserver.observe(el));

  // Slide-in from sides
  const slideObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('slide-visible');
        slideObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-slide-left, .reveal-slide-right').forEach(el => slideObserver.observe(el));
})();

// ══════════════════════════════════════════════════════════════
// 8. SPA SECTION — Interactive element hover ripple
// ══════════════════════════════════════════════════════════════
(function initSpaRipple() {
  const elements = document.querySelectorAll('.spa-element');
  elements.forEach(el => {
    el.addEventListener('mouseenter', function(e) {
      const ripple = document.createElement('div');
      ripple.className = 'spa-ripple';
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    });
  });
})();

// ══════════════════════════════════════════════════════════════
// 9. VOWS COUNTER — Animate roman numerals on scroll
// ══════════════════════════════════════════════════════════════
(function initVowsAnimation() {
  const vows = document.querySelectorAll('.vow-item');
  if (!vows.length) return;

  const vowObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vow-animate');
        vowObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  vows.forEach(v => vowObserver.observe(v));
})();

// ══════════════════════════════════════════════════════════════
// 10. INGREDIENT ORBIT — Hover to expand ingredient details
// ══════════════════════════════════════════════════════════════
(function initIngredientOrbit() {
  const items = document.querySelectorAll('.ingredient-item');
  items.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.classList.add('ingredient-hover');
    });
    item.addEventListener('mouseleave', function() {
      this.classList.remove('ingredient-hover');
    });
  });
})();
