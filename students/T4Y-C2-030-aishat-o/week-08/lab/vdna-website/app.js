/* ==========================================================================
   VDNA HOME — Interactive Spiral Identity Engine, Marketing Product
   Design Applicator, and VDNA App Vibe Matcher
   ========================================================================== */

(() => {
  'use strict';

  let autoplayRefreshScheduled = false;

  function refreshAutoplayVideos() {
    autoplayRefreshScheduled = false;
    document.querySelectorAll('video[data-autoplay]').forEach((video) => {
      const rect = video.getBoundingClientRect();
      const isVisible = rect.bottom > -120 && rect.top < window.innerHeight + 120 &&
        rect.right > -120 && rect.left < window.innerWidth + 120;
      if (!isVisible || video.hidden || document.hidden) {
        video.pause();
        return;
      }

      if (video.paused) {
        const playPromise = video.play();
        if (playPromise) playPromise.catch(() => {
          if (!video.hasAttribute('aria-hidden')) video.controls = true;
        });
      }
    });
  }

  function scheduleAutoplayRefresh() {
    if (autoplayRefreshScheduled) return;
    autoplayRefreshScheduled = true;
    window.requestAnimationFrame(refreshAutoplayVideos);
  }

  function registerAutoplayVideo(video) {
    if (!video) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('data-autoplay', '');
    scheduleAutoplayRefresh();
  }

  document.querySelectorAll('video[data-autoplay]').forEach(registerAutoplayVideo);
  refreshAutoplayVideos();
  window.addEventListener('scroll', scheduleAutoplayRefresh, { passive: true });
  window.addEventListener('resize', scheduleAutoplayRefresh);
  document.addEventListener('visibilitychange', scheduleAutoplayRefresh);

  function initializeMediaSlideshows() {
    document.querySelectorAll('[data-media-slideshow]').forEach((gallery) => {
      const slides = Array.from(gallery.querySelectorAll('[data-slide]'));
      if (!slides.length) return;

      const status = gallery.querySelector('[data-slide-status]');
      const pauseButton = gallery.querySelector('[data-slide-toggle]');
      const duration = Math.max(1000, Number(gallery.dataset.imageDuration) || 5000);
      let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
      let timer = null;
      let isPaused = false;
      let isVisible = !('IntersectionObserver' in window);

      function clearTimer() {
        window.clearTimeout(timer);
        timer = null;
      }

      function activeVideo() {
        return slides[activeIndex].querySelector('[data-slide-video]');
      }

      function updateStatus() {
        if (status) status.textContent = `Slide ${activeIndex + 1} of ${slides.length}`;
      }

      function startActiveSlide() {
        clearTimer();
        if (isPaused || !isVisible || document.hidden) {
          activeVideo()?.pause();
          return;
        }

        const video = activeVideo();
        if (video) {
          video.muted = true;
          const playPromise = video.play();
          if (playPromise) playPromise.catch(() => {
            if (slides[activeIndex].hidden) return;
            video.controls = true;
            if (status) status.textContent = `Slide ${activeIndex + 1} of ${slides.length} · use the video controls or Next`;
          });
        } else {
          timer = window.setTimeout(() => showSlide(activeIndex + 1), duration);
        }
      }

      function showSlide(nextIndex) {
        clearTimer();
        const previousVideo = activeVideo();
        if (previousVideo) {
          previousVideo.pause();
          if (previousVideo.readyState > 0) previousVideo.currentTime = 0;
        }

        activeIndex = (nextIndex + slides.length) % slides.length;
        slides.forEach((slide, index) => {
          const isActive = index === activeIndex;
          slide.hidden = !isActive;
          slide.classList.toggle('is-active', isActive);
          slide.setAttribute('aria-hidden', String(!isActive));
        });
        updateStatus();
        startActiveSlide();
      }

      gallery.querySelector('[data-slide-previous]')?.addEventListener('click', () => showSlide(activeIndex - 1));
      gallery.querySelector('[data-slide-next]')?.addEventListener('click', () => showSlide(activeIndex + 1));
      pauseButton?.addEventListener('click', () => {
        isPaused = !isPaused;
        pauseButton.textContent = isPaused ? 'Resume slides' : 'Pause slides';
        pauseButton.setAttribute('aria-pressed', String(isPaused));
        startActiveSlide();
      });

      slides.forEach((slide) => {
        const video = slide.querySelector('[data-slide-video]');
        if (!video) return;
        video.addEventListener('ended', () => {
          if (slides[activeIndex] === slide && !isPaused) showSlide(activeIndex + 1);
        });
        video.addEventListener('error', () => {
          if (slides[activeIndex] !== slide || isPaused) return;
          if (status) status.textContent = `Slide ${activeIndex + 1} of ${slides.length} · clip unavailable; advancing shortly`;
          timer = window.setTimeout(() => showSlide(activeIndex + 1), duration);
        });
      });

      document.addEventListener('visibilitychange', startActiveSlide);
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          startActiveSlide();
        }, { rootMargin: '120px' });
        observer.observe(gallery);
      }

      showSlide(activeIndex);
    });
  }

  initializeMediaSlideshows();

  // State
  const state = {
    tightness: 42,
    strands: 2,
    strokeWidth: 2.4,
    primaryColor: '#e2c792',
    secondaryColor: '#c9a86c',
    paletteName: 'Champagne Gold',
    presetLabel: 'Soft Life · Calm Flow',
    customDesignDataUrl: 'assets/videos/kinetic-indigo.mp4',
    heroAngle: 0
  };

  // DOM Elements
  const heroCanvas = document.getElementById('heroSpiralCanvas');
  const engineCanvas = document.getElementById('spiralEngineCanvas');
  const heroCustomImg = document.getElementById('heroCustomDesignImg');
  const heroCaptionTag = document.getElementById('heroCaptionTag');
  const heroCaptionText = document.getElementById('heroCaptionText');

  const tightnessRange = document.getElementById('tightnessRange');
  const strandsRange = document.getElementById('strandsRange');
  const strokeRange = document.getElementById('strokeRange');

  const tightnessVal = document.getElementById('tightnessVal');
  const strandsVal = document.getElementById('strandsVal');
  const strokeVal = document.getElementById('strokeVal');
  const paletteNameEl = document.getElementById('paletteName');
  const dnaSequenceCode = document.getElementById('dnaSequenceCode');
  const dnaProfileLabel = document.getElementById('dnaProfileLabel');

  const deedCode = document.getElementById('deedCode');
  const deedPalette = document.getElementById('deedPalette');
  const dnaPresetInput = document.getElementById('dnaPresetInput');

  const productImages = document.querySelectorAll('.js-product-design');
  const dropzoneThumbImg = document.getElementById('dropzoneThumbImg');
  const activeDesignTitle = document.getElementById('activeDesignTitle');
  const activeDesignSubtitle = document.getElementById('activeDesignSubtitle');

  // ------------------------------------------------------------------------
  // 1. Spiral Renderer (Shared Canvas Engine)
  // ------------------------------------------------------------------------
  function drawSpiral(canvas, opts = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.min(w, h) * 0.43;

    ctx.clearRect(0, 0, w, h);

    // Subtle concentric DNA guide rings
    ctx.save();
    for (let r = 0.35; r <= 1.0; r += 0.32) {
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
    }
    ctx.restore();

    const turns = 2.2 + (state.tightness / 100) * 5.2;
    const totalSteps = 460;
    const rotOffset = opts.rotation || 0;

    for (let s = 0; s < state.strands; s++) {
      const strandAngle = (Math.PI * 2 * s) / state.strands + rotOffset;
      const isPrimary = s % 2 === 0;

      ctx.beginPath();
      for (let i = 0; i <= totalSteps; i++) {
        const t = i / totalSteps;
        const angle = t * turns * Math.PI * 2 + strandAngle;
        const wave = Math.sin(t * Math.PI * 6) * (1 - state.tightness / 110) * 5;
        const radius = t * maxR + wave;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR);
      grad.addColorStop(0, isPrimary ? state.primaryColor : state.secondaryColor);
      grad.addColorStop(0.75, isPrimary ? state.secondaryColor : 'rgba(246,244,239,0.55)');
      grad.addColorStop(1, 'rgba(201,168,108,0.12)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = isPrimary ? state.strokeWidth : Math.max(1.1, state.strokeWidth * 0.58);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Center DNA nucleus
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = state.primaryColor;
    ctx.fill();
  }

  function animateHero() {
    if (!state.customDesignDataUrl) {
      state.heroAngle += 0.0032;
      drawSpiral(heroCanvas, { rotation: state.heroAngle });
    }
    requestAnimationFrame(animateHero);
  }

  // Export current Engine Canvas as Data URL so it can project onto all 5 marketing products
  function exportEngineToProducts(label) {
    if (!engineCanvas) return;
    const dataUrl = engineCanvas.toDataURL('image/png');
    applyDesignAcrossProducts(dataUrl, label || `Generated VDNA (${dnaSequenceCode.textContent})`);
  }

  function updateReadouts() {
    tightnessVal.textContent = `${state.tightness}%`;
    strandsVal.textContent = `${state.strands} ${state.strands === 1 ? 'Strand' : 'Strands'}`;
    strokeVal.textContent = `${state.strokeWidth.toFixed(1)} px`;
    paletteNameEl.textContent = state.paletteName;

    const paletteTag = state.paletteName.split(' ')[1]?.toUpperCase() || 'GOLD';
    const tierTag = state.tightness > 68 ? 'KN' : state.tightness < 36 ? 'SL' : 'AR';
    const code = `VDNA-${tierTag}-0${state.tightness}-${paletteTag}`;

    dnaSequenceCode.textContent = code;
    dnaProfileLabel.textContent = state.presetLabel;
    deedCode.textContent = code;
    deedPalette.textContent = state.paletteName.toUpperCase();
    dnaPresetInput.value = code;

    drawSpiral(engineCanvas);
  }

  // ------------------------------------------------------------------------
  // 2. Presets & Controls
  // ------------------------------------------------------------------------
  const presets = {
    calm: {
      tightness: 30,
      strands: 2,
      strokeWidth: 2.2,
      label: 'Calm & Solace · Loose Flow'
    },
    softlife: {
      tightness: 42,
      strands: 2,
      strokeWidth: 2.4,
      label: 'Soft Life · Balanced Silk'
    },
    kinetic: {
      tightness: 84,
      strands: 4,
      strokeWidth: 2.0,
      label: 'High Energy · Tight Kinetic'
    },
    architectural: {
      tightness: 58,
      strands: 1,
      strokeWidth: 3.4,
      label: 'Architectural · Structural Relief'
    }
  };

  document.querySelectorAll('#presetButtons .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#presetButtons .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const p = presets[btn.dataset.preset];
      if (!p) return;
      state.tightness = p.tightness;
      state.strands = p.strands;
      state.strokeWidth = p.strokeWidth;
      state.presetLabel = p.label;

      tightnessRange.value = p.tightness;
      strandsRange.value = p.strands;
      strokeRange.value = Math.round(p.strokeWidth * 10);
      updateReadouts();
    });
  });

  tightnessRange?.addEventListener('input', (e) => {
    state.tightness = Number(e.target.value);
    state.presetLabel =
      state.tightness > 68
        ? 'High Energy · Tight Vibrant'
        : state.tightness < 36
          ? 'Calm Spirit · Loose Organic'
          : 'Soft Life · Balanced Flow';
    updateReadouts();
  });

  strandsRange?.addEventListener('input', (e) => {
    state.strands = Number(e.target.value);
    updateReadouts();
  });

  strokeRange?.addEventListener('input', (e) => {
    state.strokeWidth = Number(e.target.value) / 10;
    updateReadouts();
  });

  document.querySelectorAll('#swatchRow .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#swatchRow .swatch-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.primaryColor = btn.dataset.color;
      state.secondaryColor = btn.dataset.secondary;
      state.paletteName = btn.dataset.name;
      updateReadouts();
    });
  });

  document.getElementById('applyGeneratedBtn')?.addEventListener('click', () => {
    exportEngineToProducts(`Generated VDNA (${dnaSequenceCode.textContent})`);
    document.getElementById('marketing-products')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ------------------------------------------------------------------------
  // 3. Apply User's Own Design Across All 5 Marketing Products
  // ------------------------------------------------------------------------
  function setMediaPreview(image, src) {
    if (!image) return;

    const video = image.parentElement?.querySelector('video.video-preview');
    if (video && /\.mp4(?:$|[?#])/i.test(src)) {
      image.hidden = true;
      video.hidden = false;
      if (video.getAttribute('src') !== src) {
        video.src = src;
        video.load();
      }
      registerAutoplayVideo(video);
      return;
    }

    if (video) {
      video.pause();
      video.hidden = true;
    }
    image.src = src;
    image.hidden = false;
  }

  function getDrawableMedia(image) {
    if (!image) return null;
    const video = image.parentElement?.querySelector('video.video-preview');
    if (video && !video.hidden) return video.readyState >= 2 ? video : null;
    return image.complete && image.naturalWidth > 0 ? image : null;
  }

  function applyDesignAcrossProducts(srcUrl, titleText) {
    state.customDesignDataUrl = srcUrl;
    productImages.forEach((img) => {
      setMediaPreview(img, srcUrl);
    });
    setMediaPreview(dropzoneThumbImg, srcUrl);
    if (activeDesignTitle) activeDesignTitle.textContent = `Active Artwork: ${titleText}`;
    if (activeDesignSubtitle) {
      activeDesignSubtitle.textContent =
        'Active across all 5 VDNA HOME marketing products below and in the hero showcase.';
    }

    if (heroCanvas && heroCustomImg) {
      heroCanvas.style.display = 'none';
      setMediaPreview(heroCustomImg, srcUrl);
      heroCustomImg.alt = `${titleText} spiral signature`;
      heroCaptionTag.textContent = 'FOUNDER SIGNATURE · LIVE MARKETING PREVIEW';
      heroCaptionText.textContent = titleText;
    }

    const arDesignImg = document.getElementById('arDesignImg');
    const arPatternBadge = document.getElementById('arActivePatternBadge');
    setMediaPreview(arDesignImg, srcUrl);
    if (arPatternBadge) arPatternBadge.textContent = titleText.toUpperCase();
  }

  function resetToDefaultDesign() {
    const defaultSrc = 'assets/videos/kinetic-indigo.mp4';
    document.querySelectorAll('#signatureStrip .sig-pill').forEach((p, idx) => {
      p.classList.toggle('is-active', idx === 0);
    });
    applyDesignAcrossProducts(defaultSrc, 'Kinetic Indigo Vortex');
  }

  document.querySelectorAll('#signatureStrip .sig-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#signatureStrip .sig-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      applyDesignAcrossProducts(pill.dataset.design, pill.dataset.title);
    });
  });

  function handleUploadedFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      applyDesignAcrossProducts(ev.target.result, file.name);
      closeAssetModal();
      document.getElementById('marketing-products')?.scrollIntoView({ behavior: 'smooth' });
    };
    reader.readAsDataURL(file);
  }

  ['globalDesignUpload', 'studioDesignUpload', 'modalDesignUpload'].forEach((id) => {
    const input = document.getElementById(id);
    input?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) handleUploadedFile(file);
    });
  });

  document.getElementById('resetDesignBtn')?.addEventListener('click', resetToDefaultDesign);

  // Drag & drop support on dropzone
  const dropzone = document.getElementById('designDropzone');
  if (dropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleUploadedFile(file);
    });
  }

  // ------------------------------------------------------------------------
  // 4. VDNA App Simulator ("Match Vibe to Usage")
  // ------------------------------------------------------------------------
  const vibeMap = {
    softlife: [
      { label: 'Wall Texture', value: 'Warm Travertine Limewash + Loose Gold Spiral', badge: '98% Match' },
      { label: 'Bedroom Bedding', value: 'Champagne Ivory 600-TC Sateen Jacquard', badge: 'Soft Finish' },
      { label: 'Architectural Feature', value: '3D-Printed Curved Headboard Alcove Relief', badge: 'Structural' },
      { label: 'Digital Frame & Mobile', value: 'Slow-Pulse Ambient Spiral · Evening Mode', badge: 'Synced' }
    ],
    solace: [
      { label: 'Wall Texture', value: 'Acoustic Matte Plaster · Wide-Arc Relief', badge: 'Calm Tone' },
      { label: 'Bedroom Bedding', value: 'Stonewashed Organic Linen + Tonal Embroidery', badge: 'Breathable' },
      { label: 'Architectural Feature', value: 'Recessed Indirect Cove Lighting Wall Panel', badge: 'Embedded' },
      { label: 'Digital Frame & Mobile', value: 'Low-Luminance Dusk Spiral Wallpaper', badge: 'Sleep Mode' }
    ],
    screaming: [
      { label: 'Wall Texture', value: 'Obsidian Venetian Plaster + High-Frequency Gold', badge: 'Statement' },
      { label: 'Bedroom Bedding', value: 'Charcoal Silk Trim + Sculpted Spiral Duvet', badge: '1-of-1' },
      { label: 'Architectural Feature', value: 'Brushed Brass & Composite 3D Wall Sculpture', badge: 'Architect Spec' },
      { label: 'Digital Frame & Mobile', value: '4K Kinetic Spiral + Registered IP Seal', badge: 'IP Asset' }
    ]
  };

  const appMappingList = document.getElementById('appMappingList');
  document.querySelectorAll('#vibeTabs .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#vibeTabs .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const items = vibeMap[btn.dataset.vibe] || vibeMap.softlife;
      if (!appMappingList) return;
      appMappingList.innerHTML = items
        .map(
          (item) => `
          <div class="app-mapping-item">
            <div>
              <small>${item.label}</small>
              <strong>${item.value}</strong>
            </div>
            <span class="app-mapping-badge">${item.badge}</span>
          </div>`
        )
        .join('');
    });
  });

  // ------------------------------------------------------------------------
  // 5. Tier Selection, Asset Modal, Mobile Nav & Commission Form
  // ------------------------------------------------------------------------
  const tierSelect = document.getElementById('tierSelect');
  document.querySelectorAll('[data-select-tier]').forEach((link) => {
    link.addEventListener('click', () => {
      if (tierSelect) tierSelect.value = link.dataset.selectTier;
    });
  });

  const assetModal = document.getElementById('assetRequestModal');
  function openAssetModal() {
    if (!assetModal) return;
    assetModal.classList.add('is-open');
    assetModal.setAttribute('aria-hidden', 'false');
  }
  function closeAssetModal() {
    if (!assetModal) return;
    assetModal.classList.remove('is-open');
    assetModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openAssetRequestBtn')?.addEventListener('click', openAssetModal);
  document.getElementById('openAssetRequestBtn2')?.addEventListener('click', openAssetModal);
  document.getElementById('closeModalBtn')?.addEventListener('click', closeAssetModal);
  document.getElementById('closeModalBtn2')?.addEventListener('click', closeAssetModal);
  assetModal?.addEventListener('click', (e) => {
    if (e.target === assetModal) closeAssetModal();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Commission Form Submission
  const commissionForm = document.getElementById('commissionForm');
  const formStatus = document.getElementById('formStatus');
  commissionForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const tier = tierSelect.value;
    const vibe = document.getElementById('vibeSelect').value;
    const code = dnaPresetInput.value;
    const notes = document.getElementById('projectNotes').value.trim();
    const subject = encodeURIComponent(`VDNA Enquiry: ${tier} — ${name}`);
    const body = encodeURIComponent([
      'Product placement, collaboration, or commission enquiry',
      '',
      `Name: ${name}`,
      `Reply email: ${email}`,
      `Service: ${tier}`,
      `Preferred style: ${vibe}`,
      `Active VDNA code: ${code}`,
      '',
      'Project notes:',
      notes || '(none provided)'
    ].join('\n'));

    if (formStatus) {
      formStatus.style.display = 'block';
      formStatus.textContent = `Your email draft is ready for Olanrewajuaishat229@gmail.com. Review the details and press Send to submit your enquiry.`;
    }
    window.location.href = `mailto:Olanrewajuaishat229@gmail.com?subject=${subject}&body=${body}`;
  });

  // ------------------------------------------------------------------------
  // 6. Augmented Reality (AR) Room Studio
  // ------------------------------------------------------------------------
  const arViewport = document.getElementById('arViewport');
  const arRoomBgImg = document.getElementById('arRoomBgImg');
  const arCameraVideo = document.getElementById('arCameraVideo');
  const arDesignAnchor = document.getElementById('arDesignAnchor');
  const arDesignImg = document.getElementById('arDesignImg');
  const arHudTelemetry = document.getElementById('arHudTelemetry');
  const arHudModeBadge = document.getElementById('arHudModeBadge');
  const arActivePatternBadge = document.getElementById('arActivePatternBadge');
  const arStatusNote = document.getElementById('arStatusNote');
  const arCameraToggleBtn = document.getElementById('arCameraToggleBtn');
  const arSpatialToggleBtn = document.getElementById('arSpatialToggleBtn');
  const arSpatialOverlay = document.getElementById('arSpatialOverlay');
  const arSpatialReadout = document.getElementById('arSpatialReadout');
  const arSpatialEndBtn = document.getElementById('arSpatialEndBtn');

  const arResizeHandle = document.getElementById('arResizeHandle');
  const arSnapV = document.getElementById('arSnapV');
  const arSnapH = document.getElementById('arSnapH');
  const arQuickSizeReadout = document.getElementById('arQuickSizeReadout');
  const arFavList = document.getElementById('arFavList');
  const arFavCount = document.getElementById('arFavCount');

  const arScaleRange = document.getElementById('arScaleRange');
  const arTiltRange = document.getElementById('arTiltRange');
  const arRotateRange = document.getElementById('arRotateRange');
  const arOpacityRange = document.getElementById('arOpacityRange');

  const arState = {
    surface: 'rug',
    blend: 'mockup',
    x: 0,
    y: 88,
    scale: 105,
    tilt: 58,
    rotate: 0,
    opacity: 94,
    stream: null,
    xrSession: null,
    xrCanvas: null,
    xrPlacementMatrix: null,
    xrLatestHitMatrix: null,
    xrMeasurementStart: null,
    xrLastMeasurement: null,
    dragging: false,
    resizing: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    origScale: 105,
    favorites: []
  };

  function clampScale(val) {
    return Math.min(175, Math.max(40, Math.round(val)));
  }

  function updateArTransform() {
    if (!arDesignAnchor) return;

    // Depth-aware room perspective: moving higher toward the horizon naturally scales down slightly
    const depthMultiplier =
      arState.surface === 'rug'
        ? Math.min(1.16, Math.max(0.78, 1 + ((arState.y - 70) / 420) * 0.18))
        : 1;
    const effectiveScale = (arState.scale / 100) * depthMultiplier;

    arDesignAnchor.style.transform =
      `translate3d(${arState.x}px, ${arState.y}px, 0) ` +
      `rotateX(${arState.tilt}deg) rotateZ(${arState.rotate}deg) scale(${effectiveScale.toFixed(3)})`;
    arDesignAnchor.style.opacity = String(arState.opacity / 100);

    document.getElementById('arScaleVal').textContent = `${arState.scale}%`;
    document.getElementById('arTiltVal').textContent = `${arState.tilt}°`;
    document.getElementById('arRotateVal').textContent = `${arState.rotate}°`;
    document.getElementById('arOpacityVal').textContent = `${arState.opacity}%`;
    if (arScaleRange) arScaleRange.value = arState.scale;
    if (arTiltRange) arTiltRange.value = arState.tilt;

    if (arQuickSizeReadout) {
      const spatialWidth = (1.6 * arState.scale / 100).toFixed(2);
      arQuickSizeReadout.textContent = arState.xrSession
        ? `${arState.scale}% · ${spatialWidth} m nominal`
        : `${arState.scale}% · visual scale`;
    }

    const surfaceLabels = {
      rug: 'FLOOR RUG',
      wall: 'WALL MURAL',
      relief: '3D RELIEF'
    };
    if (arHudTelemetry) {
      arHudTelemetry.textContent = `SURFACE: ${surfaceLabels[arState.surface]} · TILT ${arState.tilt}° · SCALE ${arState.scale}%`;
    }

    // Center alignment snap guide visual feedback while dragging
    if (arSnapV) arSnapV.classList.toggle('is-visible', arState.dragging && Math.abs(arState.x) <= 12);
    if (arSnapH) arSnapH.classList.toggle('is-visible', arState.dragging && Math.abs(arState.y) <= 12);
  }

  function setArSurface(surface) {
    arState.surface = surface;
    arDesignAnchor?.classList.remove('is-rug', 'is-wall', 'is-relief');
    arDesignAnchor?.classList.add(`is-${surface}`);

    if (surface === 'rug') {
      arState.tilt = 58;
      arState.x = 0;
      arState.y = 88;
      arState.scale = 105;
    } else if (surface === 'wall') {
      arState.tilt = 6;
      arState.x = 0;
      arState.y = -48;
      arState.scale = 95;
    } else {
      arState.tilt = 12;
      arState.x = 0;
      arState.y = -32;
      arState.scale = 85;
    }
    if (arScaleRange) arScaleRange.value = arState.scale;
    if (arTiltRange) arTiltRange.value = arState.tilt;
    updateArTransform();
  }

  document.querySelectorAll('#arSurfaceTabs .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#arSurfaceTabs .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      setArSurface(btn.dataset.surface);
    });
  });

  document.querySelectorAll('#arDesignQuickTabs .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#arDesignQuickTabs .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      setMediaPreview(arDesignImg, btn.dataset.arDesign);
      if (arActivePatternBadge) arActivePatternBadge.textContent = btn.dataset.arName.toUpperCase();
    });
  });

  document.querySelectorAll('#arRoomPresets .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopArCamera();
      document.querySelectorAll('#arRoomPresets .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      setMediaPreview(arRoomBgImg, btn.dataset.room);
      if (arHudModeBadge) arHudModeBadge.textContent = 'ROOM SIMULATOR';
      if (arStatusNote) arStatusNote.textContent = '';
    });
  });

  document.getElementById('arRoomUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopArCamera();
    const reader = new FileReader();
    reader.onload = (ev) => {
      setMediaPreview(arRoomBgImg, ev.target.result);
      if (arHudModeBadge) arHudModeBadge.textContent = 'CUSTOM ROOM PHOTO';
      if (arStatusNote) arStatusNote.textContent = `Loaded room photo: ${file.name}`;
    };
    reader.readAsDataURL(file);
  });

  function stopArCamera() {
    if (arState.stream) {
      arState.stream.getTracks().forEach((t) => t.stop());
      arState.stream = null;
    }
    if (arCameraVideo) {
      arCameraVideo.srcObject = null;
      arCameraVideo.style.display = 'none';
    }
    if (arCameraToggleBtn) arCameraToggleBtn.textContent = 'Use Live Camera Preview';
  }

  function setSpatialARStatus(message) {
    if (arStatusNote) arStatusNote.textContent = message;
    if (arSpatialReadout) arSpatialReadout.textContent = message;
  }

  async function checkSpatialARSupport() {
    if (!arSpatialToggleBtn) return;
    if (!window.isSecureContext) {
      arSpatialToggleBtn.textContent = 'Spatial AR Requires HTTPS';
      setSpatialARStatus('Spatial AR needs a secure HTTPS website. The room simulator and photo preview remain available here.');
      return;
    }
    if (!navigator.xr || typeof navigator.xr.isSessionSupported !== 'function') {
      arSpatialToggleBtn.textContent = 'Spatial AR Not Available';
      setSpatialARStatus('This browser does not support WebXR immersive AR. Use the room simulator or upload a room photo.');
      return;
    }

    try {
      const supported = await navigator.xr.isSessionSupported('immersive-ar');
      arSpatialToggleBtn.disabled = !supported;
      arSpatialToggleBtn.textContent = supported ? 'Start Spatial AR' : 'Spatial AR Not Available';
      setSpatialARStatus(supported
        ? 'Spatial AR is available on this device. Start it to detect a surface and preview a tracked placement.'
        : 'No AR-capable device or runtime was detected. Use the room simulator or upload a room photo.');
    } catch (error) {
      arSpatialToggleBtn.disabled = true;
      arSpatialToggleBtn.textContent = 'Spatial AR Not Available';
      setSpatialARStatus(`Could not check Spatial AR support: ${error.message}`);
    }
  }

  function multiplyXRMatrix(a, b) {
    const result = new Float32Array(16);
    for (let column = 0; column < 4; column += 1) {
      for (let row = 0; row < 4; row += 1) {
        result[column * 4 + row] =
          a[row] * b[column * 4] +
          a[4 + row] * b[column * 4 + 1] +
          a[8 + row] * b[column * 4 + 2] +
          a[12 + row] * b[column * 4 + 3];
      }
    }
    return result;
  }

  function createXRShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Could not create the Spatial AR shader.');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) || 'Unknown shader compilation error.';
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }

  function createXRRenderer(gl) {
    const vertexShader = createXRShader(gl, gl.VERTEX_SHADER, `
      attribute vec3 aPosition;
      attribute vec2 aTexCoord;
      uniform mat4 uMatrix;
      varying vec2 vTexCoord;
      void main() {
        gl_Position = uMatrix * vec4(aPosition, 1.0);
        vTexCoord = aTexCoord;
      }
    `);
    const fragmentShader = createXRShader(gl, gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D uTexture;
      uniform float uOpacity;
      varying vec2 vTexCoord;
      void main() {
        vec4 color = texture2D(uTexture, vTexCoord);
        gl_FragColor = vec4(color.rgb, color.a * uOpacity);
      }
    `);
    const program = gl.createProgram();
    if (!program) throw new Error('Could not create the Spatial AR renderer.');
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const message = gl.getProgramInfoLog(program) || 'Unknown renderer linking error.';
      gl.deleteProgram(program);
      throw new Error(message);
    }

    const positions = gl.createBuffer();
    const texCoords = gl.createBuffer();
    const texture = gl.createTexture();
    if (!positions || !texCoords || !texture) {
      throw new Error('Could not allocate Spatial AR drawing resources.');
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, positions);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -0.5, 0, -0.5, 0.5, 0, -0.5,
      -0.5, 0, 0.5, 0.5, 0, 0.5
    ]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, texCoords);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      0, 1, 1, 1, 0, 0, 1, 0
    ]), gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    return {
      program,
      positions,
      texCoords,
      texture,
      positionLocation: gl.getAttribLocation(program, 'aPosition'),
      texCoordLocation: gl.getAttribLocation(program, 'aTexCoord'),
      matrixLocation: gl.getUniformLocation(program, 'uMatrix'),
      opacityLocation: gl.getUniformLocation(program, 'uOpacity'),
      textureLocation: gl.getUniformLocation(program, 'uTexture')
    };
  }

  function readDetectedPlane(frame, referenceSpace, hitPosition) {
    if (!hitPosition || !frame.detectedPlanes) return null;
    let nearest = null;
    let nearestDistance = Infinity;

    frame.detectedPlanes.forEach((plane) => {
      const pose = frame.getPose(plane.planeSpace, referenceSpace);
      if (!pose) return;
      const matrix = pose.transform.matrix;
      const inverse = pose.transform.inverse.matrix;
      const localPoint = {
        x: inverse[0] * hitPosition.x + inverse[4] * hitPosition.y + inverse[8] * hitPosition.z + inverse[12],
        y: inverse[1] * hitPosition.x + inverse[5] * hitPosition.y + inverse[9] * hitPosition.z + inverse[13],
        z: inverse[2] * hitPosition.x + inverse[6] * hitPosition.y + inverse[10] * hitPosition.z + inverse[14]
      };
      const distance = Math.abs(localPoint.y);
      const points = Array.from(plane.polygon || []);
      let containsHit = distance < 0.15;
      if (containsHit && points.length >= 3) {
        const axes = ['x', 'y', 'z'].map((axis) => ({
          axis,
          span: Math.max(...points.map((point) => point[axis])) - Math.min(...points.map((point) => point[axis]))
        })).sort((a, b) => b.span - a.span).slice(0, 2).map((axis) => axis.axis);
        const [horizontal, vertical] = axes;
        let inside = false;
        for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
          const current = points[i];
          const previous = points[j];
          const crosses = (current[vertical] > localPoint[vertical]) !== (previous[vertical] > localPoint[vertical]) &&
            localPoint[horizontal] <
              ((previous[horizontal] - current[horizontal]) *
                (localPoint[vertical] - current[vertical])) /
                (previous[vertical] - current[vertical]) + current[horizontal];
          if (crosses) inside = !inside;
        }
        containsHit = inside;
      }
      if (containsHit && distance < nearestDistance) {
        nearestDistance = distance;
        nearest = { plane, pose, points };
      }
    });

    if (!nearest) return null;
    const normalY = nearest.pose.transform.matrix[5];
    const surface = nearest.plane.orientation === 'vertical'
      ? 'Wall'
      : nearest.plane.orientation === 'horizontal'
        ? (normalY === undefined || normalY >= 0 ? 'Floor or horizontal surface' : 'Ceiling')
        : 'Detected surface';
    const points = nearest.points;
    if (points.length < 3) return { surface };
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);
    const zs = points.map((point) => point.z);
    const dimensions = [
      Math.max(...xs) - Math.min(...xs),
      Math.max(...ys) - Math.min(...ys),
      Math.max(...zs) - Math.min(...zs)
    ].sort((a, b) => b - a);
    return { surface, dimensions: `${dimensions[0].toFixed(1)} × ${dimensions[1].toFixed(1)} m` };
  }

  function drawXRFrame(gl, renderer, frame, referenceSpace, hitTestSource) {
    const session = frame.session;
    if (arState.xrSession !== session) return;
    session.requestAnimationFrame((time, nextFrame) => {
      drawXRFrame(gl, renderer, nextFrame, referenceSpace, hitTestSource);
    });

    const hit = frame.getHitTestResults(hitTestSource)[0];
    const hitPose = hit && hit.getPose(referenceSpace);
    arState.xrLatestHitMatrix = hitPose ? new Float32Array(hitPose.transform.matrix) : null;

    let readout = 'Aim at a floor or wall. When the surface is detected, tap once to place VDNA.';
    if (hitPose) {
      const plane = readDetectedPlane(frame, referenceSpace, hitPose.transform.position);
      readout = plane
        ? `${plane.surface} detected${plane.dimensions ? ` · estimated plane ${plane.dimensions}` : ''}. Tap to place VDNA.`
        : 'Surface tracked. Tap to place VDNA; plane type is unavailable on this device.';
    }
    if (arState.xrMeasurementStart) {
      readout = 'Measurement started. Aim at a second point and tap to estimate the distance.';
    } else if (arState.xrLastMeasurement) {
      readout = `${arState.xrLastMeasurement} Tap two more points to measure another distance.`;
    } else if (arState.xrPlacementMatrix) {
      readout = 'VDNA is placed. Tap two points to estimate their distance in metres.';
    }
    if (arSpatialReadout && arSpatialReadout.textContent !== readout) {
      arSpatialReadout.textContent = readout;
    }

    const source = getDrawableMedia(arDesignImg);
    if (!source || (source instanceof HTMLVideoElement && source.readyState < 2)) return;
    const sourceWidth = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
    const sourceHeight = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
    if (!sourceWidth || !sourceHeight) return;

    gl.bindTexture(gl.TEXTURE_2D, renderer.texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    const aspect = sourceWidth / sourceHeight;
    const uMin = aspect > 1 ? (1 - 1 / aspect) / 2 : 0;
    const uMax = aspect > 1 ? 1 - uMin : 1;
    const vMin = aspect < 1 ? (1 - aspect) / 2 : 0;
    const vMax = aspect < 1 ? 1 - vMin : 1;
    gl.bindBuffer(gl.ARRAY_BUFFER, renderer.texCoords);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      uMin, vMax, uMax, vMax, uMin, vMin, uMax, vMin
    ]), gl.STATIC_DRAW);

    const pose = frame.getViewerPose(referenceSpace);
    if (!pose) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, session.renderState.baseLayer.framebuffer);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(renderer.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, renderer.positions);
    gl.enableVertexAttribArray(renderer.positionLocation);
    gl.vertexAttribPointer(renderer.positionLocation, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, renderer.texCoords);
    gl.enableVertexAttribArray(renderer.texCoordLocation);
    gl.vertexAttribPointer(renderer.texCoordLocation, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, renderer.texture);
    gl.uniform1i(renderer.textureLocation, 0);

    const poseMatrix = arState.xrPlacementMatrix || arState.xrLatestHitMatrix;
    if (!poseMatrix) return;
    const normalMatrix = new Float32Array(poseMatrix);
    const normalOffset = 0.006;
    normalMatrix[12] += normalMatrix[4] * normalOffset;
    normalMatrix[13] += normalMatrix[5] * normalOffset;
    normalMatrix[14] += normalMatrix[6] * normalOffset;
    const size = 1.6 * (arState.scale / 100);
    const scaleMatrix = new Float32Array([
      size, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, size, 0,
      0, 0, 0, 1
    ]);
    const modelMatrix = multiplyXRMatrix(normalMatrix, scaleMatrix);
    gl.uniform1f(renderer.opacityLocation, arState.xrPlacementMatrix ? arState.opacity / 100 : 0.45);

    pose.views.forEach((view) => {
      const viewport = session.renderState.baseLayer.getViewport(view);
      gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
      const viewMatrix = view.transform.inverse.matrix;
      const viewProjection = multiplyXRMatrix(view.projectionMatrix, viewMatrix);
      const mvp = multiplyXRMatrix(viewProjection, modelMatrix);
      gl.uniformMatrix4fv(renderer.matrixLocation, false, mvp);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }

  async function startSpatialAR() {
    if (!navigator.xr || !arSpatialToggleBtn || !arSpatialOverlay) return;
    let session = null;
    try {
      arSpatialToggleBtn.disabled = true;
      stopArCamera();
      arSpatialOverlay.hidden = false;
      session = await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test', 'dom-overlay'],
        optionalFeatures: ['plane-detection'],
        domOverlay: { root: arSpatialOverlay }
      });
      arState.xrSession = session;
      updateArTransform();
      arState.xrPlacementMatrix = null;
      arState.xrLatestHitMatrix = null;
      arState.xrMeasurementStart = null;
      arState.xrLastMeasurement = null;

      const canvas = document.createElement('canvas');
      canvas.className = 'webxr-render-canvas';
      document.body.appendChild(canvas);
      arState.xrCanvas = canvas;
      const gl = canvas.getContext('webgl', { alpha: true, antialias: true, xrCompatible: true });
      if (!gl) throw new Error('This browser could not create a WebGL context for Spatial AR.');
      await gl.makeXRCompatible();
      const renderer = createXRRenderer(gl);
      session.updateRenderState({ baseLayer: new XRWebGLLayer(session, gl) });
      const referenceSpace = await session.requestReferenceSpace('local-floor')
        .catch(() => session.requestReferenceSpace('local'));
      const viewerSpace = await session.requestReferenceSpace('viewer');
      const hitTestSource = await session.requestHitTestSource({ space: viewerSpace });
      session.addEventListener('select', () => {
        const matrix = arState.xrLatestHitMatrix;
        if (!matrix) {
          setSpatialARStatus('No surface hit yet. Point at a visible floor or wall and try again.');
          return;
        }
        const point = { x: matrix[12], y: matrix[13], z: matrix[14] };
        if (!arState.xrPlacementMatrix) {
          arState.xrPlacementMatrix = new Float32Array(matrix);
          arState.xrLastMeasurement = null;
          setSpatialARStatus('VDNA placed on the tracked surface. Tap once to start a distance measurement.');
        } else if (!arState.xrMeasurementStart) {
          arState.xrMeasurementStart = point;
          arState.xrLastMeasurement = null;
          setSpatialARStatus('First measurement point saved. Aim at a second point and tap again.');
        } else {
          const start = arState.xrMeasurementStart;
          const distance = Math.hypot(point.x - start.x, point.y - start.y, point.z - start.z);
          arState.xrMeasurementStart = null;
          arState.xrLastMeasurement = `Estimated distance: ${distance.toFixed(2)} m. Tracking accuracy depends on your device and environment.`;
          setSpatialARStatus(arState.xrLastMeasurement);
        }
      });
      session.addEventListener('end', () => {
        if (arState.xrSession !== session) return;
        arState.xrSession = null;
        updateArTransform();
        arState.xrPlacementMatrix = null;
        arState.xrLatestHitMatrix = null;
        arState.xrMeasurementStart = null;
        arState.xrLastMeasurement = null;
        arState.xrCanvas?.remove();
        arState.xrCanvas = null;
        arSpatialOverlay.hidden = true;
        arSpatialToggleBtn.textContent = 'Start Spatial AR';
        arSpatialToggleBtn.disabled = false;
        if (arCameraToggleBtn) arCameraToggleBtn.disabled = false;
        if (arHudModeBadge) arHudModeBadge.textContent = 'ROOM SIMULATOR';
        setSpatialARStatus('Spatial AR ended. Your room simulator and photo preview are still available.');
      });
      arSpatialToggleBtn.textContent = 'Exit Spatial AR';
      arSpatialToggleBtn.disabled = false;
      if (arCameraToggleBtn) arCameraToggleBtn.disabled = true;
      if (arHudModeBadge) arHudModeBadge.textContent = 'SPATIAL AR · TRACKING';
      setSpatialARStatus('Move your device slowly to scan. Aim at a floor or wall; tap to place VDNA, then tap two points to measure.');
      session.requestAnimationFrame((time, frame) => {
        drawXRFrame(gl, renderer, frame, referenceSpace, hitTestSource);
      });
    } catch (error) {
      arState.xrSession = null;
      arState.xrPlacementMatrix = null;
      arState.xrLatestHitMatrix = null;
      arState.xrMeasurementStart = null;
      arState.xrLastMeasurement = null;
      arSpatialOverlay.hidden = true;
      arState.xrCanvas?.remove();
      arState.xrCanvas = null;
      arSpatialToggleBtn.disabled = false;
      arSpatialToggleBtn.textContent = 'Retry Spatial AR';
      if (arCameraToggleBtn) arCameraToggleBtn.disabled = false;
      if (arHudModeBadge) arHudModeBadge.textContent = 'ROOM SIMULATOR';
      if (session) {
        try {
          await session.end();
        } catch (endError) {
          setSpatialARStatus(`Spatial AR could not start (${error.message}); ending the partial session also failed (${endError.message}).`);
          return;
        }
      }
      setSpatialARStatus(`Spatial AR could not start: ${error.message}. Check device support, browser permissions, and HTTPS; use the simulator as a fallback.`);
    }
  }

  arSpatialToggleBtn?.addEventListener('click', async () => {
    if (arState.xrSession) {
      try {
        await arState.xrSession.end();
      } catch (error) {
        setSpatialARStatus(`Could not end the Spatial AR session: ${error.message}`);
      }
      return;
    }
    if (arSpatialToggleBtn.disabled) return;
    await startSpatialAR();
  });
  arSpatialEndBtn?.addEventListener('click', async () => {
    if (!arState.xrSession) return;
    try {
      await arState.xrSession.end();
    } catch (error) {
      setSpatialARStatus(`Could not end the Spatial AR session: ${error.message}`);
    }
  });
  checkSpatialARSupport();

  arCameraToggleBtn?.addEventListener('click', async () => {
    if (arState.stream) {
      stopArCamera();
      if (arHudModeBadge) arHudModeBadge.textContent = 'ROOM SIMULATOR';
      if (arStatusNote) arStatusNote.textContent = 'Camera preview stopped. Switched back to Room Simulator.';
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (arStatusNote) {
        arStatusNote.textContent = 'Camera API unavailable in this browser. Upload a room photo or test in Room Simulator.';
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      arState.stream = stream;
      if (arCameraVideo) {
        arCameraVideo.srcObject = stream;
        arCameraVideo.style.display = 'block';
      }
      arCameraToggleBtn.textContent = 'Stop Camera Preview';
      if (arHudModeBadge) arHudModeBadge.textContent = 'LIVE CAMERA PREVIEW';
      if (arStatusNote) arStatusNote.textContent = 'Camera preview active. This mode does not track real surfaces; use Spatial AR on a compatible device for that.';
    } catch (err) {
      if (arStatusNote) {
        arStatusNote.textContent = 'Camera access was denied or no camera was detected. You can upload any room photo below to preview AR.';
      }
    }
  });

  // Dragging AR Spiral inside Viewport + Direct Corner Resize + Wheel Resize
  arDesignAnchor?.addEventListener('pointerdown', (e) => {
    if (e.target === arResizeHandle) return;
    arState.dragging = true;
    arState.startX = e.clientX;
    arState.startY = e.clientY;
    arState.origX = arState.x;
    arState.origY = arState.y;
    arDesignAnchor.classList.add('is-dragging');
    arDesignAnchor.setPointerCapture(e.pointerId);
    updateArTransform();
  });

  arDesignAnchor?.addEventListener('pointermove', (e) => {
    if (!arState.dragging) return;
    let nextX = arState.origX + (e.clientX - arState.startX);
    let nextY = arState.origY + (e.clientY - arState.startY);
    // Gentle center snap assist within 8px
    if (Math.abs(nextX) < 8) nextX = 0;
    arState.x = Math.round(nextX);
    arState.y = Math.round(nextY);
    updateArTransform();
  });

  const endArDrag = () => {
    arState.dragging = false;
    arDesignAnchor?.classList.remove('is-dragging');
    arSnapV?.classList.remove('is-visible');
    arSnapH?.classList.remove('is-visible');
  };
  arDesignAnchor?.addEventListener('pointerup', endArDrag);
  arDesignAnchor?.addEventListener('pointercancel', endArDrag);

  // Corner Drag-Resize Handle
  arResizeHandle?.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    arState.resizing = true;
    arState.startX = e.clientX;
    arState.startY = e.clientY;
    arState.origScale = arState.scale;
    arDesignAnchor?.classList.add('is-dragging');
    arResizeHandle.setPointerCapture(e.pointerId);
  });

  arResizeHandle?.addEventListener('pointermove', (e) => {
    if (!arState.resizing) return;
    e.stopPropagation();
    const delta = (e.clientX - arState.startX + (e.clientY - arState.startY)) * 0.45;
    arState.scale = clampScale(arState.origScale + delta);
    updateArTransform();
  });

  const endArResize = (e) => {
    if (!arState.resizing) return;
    e.stopPropagation();
    arState.resizing = false;
    arDesignAnchor?.classList.remove('is-dragging');
  };
  arResizeHandle?.addEventListener('pointerup', endArResize);
  arResizeHandle?.addEventListener('pointercancel', endArResize);

  // Wheel resize inside viewport
  arViewport?.addEventListener(
    'wheel',
    (e) => {
      if (e.target === arDesignAnchor || arDesignAnchor?.contains(e.target)) {
        e.preventDefault();
        arState.scale = clampScale(arState.scale + (e.deltaY < 0 ? 5 : -5));
        updateArTransform();
      }
    },
    { passive: false }
  );

  // Quick HUD size buttons
  document.getElementById('arQuickMinus')?.addEventListener('click', () => {
    arState.scale = clampScale(arState.scale - 10);
    updateArTransform();
  });
  document.getElementById('arQuickPlus')?.addEventListener('click', () => {
    arState.scale = clampScale(arState.scale + 10);
    updateArTransform();
  });

  // Surface Finish Blend Tabs (Grounded Mockup vs Seamless Surface Blend)
  document.querySelectorAll('#arBlendTabs .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#arBlendTabs .chip-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      arState.blend = btn.dataset.blend;
      arDesignAnchor?.classList.toggle('is-seamless', arState.blend === 'seamless');
    });
  });

  // Pin Favorite Spot & Jump Between Pinned Spots
  function renderFavoriteSpots() {
    if (!arFavList || !arFavCount) return;
    arFavCount.textContent = `${arState.favorites.length} Pinned`;
    if (arState.favorites.length === 0) {
      arFavList.innerHTML =
        '<span style="font-size: 0.78rem; color: var(--text-light-muted);">Drag your design to a favorite spot &amp; click "★ Pin Favorite Spot" to compare placements.</span>';
      return;
    }
    arFavList.innerHTML = arState.favorites
      .map(
        (fav, idx) =>
          `<button type="button" class="chip-btn" data-fav-idx="${idx}">★ ${fav.label}</button>`
      )
      .join('');

    arFavList.querySelectorAll('[data-fav-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spot = arState.favorites[Number(btn.dataset.favIdx)];
        if (!spot) return;
        arState.surface = spot.surface;
        arState.x = spot.x;
        arState.y = spot.y;
        arState.scale = spot.scale;
        arState.tilt = spot.tilt;
        arState.rotate = spot.rotate;
        arDesignAnchor?.classList.remove('is-rug', 'is-wall', 'is-relief');
        arDesignAnchor?.classList.add(`is-${spot.surface}`);
        document.querySelectorAll('#arSurfaceTabs .chip-btn').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.surface === spot.surface);
        });
        updateArTransform();
        if (arStatusNote) arStatusNote.textContent = `Restored favorite location: ${spot.label}`;
      });
    });
  }

  document.getElementById('arPinSpotBtn')?.addEventListener('click', () => {
    const surfaceNames = { rug: 'Floor', wall: 'Wall', relief: 'Relief' };
    const idx = arState.favorites.length + 1;
    const label = `Spot ${idx} · ${surfaceNames[arState.surface]} (${arState.scale}%)`;
    arState.favorites.push({
      label,
      surface: arState.surface,
      x: arState.x,
      y: arState.y,
      scale: arState.scale,
      tilt: arState.tilt,
      rotate: arState.rotate
    });
    renderFavoriteSpots();
    if (arStatusNote) arStatusNote.textContent = `Saved "${label}" to your favorite locations.`;
  });

  // Collection Cards -> Load Straight Into AR Studio
  document.querySelectorAll('.js-load-collection-ar').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { colDesign, colName, colRoom, colSurface } = btn.dataset;
      stopArCamera();
      if (colRoom) setMediaPreview(arRoomBgImg, colRoom);
      if (colDesign) setMediaPreview(arDesignImg, colDesign);
      if (arActivePatternBadge && colName) arActivePatternBadge.textContent = colName.toUpperCase();
      document.querySelectorAll('#arSurfaceTabs .chip-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.surface === colSurface);
      });
      document.querySelectorAll('#arDesignQuickTabs .chip-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.arDesign === colDesign);
      });
      setArSurface(colSurface || 'rug');
      if (arStatusNote) arStatusNote.textContent = `Loaded "${colName}" interior setup into AR Room Studio.`;
      document.getElementById('ar-studio')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  arScaleRange?.addEventListener('input', (e) => {
    arState.scale = Number(e.target.value);
    updateArTransform();
  });
  arTiltRange?.addEventListener('input', (e) => {
    arState.tilt = Number(e.target.value);
    updateArTransform();
  });
  arRotateRange?.addEventListener('input', (e) => {
    arState.rotate = Number(e.target.value);
    updateArTransform();
  });
  arOpacityRange?.addEventListener('input', (e) => {
    arState.opacity = Number(e.target.value);
    updateArTransform();
  });

  document.getElementById('arResetBtn')?.addEventListener('click', () => {
    arState.rotate = 0;
    arState.opacity = 94;
    if (arRotateRange) arRotateRange.value = 0;
    if (arOpacityRange) arOpacityRange.value = 94;
    setArSurface(arState.surface);
  });

  document.getElementById('arSnapshotBtn')?.addEventListener('click', () => {
    if (!arViewport || !arDesignImg) return;
    const w = 1280;
    const h = 880;
    const snap = document.createElement('canvas');
    snap.width = w;
    snap.height = h;
    const ctx = snap.getContext('2d');

    const bgSource = arState.stream && arCameraVideo.readyState >= 2
      ? arCameraVideo
      : getDrawableMedia(arRoomBgImg);
    const designSource = getDrawableMedia(arDesignImg);
    if (!bgSource || !designSource) {
      if (arStatusNote) arStatusNote.textContent = 'Wait for the room and design previews to load before capturing a snapshot.';
      return;
    }
    ctx.drawImage(bgSource, 0, 0, w, h);

    // Draw scaled/positioned/foreshortened AR artwork approximation
    const vw = arViewport.clientWidth || 720;
    const vh = arViewport.clientHeight || 495;
    const scaleRatio = w / vw;
    const cx = w / 2 + arState.x * scaleRatio;
    const cy = h / 2 + arState.y * scaleRatio;
    const baseSize = (arDesignAnchor.offsetWidth || 240) * (arState.scale / 100) * scaleRatio;
    const tiltFactor = Math.max(0.26, Math.cos((arState.tilt * Math.PI) / 180));

    ctx.save();
    ctx.globalAlpha = arState.opacity / 100;
    ctx.translate(cx, cy);
    ctx.scale(1, tiltFactor);
    ctx.rotate((arState.rotate * Math.PI) / 180);

    ctx.beginPath();
    if (arState.surface === 'wall') {
      ctx.roundRect(-baseSize / 2, -baseSize / 2, baseSize, baseSize, 12);
    } else {
      ctx.arc(0, 0, baseSize / 2, 0, Math.PI * 2);
    }
    ctx.fillStyle = '#faf8f4';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(designSource, -baseSize * 0.44, -baseSize * 0.44, baseSize * 0.88, baseSize * 0.88);
    ctx.restore();

    const link = document.createElement('a');
    link.download = `vdna-ar-preview-${Date.now()}.png`;
    link.href = snap.toDataURL('image/png');
    link.click();
    if (arStatusNote) arStatusNote.textContent = 'AR room snapshot exported as PNG.';
  });

  // ------------------------------------------------------------------------
  // 7. VDNA Concierge Chatbot (Enquiries & Complaints)
  // ------------------------------------------------------------------------
  const chatbotFab = document.getElementById('chatbotFab');
  const chatbotPanel = document.getElementById('chatbotPanel');
  const closeChatbotBtn = document.getElementById('closeChatbotBtn');
  const chatTabEnquiry = document.getElementById('chatTabEnquiry');
  const chatTabComplaint = document.getElementById('chatTabComplaint');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotQuickChips = document.getElementById('chatbotQuickChips');
  const chatbotEnquiryForm = document.getElementById('chatbotEnquiryForm');
  const chatbotComplaintForm = document.getElementById('chatbotComplaintForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const complaintStatus = document.getElementById('complaintStatus');

  function toggleChatbot(forceOpen) {
    if (!chatbotPanel) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !chatbotPanel.classList.contains('is-open');
    chatbotPanel.classList.toggle('is-open', shouldOpen);
    chatbotPanel.setAttribute('aria-hidden', String(!shouldOpen));
  }

  function setChatbotMode(mode) {
    const isComplaint = mode === 'complaint';
    chatTabEnquiry?.classList.toggle('is-active', !isComplaint);
    chatTabComplaint?.classList.toggle('is-active', isComplaint);

    if (chatbotMessages) chatbotMessages.style.display = isComplaint ? 'none' : 'grid';
    if (chatbotQuickChips) chatbotQuickChips.style.display = isComplaint ? 'none' : 'flex';
    if (chatbotEnquiryForm) chatbotEnquiryForm.style.display = isComplaint ? 'none' : 'flex';
    chatbotComplaintForm?.classList.toggle('is-active', isComplaint);
  }

  function appendChatMessage(text, sender = 'bot') {
    if (!chatbotMessages) return;
    const div = document.createElement('div');
    div.className = `chatbot-msg chatbot-msg--${sender}`;
    div.innerHTML = text;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes('architect') || q.includes('structure') || q.includes('3d') || q.includes('build')) {
      return 'We collaborate directly with your architect from blueprint stage—embedding 3D-printed spiral reliefs, recessed alcoves, and custom lighting into the structure itself. Scroll to <strong>Collections &amp; Architecture</strong> or book an <em>Architect Structural Partnership</em> in the form below.';
    }
    if (q.includes('ar') || q.includes('size') || q.includes('resize') || q.includes('drag')) {
      return 'In the <strong>AR Room Studio</strong>, drag your spiral anywhere in your room, use the gold corner handle (⤢), scroll wheel, or HUD <strong>− / +</strong> buttons to resize it live, and click <strong>★ Pin Favorite Spot</strong> to save placements.';
    }
    if (q.includes('base') || q.includes('bespoke') || q.includes('price') || q.includes('tier')) {
      return '<strong>VDNA Base</strong> offers affordable luxury for your bedroom (focal mural, 600-TC bedding, digital master). <strong>VDNA Bespoke</strong> is 1-of-1 architectural luxury including architect-embedded 3D features and exclusive legal IP ownership.';
    }
    if (q.includes('ip') || q.includes('legal') || q.includes('own')) {
      return 'Every VDNA Bespoke commission grants you a <strong>1-of-1 Legal IP Ownership Deed</strong>. Your pattern is permanently retired from our studio vault so your space becomes an ownable family asset.';
    }
    if (q.includes('complaint') || q.includes('issue') || q.includes('problem') || q.includes('damage') || q.includes('late')) {
      return 'I can log a priority complaint for you right now—switch to the <strong>File Complaint</strong> tab above to submit your order/DNA reference and get an instant support ticket ID.';
    }
    return 'Thank you for your enquiry! We cover custom bedroom setups, architect structural integration, AR placement previews, and legal IP ownership. Would you like to book a consultation in the Commission section or switch to <strong>File Complaint</strong> for support?';
  }

  chatbotFab?.addEventListener('click', () => toggleChatbot());
  closeChatbotBtn?.addEventListener('click', () => toggleChatbot(false));
  document.getElementById('openChatbotInlineBtn')?.addEventListener('click', () => {
    toggleChatbot(true);
    setChatbotMode('enquiry');
  });

  chatTabEnquiry?.addEventListener('click', () => setChatbotMode('enquiry'));
  chatTabComplaint?.addEventListener('click', () => setChatbotMode('complaint'));

  chatbotQuickChips?.querySelectorAll('button').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q;
      if (!q) return;
      appendChatMessage(q, 'user');
      setTimeout(() => appendChatMessage(getBotReply(q), 'bot'), 220);
    });
  });

  chatbotEnquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatbotInput?.value.trim();
    if (!text) return;
    appendChatMessage(text, 'user');
    chatbotInput.value = '';
    setTimeout(() => appendChatMessage(getBotReply(text), 'bot'), 240);
  });

  chatbotComplaintForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('complaintCategory')?.value || 'Support';
    const orderId = document.getElementById('complaintOrderId')?.value.trim() || 'N/A';
    const email = document.getElementById('complaintEmail')?.value.trim();
    const ticketId = `VDNA-CMP-${Math.floor(1000 + Math.random() * 9000)}`;
    if (complaintStatus) {
      complaintStatus.style.display = 'block';
      complaintStatus.textContent = `Ticket ${ticketId} logged for "${cat}" (Ref: ${orderId}). Our client care team will follow up with ${email} within 24 hours.`;
    }
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Initialize
  updateReadouts();
  animateHero();
  setArSurface('rug');
})();
