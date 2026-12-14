/**
 * ==========================================================================
 * NATURÉA - COMPANY PROFILE INTERACTIVE SCRIPT (Vanilla JavaScript)
 * ==========================================================================
 */

(function () {
  'use strict';

  /**
   * Placeholder nomor WhatsApp bisnis Naturéa (format internasional tanpa tanda +).
   * Ganti dengan nomor WhatsApp resmi Naturéa sebelum publikasi.
   */
  const WHATSAPP_PHONE = '6281234567890';

  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTopBtn = document.getElementById('back-to-top');
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const whatsappButtons = Array.from(document.querySelectorAll('.js-whatsapp-order'));
  const productCards = Array.from(document.querySelectorAll('.product-card'));
  const currentYearEl = document.getElementById('current-year');

  /* --------------------------------------------------------------------------
     1. Inisialisasi Lucide Icons & Tahun Copyright
     -------------------------------------------------------------------------- */
  if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     2. Sticky Navbar & Back-to-Top Visibility
     -------------------------------------------------------------------------- */
  const handleScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  /* --------------------------------------------------------------------------
     3. Mobile Hamburger Navigation (Buka, Tutup, Escape, & Resize)
     -------------------------------------------------------------------------- */
  const setMobileMenuState = (isOpen) => {
    if (!hamburgerBtn || !primaryNav) return;

    hamburgerBtn.classList.toggle('is-open', isOpen);
    primaryNav.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  };

  if (hamburgerBtn && primaryNav) {
    hamburgerBtn.addEventListener('click', () => {
      const nextState = !primaryNav.classList.contains('is-open');
      setMobileMenuState(nextState);
    });

    // Tutup menu jika pengguna klik di luar area navbar saat drawer terbuka
    document.addEventListener('click', (event) => {
      if (!primaryNav.classList.contains('is-open')) return;
      const target = event.target;
      if (navbar && !navbar.contains(target)) {
        setMobileMenuState(false);
      }
    });

    // Tutup menu dengan tombol Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMobileMenuState(false);
        hamburgerBtn.focus();
      }
    });

    // Reset state menu ketika layar diperbesar ke desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && primaryNav.classList.contains('is-open')) {
        setMobileMenuState(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Smooth Scrolling untuk Seluruh Internal Anchor Links
     -------------------------------------------------------------------------- */
  const anchorLinks = Array.from(document.querySelectorAll('a[href^="#"]'));

  anchorLinks.forEach((link) => {
    if (link.classList.contains('js-whatsapp-order')) return;

    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      setMobileMenuState(false);

      const navOffset = navbar ? navbar.offsetHeight : 0;
      const targetTop =
        targetSection.getBoundingClientRect().top + window.pageYOffset - navOffset + 2;

      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: 'smooth',
      });
    });
  });

  /* --------------------------------------------------------------------------
     5. Active Navigation Link Berdasarkan Section yang Sedang Dilihat
     -------------------------------------------------------------------------- */
  const trackedSections = navLinks
    .map((link) => {
      const sectionId = link.dataset.section;
      return sectionId ? document.getElementById(sectionId) : null;
    })
    .filter(Boolean);

  const setActiveNav = (activeId) => {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === activeId;
      link.classList.toggle('active', isMatch);
    });
  };

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0.01,
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  } else {
    // Fallback untuk browser lama
    window.addEventListener(
      'scroll',
      () => {
        const scrollPosition = window.scrollY + (navbar ? navbar.offsetHeight + 60 : 120);
        let currentId = trackedSections[0] ? trackedSections[0].id : 'home';

        trackedSections.forEach((section) => {
          if (section.offsetTop <= scrollPosition) {
            currentId = section.id;
          }
        });
        setActiveNav(currentId);
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     6. Scroll Reveal Animation enevet harga dan 
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     7. Interaksi Hover & Focus pada Product Card
     -------------------------------------------------------------------------- */
  productCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('is-hovered');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-hovered');
    });
  });

  /* --------------------------------------------------------------------------
     8. WhatsApp Order Button (General & Per-Product Order Message)
     -------------------------------------------------------------------------- */
  const buildWhatsAppUrl = (productName) => {
    const message =
      productName && productName !== 'Naturéa Dessert'
        ? `Halo Naturéa! Saya ingin memesan *${productName}*. Boleh dibantu info ketersediaan dan cara pemesanannya?`
        : 'Halo Naturéa! Saya tertarik untuk memesan dessert Naturéa. Boleh info menu yang tersedia hari ini?';

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  };

  whatsappButtons.forEach((btn) => {
    const productName = btn.dataset.product || 'Naturéa Dessert';
    const waUrl = buildWhatsAppUrl(productName);

    btn.setAttribute('href', waUrl);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');

    btn.addEventListener('click', () => {
      setMobileMenuState(false);
    });
  });
  /* --------------------------------------------------------------------------
     9. Back to Top Button Action
     -------------------------------------------------------------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }
})();
