/* ================================================
   YCI PRESENTATION — CORE ENGINE
   presentation.js
   ================================================ */

(function () {
  'use strict';

  // ── State ─────────────────────────────────────
  let currentSlide = 0;
  let isOverviewOpen = false;
  let isTransitioning = false;
  const TOTAL = YCI_SLIDES.length;

  // ── DOM refs ───────────────────────────────────
  const container      = document.getElementById('slides-container');
  const progressBar    = document.getElementById('progress-bar');
  const slideCurrent   = document.getElementById('slide-current');
  const slideTotal     = document.getElementById('slide-total');
  const btnPrev        = document.getElementById('btn-prev');
  const btnNext        = document.getElementById('btn-next');
  const btnOverview    = document.getElementById('btn-overview');
  const btnFullscreen  = document.getElementById('btn-fullscreen');
  const btnHelp        = document.getElementById('btn-help');
  const btnAiSkool     = document.getElementById('btn-ai-skool');
  const overviewModal  = document.getElementById('overview-modal');
  const overviewGrid   = document.getElementById('overview-grid');
  const btnCloseOverview = document.getElementById('btn-close-overview');
  const helpModal      = document.getElementById('help-modal');
  const btnCloseHelp   = document.getElementById('btn-close-help');

  // ── Init ───────────────────────────────────────
  function init() {
    slideTotal.textContent = TOTAL;
    renderAllSlides();
    buildOverviewGrid();
    goToSlide(0, false);
    attachEvents();
  }

  // ── Render slides ──────────────────────────────
  function renderAllSlides() {
    container.innerHTML = '';
    YCI_SLIDES.forEach((slide, index) => {
      const el = document.createElement('div');
      el.className = `slide ${slide.bgClass || 'slide-dark'}`;
      el.id = `slide-${index}`;
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', `Slide ${index + 1}: ${slide.title}`);
      el.innerHTML = slide.render();
      container.appendChild(el);
    });
  }

  // ── Navigate ───────────────────────────────────
  function goToSlide(index, animate = true) {
    if (index < 0 || index >= TOTAL) return;
    if (index === currentSlide && animate) return;
    if (isTransitioning) return;

    const slides = container.querySelectorAll('.slide');
    const prev = slides[currentSlide];
    const next = slides[index];

    if (animate) {
      isTransitioning = true;

      // Exit current
      prev.classList.add('exit-left');
      prev.classList.remove('active');

      // Enter next (from right by default)
      next.style.transform = `translateX(${index > currentSlide ? '30px' : '-30px'})`;
      next.style.opacity = '0';
      next.style.pointerEvents = 'none';

      requestAnimationFrame(() => {
        next.classList.add('active');
        next.style.transform = '';
        next.style.opacity = '';
        next.style.pointerEvents = '';

        setTimeout(() => {
          prev.classList.remove('exit-left');
          isTransitioning = false;
        }, 550);
      });
    } else {
      slides.forEach(s => {
        s.classList.remove('active', 'exit-left');
        s.style.transform = '';
        s.style.opacity = '';
        s.style.pointerEvents = '';
      });
      next.classList.add('active');
    }

    currentSlide = index;
    updateUI();
    updateOverviewActiveThumb();
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  // ── Update UI ─────────────────────────────────
  function updateUI() {
    slideCurrent.textContent = currentSlide + 1;
    const pct = Math.max(5, Math.round(((currentSlide + 1) / TOTAL) * 100));
    progressBar.style.width = pct + '%';

    btnPrev.disabled = currentSlide === 0;
    btnPrev.style.opacity = currentSlide === 0 ? '0.3' : '';
    btnPrev.style.cursor = currentSlide === 0 ? 'not-allowed' : '';

    if (btnAiSkool) {
      const inAiSkool = (YCI_SLIDES[currentSlide]?.id || '').startsWith('ai-skool-');
      btnAiSkool.classList.toggle('bg-[#FF6B2C]', inAiSkool);
      btnAiSkool.classList.toggle('text-white', inAiSkool);
      btnAiSkool.classList.toggle('bg-[#FF6B2C]/10', !inAiSkool);
      btnAiSkool.classList.toggle('text-[#FF6B2C]', !inAiSkool);
    }
  }

  // ── Overview ──────────────────────────────────
  function buildOverviewGrid() {
    overviewGrid.innerHTML = '';
    YCI_SLIDES.forEach((slide, index) => {
      const thumb = document.createElement('div');
      thumb.className = 'overview-thumb';
      thumb.setAttribute('tabindex', '0');
      thumb.setAttribute('role', 'button');
      thumb.setAttribute('aria-label', `Go to slide ${index + 1}: ${slide.title}`);
      thumb.dataset.index = index;

      // Mini slide preview
      const bg = slide.bgClass === 'slide-dark'
        ? 'background:#151515'
        : slide.bgClass === 'slide-light'
          ? 'background:#FAF9F6'
          : 'background:#fff';

      thumb.innerHTML = `
        <div class="w-full h-full flex flex-col p-2" style="${bg};overflow:hidden">
          <div style="width:20%;height:2px;background:#FF6B2C;border-radius:1px;margin-bottom:4px"></div>
          <div style="width:75%;height:3px;background:${slide.bgClass==='slide-dark'?'rgba(255,255,255,0.35)':'rgba(0,0,0,0.25)'};border-radius:1px;margin-bottom:3px"></div>
          <div style="width:60%;height:2px;background:${slide.bgClass==='slide-dark'?'rgba(255,255,255,0.18)':'rgba(0,0,0,0.12)'};border-radius:1px;margin-bottom:4px"></div>
          <div style="display:flex;gap:3px;flex:1">
            <div style="flex:1;border-radius:3px;background:${slide.bgClass==='slide-dark'?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.04)'}"></div>
            <div style="flex:1;border-radius:3px;background:${slide.bgClass==='slide-dark'?'rgba(255,107,44,0.12)':'rgba(255,107,44,0.08)'}"></div>
          </div>
        </div>
        <div class="thumb-num">${index + 1}</div>
        <div class="thumb-title">${slide.shortTitle || slide.title}</div>
      `;

      thumb.addEventListener('click', () => {
        goToSlide(index);
        closeOverview();
      });
      thumb.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToSlide(index);
          closeOverview();
        }
      });

      overviewGrid.appendChild(thumb);
    });
  }

  function updateOverviewActiveThumb() {
    const thumbs = overviewGrid.querySelectorAll('.overview-thumb');
    thumbs.forEach((t, i) => {
      t.classList.toggle('active-thumb', i === currentSlide);
    });
  }

  function openOverview() {
    isOverviewOpen = true;
    overviewModal.classList.remove('hidden');
    updateOverviewActiveThumb();
    btnOverview.setAttribute('aria-pressed', 'true');
    btnCloseOverview.focus();
  }

  function closeOverview() {
    isOverviewOpen = false;
    overviewModal.classList.add('hidden');
    btnOverview.setAttribute('aria-pressed', 'false');
    btnOverview.focus();
  }

  function toggleOverview() {
    isOverviewOpen ? closeOverview() : openOverview();
  }

  // ── Fullscreen ────────────────────────────────
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  document.addEventListener('fullscreenchange', () => {
    const isFS = !!document.fullscreenElement;
    btnFullscreen.setAttribute('aria-pressed', String(isFS));
    btnFullscreen.innerHTML = isFS
      ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 9L4 4m0 0v4m0-4h4m6 0l5-5m0 0v4m0-4h-4M9 15l-5 5m0 0v-4m0 4h4m6 0l5 5m0 0v-4m0 4h-4"/></svg>`
      : `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>`;
  });

  // ── Touch ─────────────────────────────────────
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', e => {
    if (isOverviewOpen) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dx) > 50) {
      dx < 0 ? nextSlide() : prevSlide();
    }
  }, { passive: true });

  // ── Keyboard ──────────────────────────────────
  document.addEventListener('keydown', e => {
    // Don't intercept when typing
    const tag = document.activeElement.tagName.toLowerCase();
    if (['input','textarea','select'].includes(tag)) return;
    if (document.activeElement.isContentEditable) return;

    if (isOverviewOpen) {
      if (e.key === 'Escape') { closeOverview(); return; }
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case ' ':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        prevSlide();
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(TOTAL - 1);
        break;
      case 'Escape':
        if (helpModal && !helpModal.classList.contains('hidden')) { closeHelp(); break; }
        if (document.fullscreenElement) toggleFullscreen();
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
      case 'o':
      case 'O':
        toggleOverview();
        break;
      case '?':
        openHelp();
        break;
    }
  });

  // ── Help Modal ────────────────────────────────
  function openHelp() {
    helpModal.classList.remove('hidden');
    btnCloseHelp && btnCloseHelp.focus();
  }
  function closeHelp() {
    helpModal.classList.add('hidden');
    btnHelp && btnHelp.focus();
  }

  // ── Button events ─────────────────────────────
  function attachEvents() {
    btnPrev.addEventListener('click', prevSlide);
    btnNext.addEventListener('click', nextSlide);
    btnOverview.addEventListener('click', toggleOverview);
    btnFullscreen.addEventListener('click', toggleFullscreen);
    btnCloseOverview.addEventListener('click', closeOverview);
    if (btnHelp) btnHelp.addEventListener('click', openHelp);
    if (btnAiSkool) {
      btnAiSkool.addEventListener('click', () => {
        const idx = YCI_SLIDES.findIndex(s => s.id === 'ai-skool-numbers');
        if (idx !== -1) goToSlide(idx);
      });
    }
    if (btnCloseHelp) btnCloseHelp.addEventListener('click', closeHelp);
    if (helpModal) helpModal.addEventListener('click', e => { if (e.target === helpModal) closeHelp(); });

    // Close overview on backdrop click
    overviewModal.addEventListener('click', e => {
      if (e.target === overviewModal) closeOverview();
    });
  }

  // ── Boot ──────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
