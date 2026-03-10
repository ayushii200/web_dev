/**
 * Mangalam HDPE Pipes - Main JavaScript
 * Features: Sticky header, Image carousel with zoom, FAQ accordion,
 *           Applications carousel, Mobile menu
 */

document.addEventListener('DOMContentLoaded', () => {

  // ===== STICKY HEADER =====
  // Shows a sticky header bar when user scrolls past the hero section
  const stickyHeader = document.getElementById('stickyHeader');
  const heroSection = document.getElementById('heroSection');
  let lastScrollY = 0;
  let heroBottom = 0;

  function updateHeroBottom() {
    if (heroSection) {
      heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    }
  }
  updateHeroBottom();
  window.addEventListener('resize', updateHeroBottom);

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > heroBottom) {
      // Scrolled past the first fold - show sticky header on scroll down
      if (currentScrollY > lastScrollY) {
        stickyHeader.classList.add('visible');
      } else {
        // Scrolling back up - hide sticky header
        stickyHeader.classList.remove('visible');
      }
    } else {
      stickyHeader.classList.remove('visible');
    }

    lastScrollY = currentScrollY;
  }, { passive: true });


  // ===== IMAGE CAROUSEL =====
  const carouselMain = document.getElementById('carouselMain');
  const carouselImages = carouselMain.querySelectorAll('.carousel-image');
  const thumbnails = document.querySelectorAll('.thumb');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  let currentIndex = 0;

  function showSlide(index) {
    // Wrap around
    if (index < 0) index = carouselImages.length - 1;
    if (index >= carouselImages.length) index = 0;
    currentIndex = index;

    // Update active image
    carouselImages.forEach(img => img.classList.remove('active'));
    carouselImages[currentIndex].classList.add('active');

    // Update active thumbnail
    thumbnails.forEach(t => t.classList.remove('active'));
    thumbnails[currentIndex].classList.add('active');
  }

  prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

  // Thumbnail clicks
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.dataset.index);
      showSlide(idx);
    });
  });


  // ===== IMAGE ZOOM ON HOVER =====
  // When hovering over the main carousel image, display a zoomed preview
  const mainImageWrapper = document.querySelector('.main-image-wrapper');
  const zoomLens = document.getElementById('zoomLens');
  const zoomPreview = document.getElementById('zoomPreview');
  const zoomPreviewImg = document.getElementById('zoomPreviewImg');

  // Only enable zoom on desktop (> 1024px)
  function isDesktop() {
    return window.innerWidth > 1024;
  }

  mainImageWrapper.addEventListener('mouseenter', () => {
    if (!isDesktop()) return;
    const activeImg = carouselMain.querySelector('.carousel-image.active');
    if (!activeImg) return;

    zoomPreviewImg.src = activeImg.src;
    zoomPreview.style.display = 'block';
    zoomLens.style.display = 'block';
    mainImageWrapper.classList.add('zooming');
  });

  mainImageWrapper.addEventListener('mouseleave', () => {
    zoomPreview.style.display = 'none';
    zoomLens.style.display = 'none';
    mainImageWrapper.classList.remove('zooming');
  });

  mainImageWrapper.addEventListener('mousemove', (e) => {
    if (!isDesktop()) return;

    const rect = mainImageWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position the lens
    const lensW = 120;
    const lensH = 120;
    let lensX = x - lensW / 2;
    let lensY = y - lensH / 2;

    // Clamp lens within bounds
    lensX = Math.max(0, Math.min(lensX, rect.width - lensW));
    lensY = Math.max(0, Math.min(lensY, rect.height - lensH));

    zoomLens.style.left = lensX + 'px';
    zoomLens.style.top = lensY + 'px';

    // Calculate zoom ratio (3x zoom)
    const zoomRatio = 3;
    const previewW = zoomPreview.offsetWidth;
    const previewH = zoomPreview.offsetHeight;

    // Set the background of the preview image
    const activeImg = carouselMain.querySelector('.carousel-image.active');
    if (!activeImg) return;

    const imgW = rect.width * zoomRatio;
    const imgH = rect.height * zoomRatio;

    // Calculate the position in the zoomed image
    const bgX = -(lensX * zoomRatio) + (previewW / 2) - (lensW * zoomRatio / 2);
    const bgY = -(lensY * zoomRatio) + (previewH / 2) - (lensH * zoomRatio / 2);

    zoomPreviewImg.style.display = 'none';
    zoomPreview.style.backgroundImage = `url(${activeImg.src})`;
    zoomPreview.style.backgroundSize = `${imgW}px ${imgH}px`;
    zoomPreview.style.backgroundPosition = `${bgX}px ${bgY}px`;
    zoomPreview.style.backgroundRepeat = 'no-repeat';
  });


  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked item if it wasn't already active
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });


  // ===== APPLICATIONS CAROUSEL =====
  const appCarousel = document.getElementById('applicationsCarousel');
  const appPrev = document.getElementById('appPrev');
  const appNext = document.getElementById('appNext');

  if (appPrev && appNext && appCarousel) {
    const scrollAmount = 320;
    appPrev.addEventListener('click', () => {
      appCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    appNext.addEventListener('click', () => {
      appCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }


  // ===== PROCESS TABS =====
  const processTabs = document.querySelectorAll('.process-tab');
  const processData = [
    { title: 'High-Grade Raw Material Selection', desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.', features: ['PE100 grade material', 'Optimal molecular weight distribution'] },
    { title: 'Precision Extrusion Process', desc: 'Advanced single or twin-screw extruders heat and melt the HDPE resin, forming it into continuous pipe profiles with consistent wall thickness.', features: ['Computerized temperature control', 'Uniform melt flow distribution'] },
    { title: 'Controlled Cooling System', desc: 'Multi-stage spray cooling and immersion baths gradually reduce pipe temperature, preventing internal stresses and ensuring dimensional stability.', features: ['Spray cooling chambers', 'Immersion cooling tanks'] },
    { title: 'Vacuum Sizing Technology', desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.', features: ['Precise diameter control', 'Wall thickness uniformity'] },
    { title: 'Rigorous Quality Control', desc: 'Every pipe undergoes hydrostatic pressure testing, dimensional verification, and visual inspection to meet international standards.', features: ['Hydrostatic pressure testing', 'Dimensional verification'] },
    { title: 'Permanent Marking System', desc: 'Inkjet or laser marking systems print production date, batch number, size specifications, and certification marks on every pipe.', features: ['Laser marking technology', 'Full traceability system'] },
    { title: 'Precision Cutting Operations', desc: 'Automated cutting systems produce clean, square cuts at specified lengths with minimal material waste.', features: ['Automated length cutting', 'Clean square cuts'] },
    { title: 'Professional Packaging', desc: 'Pipes are bundled, strapped, and labeled for safe transportation, with special handling for coiled pipes to prevent damage.', features: ['Secure bundling system', 'Protective packaging materials'] }
  ];

  processTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      processTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const idx = parseInt(tab.dataset.tab);
      const data = processData[idx];
      const textEl = document.querySelector('.process-text');

      if (textEl && data) {
        textEl.querySelector('h3').textContent = data.title;
        textEl.querySelector('p').textContent = data.desc;
        const featuresList = textEl.querySelector('.process-features');
        featuresList.innerHTML = data.features.map(f =>
          `<li><svg class="check-icon" width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" fill="#2563EB"/><path d="M6 10L9 13L14 7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> ${f}</li>`
        ).join('');
      }
    });
  });


  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      // Animate hamburger to X
      hamburger.classList.toggle('active');
    });
  }


  // ===== KEYBOARD NAVIGATION FOR CAROUSEL =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      showSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showSlide(currentIndex + 1);
    }
  });

});
