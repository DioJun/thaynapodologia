/* ==========================================================================
   Thayná Bernardes Podologia – Scripts
   ========================================================================== */

(function () {
  'use strict';

  // ---------- Ano atual no rodapé ----------
  var anoEl = document.getElementById('anoAtual');
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // ---------- Menu móvel ----------
  var menuToggle = document.getElementById('menuToggle');
  var menuMobile = document.getElementById('menuMobile');

  if (menuToggle && menuMobile) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuMobile.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Fecha o menu ao clicar em um link
    menuMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuMobile.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Scroll suave (fallback p/ navegadores sem CSS scroll-behavior) ----------
  var hasNativeSmooth = 'scrollBehavior' in document.documentElement.style;

  if (!hasNativeSmooth) {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href');
        if (id.length > 1) {
          var target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            var y = target.getBoundingClientRect().top + window.pageYOffset - 76;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }
      });
    });
  }

  // ---------- Revelação suave ao rolar (IntersectionObserver) ----------
  var revealEls = document.querySelectorAll('.section, .card, .cta, .sobre__grid');
  if ('IntersectionObserver' in window) {
    revealEls.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---------- Header: sombra ao rolar ----------
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(17, 24, 39, 0.08)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
