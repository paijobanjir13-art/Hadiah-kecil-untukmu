/* ==========================================================================
   DIGITAL GIFT WEBSITE — SCRIPT.JS
   ==========================================================================
   Daftar isi:
   1.  Konfigurasi (PIN diatur di sini)
   2.  Loading Screen
   3.  Lock Screen & Logika PIN
   4.  Firefly Particles (partikel latar lock screen & hero)
   5.  Floating Hearts (hero)
   5b. Kelopak Mawar (efek latar bergerak di seluruh halaman)
   6.  Scroll Reveal (IntersectionObserver)
   7.  Smooth Scroll untuk tombol "Mulai"
   8.  Galeri: Slideshow + Lightbox
   9.  Quotes Carousel
   10. Confetti (tombol "Terima Kasih")
   11. Music Player
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. KONFIGURASI
     Ganti PIN di sini. Harus 4 digit angka dalam bentuk string.
  ------------------------------------------------------------------ */
  const CONFIG = {
    PIN: '2806', // <-- UBAH PIN DI SINI
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     2. LOADING SCREEN
     Tampil sekitar 1.2 detik lalu memudar ke lock screen.
  ------------------------------------------------------------------ */
  const loadingScreen = document.getElementById('loading-screen');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('is-hidden');
    }, 1100);
  });

  /* ------------------------------------------------------------------
     3. LOCK SCREEN & LOGIKA PIN
  ------------------------------------------------------------------ */
  const lockScreen = document.getElementById('lock-screen');
  const mainContent = document.getElementById('main-content');
  const pinDotsWrap = document.getElementById('pin-dots');
  const pinDots = Array.from(document.querySelectorAll('.pin-dot'));
  const pinError = document.getElementById('pin-error');
  const keypad = document.getElementById('keypad');
  const locket = document.getElementById('locket');

  document.body.classList.add('is-locked');

  let enteredPin = '';
  let isUnlocked = false;

  function updateDots() {
    pinDots.forEach((dot, i) => {
      dot.classList.toggle('is-filled', i < enteredPin.length);
    });
  }

  function showError(message) {
    pinError.textContent = message;
    pinError.classList.add('is-visible');
    pinDotsWrap.classList.add('is-shaking');

    setTimeout(() => {
      pinDotsWrap.classList.remove('is-shaking');
    }, 500);

    setTimeout(() => {
      enteredPin = '';
      updateDots();
    }, 350);

    // Pesan tetap tampil sedikit lebih lama agar sempat terbaca
    setTimeout(() => {
      pinError.classList.remove('is-visible');
    }, 1800);
  }

  function unlock() {
    isUnlocked = true;
    locket.classList.add('is-cracking');

    setTimeout(() => {
      lockScreen.classList.add('is-unlocking');
      document.body.classList.remove('is-locked');
      mainContent.removeAttribute('aria-hidden');
      mainContent.classList.add('is-visible');
      lockScreen.setAttribute('aria-hidden', 'true');

      // Coba putar musik otomatis setelah interaksi pengguna (buka PIN)
      tryAutoplayMusic();

      // Aktifkan scroll reveal untuk elemen yang sudah terlihat di viewport awal
      revealOnScroll();
    }, 650);
  }

  function handleKey(key) {
    if (isUnlocked) return;

    if (key === 'clear') {
      enteredPin = '';
      updateDots();
      return;
    }

    if (key === 'back') {
      enteredPin = enteredPin.slice(0, -1);
      updateDots();
      return;
    }

    if (enteredPin.length >= 4) return;

    enteredPin += key;
    updateDots();

    if (enteredPin.length === 4) {
      if (enteredPin === CONFIG.PIN) {
        setTimeout(unlock, 200);
      } else {
        setTimeout(() => showError('PIN salah, coba lagi.'), 150);
      }
    }
  }

  keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('.key');
    if (!btn) return;

    btn.classList.add('is-pressed');
    setTimeout(() => btn.classList.remove('is-pressed'), 150);

    handleKey(btn.dataset.key);
  });

  // Dukungan keyboard fisik (0-9, Backspace, Escape)
  window.addEventListener('keydown', (e) => {
    if (isUnlocked) return;
    if (/^[0-9]$/.test(e.key)) handleKey(e.key);
    if (e.key === 'Backspace') handleKey('back');
    if (e.key === 'Escape') handleKey('clear');
  });

  /* ------------------------------------------------------------------
     4. FIREFLY PARTICLES (canvas latar lock screen)
  ------------------------------------------------------------------ */
  const fireflyCanvas = document.getElementById('firefly-canvas');

  function initFireflies() {
    if (prefersReducedMotion) return;
    const ctx = fireflyCanvas.getContext('2d');
    let w, h, particles;

    function resize() {
      w = fireflyCanvas.width = fireflyCanvas.offsetWidth;
      h = fireflyCanvas.height = fireflyCanvas.offsetHeight;
    }

    function createParticles() {
      const count = Math.min(40, Math.floor((w * h) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        alpha: Math.random() * 0.6 + 0.2,
        pulse: Math.random() * Math.PI * 2,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.02;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        const a = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 180, 188, ${a})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    resize();
    createParticles();
    tick();
    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });
  }

  initFireflies();

  /* ------------------------------------------------------------------
     5. FLOATING HEARTS (hero, dekoratif)
  ------------------------------------------------------------------ */
  function initFloatingHearts() {
    const wrap = document.querySelector('.hero-floating-hearts');
    if (!wrap || prefersReducedMotion) return;

    const symbols = ['&#10084;', '&#10083;'];
    const heartCount = 14;

    for (let i = 0; i < heartCount; i++) {
      const el = document.createElement('span');
      el.className = 'floating-heart';
      el.innerHTML = symbols[i % 2];
      el.style.left = Math.random() * 100 + '%';
      el.style.fontSize = 0.8 + Math.random() * 1.4 + 'rem';
      el.style.animationDuration = 10 + Math.random() * 10 + 's';
      el.style.animationDelay = Math.random() * 12 + 's';
      wrap.appendChild(el);
    }
  }

  initFloatingHearts();

  /* ------------------------------------------------------------------
     5b. KELOPAK MAWAR (efek latar bergerak di seluruh halaman)
     Canvas tetap (fixed) menutupi viewport, kelopak jatuh perlahan
     dengan gerakan melayang (sway) dan rotasi, lalu muncul lagi dari atas.
  ------------------------------------------------------------------ */
  function initRosePetals() {
    const canvas = document.getElementById('petals-canvas');
    if (!canvas) return;

    if (prefersReducedMotion) {
      canvas.style.display = 'none';
      return;
    }

    const ctx = canvas.getContext('2d');
    let w, h, petals;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function createPetal() {
      return {
        x: Math.random() * w,
        y: Math.random() * -h,
        size: Math.random() * 12 + 10,
        speedY: Math.random() * 0.6 + 0.35,
        speedX: Math.random() * 0.4 - 0.2,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.006,
        swayAmount: Math.random() * 0.7 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
        opacity: Math.random() * 0.35 + 0.4,
        tone: Math.random(), // memilih rona pink muda vs pink tua
      };
    }

    function initPetals() {
      // Kepadatan kelopak menyesuaikan ukuran layar agar tetap ringan di HP
      const count = Math.max(12, Math.min(26, Math.floor((w * h) / 55000)));
      petals = Array.from({ length: count }, createPetal);
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      const colorA = p.tone > 0.5 ? 'rgba(247, 205, 214, 0.95)' : 'rgba(232, 164, 180, 0.95)';
      const colorB = p.tone > 0.5 ? 'rgba(216, 138, 158, 0.85)' : 'rgba(196, 108, 132, 0.85)';
      const grad = ctx.createLinearGradient(0, -p.size / 2, 0, p.size / 2);
      grad.addColorStop(0, colorA);
      grad.addColorStop(1, colorB);
      ctx.fillStyle = grad;

      // Bentuk kelopak: dua kurva bezier membentuk tetesan/petal
      ctx.beginPath();
      ctx.moveTo(0, -p.size / 2);
      ctx.bezierCurveTo(p.size / 2, -p.size / 3, p.size / 2.2, p.size / 3, 0, p.size / 2);
      ctx.bezierCurveTo(-p.size / 2.2, p.size / 3, -p.size / 2, -p.size / 3, 0, -p.size / 2);
      ctx.fill();

      // Garis tengah tipis untuk kesan urat daun/petal
      ctx.globalAlpha = p.opacity * 0.5;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = Math.max(0.5, p.size * 0.03);
      ctx.beginPath();
      ctx.moveTo(0, -p.size / 2.4);
      ctx.lineTo(0, p.size / 2.4);
      ctx.stroke();

      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);

      petals.forEach((p) => {
        p.sway += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmount;
        p.rotation += p.rotationSpeed;

        // Kelopak yang keluar layar akan muncul lagi dari atas dengan posisi acak
        if (p.y - p.size > h) {
          p.y = -p.size;
          p.x = Math.random() * w;
        }
        if (p.x < -40) p.x = w + 40;
        if (p.x > w + 40) p.x = -40;

        drawPetal(p);
      });

      requestAnimationFrame(tick);
    }

    resize();
    initPetals();
    tick();

    window.addEventListener('resize', () => {
      resize();
      initPetals();
    });
  }

  initRosePetals();

  /* ------------------------------------------------------------------
     6. SCROLL REVEAL
  ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  function revealOnScroll() {
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  revealOnScroll();

  /* ------------------------------------------------------------------
     7. SMOOTH SCROLL (tombol "Mulai" & anchor lain sudah ditangani
     lewat CSS `scroll-behavior: smooth`, ini hanya fallback aman)
  ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  /* ------------------------------------------------------------------
     8. GALERI: SLIDESHOW + LIGHTBOX
  ------------------------------------------------------------------ */
  const slideTrack = document.getElementById('slide-track');
  const slides = Array.from(document.querySelectorAll('.slide-item'));
  const slidePrevBtn = document.getElementById('slide-prev');
  const slideNextBtn = document.getElementById('slide-next');
  const slideCounter = document.getElementById('slide-counter');
  const slideDotsWrap = document.getElementById('slide-dots');
  const slideViewport = document.getElementById('slide-viewport');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let slideIndex = 0;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  // Bangun indikator titik sesuai jumlah foto
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (i === 0 ? ' is-active' : '');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ke foto ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    slideDotsWrap.appendChild(dot);
  });

  const slideDots = Array.from(slideDotsWrap.children);

  function goToSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    slideTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    slideDots.forEach((d, i) => d.classList.toggle('is-active', i === slideIndex));
    slideCounter.textContent = `${pad(slideIndex + 1)} / ${slides.length}`;
  }

  slidePrevBtn.addEventListener('click', () => goToSlide(slideIndex - 1));
  slideNextBtn.addEventListener('click', () => goToSlide(slideIndex + 1));

  // Dukungan swipe untuk perangkat sentuh
  let touchStartX = 0;
  slideViewport.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  slideViewport.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
      dx < 0 ? goToSlide(slideIndex + 1) : goToSlide(slideIndex - 1);
    }
  }, { passive: true });

  // Klik foto untuk membuka lightbox (zoom penuh), tetap sinkron dengan slideshow
  function openLightbox(index) {
    goToSlide(index);
    const img = slides[slideIndex].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  function showLightboxPhoto(step) {
    goToSlide(slideIndex + step);
    const img = slides[slideIndex].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  slides.forEach((slide, index) => {
    slide.addEventListener('click', () => openLightbox(index));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showLightboxPhoto(-1));
  lightboxNext.addEventListener('click', () => showLightboxPhoto(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxPhoto(-1);
    if (e.key === 'ArrowRight') showLightboxPhoto(1);
  });

  // Inisialisasi tampilan awal
  goToSlide(0);

  /* ------------------------------------------------------------------
     9. QUOTES CAROUSEL
  ------------------------------------------------------------------ */
  const quoteTrack = document.getElementById('quote-track');
  const quoteSlides = Array.from(document.querySelectorAll('.quote-slide'));
  const quoteDotsWrap = document.getElementById('quote-dots');
  const quotePrevBtn = document.getElementById('quote-prev');
  const quoteNextBtn = document.getElementById('quote-next');
  const quoteCarousel = document.getElementById('quote-carousel');

  let quoteIndex = 0;
  let quoteAutoTimer = null;

  quoteSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'quote-dot' + (i === 0 ? ' is-active' : '');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ke kutipan ${i + 1}`);
    dot.addEventListener('click', () => goToQuote(i));
    quoteDotsWrap.appendChild(dot);
  });

  const quoteDots = Array.from(quoteDotsWrap.children);

  function goToQuote(index) {
    quoteIndex = (index + quoteSlides.length) % quoteSlides.length;
    quoteTrack.style.transform = `translateX(-${quoteIndex * 100}%)`;
    quoteDots.forEach((d, i) => d.classList.toggle('is-active', i === quoteIndex));
  }

  function startQuoteAutoplay() {
    if (prefersReducedMotion) return;
    stopQuoteAutoplay();
    quoteAutoTimer = setInterval(() => goToQuote(quoteIndex + 1), 5500);
  }

  function stopQuoteAutoplay() {
    if (quoteAutoTimer) clearInterval(quoteAutoTimer);
  }

  quotePrevBtn.addEventListener('click', () => { goToQuote(quoteIndex - 1); startQuoteAutoplay(); });
  quoteNextBtn.addEventListener('click', () => { goToQuote(quoteIndex + 1); startQuoteAutoplay(); });
  quoteCarousel.addEventListener('mouseenter', stopQuoteAutoplay);
  quoteCarousel.addEventListener('mouseleave', startQuoteAutoplay);

  startQuoteAutoplay();

  /* ------------------------------------------------------------------
     10. CONFETTI (tombol "Terima Kasih")
  ------------------------------------------------------------------ */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const btnTerimaKasih = document.getElementById('btn-terima-kasih');
  const closingNote = document.getElementById('closing-note');

  function fireConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    const w = (confettiCanvas.width = confettiCanvas.offsetWidth);
    const h = (confettiCanvas.height = confettiCanvas.offsetHeight);

    const colors = ['#e8b4bc', '#c9a15a', '#f3ecf5', '#8a6bb8'];
    const pieceCount = prefersReducedMotion ? 0 : 90;

    const pieces = Array.from({ length: pieceCount }, () => ({
      x: w / 2,
      y: h / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 12 - 4,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      isHeart: Math.random() > 0.7,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2,
      gravity: 0.28,
      life: 1,
    }));

    function drawHeartShape(x, y, size, color, rotation) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, size / 4);
      ctx.bezierCurveTo(size / 2, -size / 2, size, size / 6, 0, size);
      ctx.bezierCurveTo(-size, size / 6, -size / 2, -size / 2, 0, size / 4);
      ctx.fill();
      ctx.restore();
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let anyAlive = false;

      pieces.forEach((p) => {
        if (p.life <= 0) return;
        anyAlive = true;

        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.life -= 0.012;

        ctx.globalAlpha = Math.max(p.life, 0);

        if (p.isHeart) {
          drawHeartShape(p.x, p.y, p.size, p.color, p.rotation);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      ctx.globalAlpha = 1;

      if (anyAlive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }

    frame();
  }

  btnTerimaKasih.addEventListener('click', () => {
    fireConfetti();
    closingNote.classList.add('is-visible');
  });

  window.addEventListener('resize', () => {
    confettiCanvas.width = confettiCanvas.offsetWidth;
    confettiCanvas.height = confettiCanvas.offsetHeight;
  });

  /* ------------------------------------------------------------------
     11. MUSIC PLAYER
  ------------------------------------------------------------------ */
  const musicPlayer = document.getElementById('music-player');
  const musicToggle = document.getElementById('music-toggle');
  const bgAudio = document.getElementById('bg-audio');

  function setPlayingState(isPlaying) {
    musicPlayer.classList.toggle('is-playing', isPlaying);
  }

  function tryAutoplayMusic() {
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setPlayingState(true))
        .catch(() => setPlayingState(false)); // Browser memblokir autoplay — user tinggal tekan tombol play
    }
  }

  musicToggle.addEventListener('click', () => {
    if (bgAudio.paused) {
      bgAudio.play().then(() => setPlayingState(true)).catch(() => {});
    } else {
      bgAudio.pause();
      setPlayingState(false);
    }
  });

})();
