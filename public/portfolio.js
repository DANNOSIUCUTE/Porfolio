(function () {
  function syncThemeButton(btn) {
    if (!btn) return;
    var isDark = document.documentElement.classList.contains('dark');
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    var labelLight = btn.getAttribute('data-label-light');
    var labelDark = btn.getAttribute('data-label-dark');
    if (labelLight && labelDark) {
      btn.setAttribute('aria-label', isDark ? labelLight : labelDark);
      btn.setAttribute('title', isDark ? labelLight : labelDark);
    }
  }

  function initThemeToggle() {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    syncThemeButton(btn);
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var willBeDark = !root.classList.contains('dark');
      root.classList.toggle('dark', willBeDark);
      try {
        localStorage.setItem('theme', willBeDark ? 'dark' : 'light');
      } catch (e) {
        // Ignore storage errors
      }
      syncThemeButton(btn);
    });
  }

  function initCopyEmail() {
    var buttons = document.querySelectorAll('[data-copy-email]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-copy-email');
        if (!email) return;
        var textEl = btn.querySelector('[data-copy-label]');
        var defaultLabel = btn.getAttribute('data-label-default') || email;
        var copiedLabel = btn.getAttribute('data-label-copied') || 'Copied';

        var markCopied = function () {
          if (textEl) textEl.textContent = copiedLabel;
          btn.setAttribute('data-copied', 'true');
          window.setTimeout(function () {
            if (textEl) textEl.textContent = defaultLabel;
            btn.removeAttribute('data-copied');
          }, 2200);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(markCopied).catch(function () {
            // Clipboard permission denied
          });
        }
      });
    });
  }

  function initReportFilters() {
    var filterButtons = document.querySelectorAll('[data-filter-btn]');
    var reportItems = document.querySelectorAll('[data-report-item]');
    if (!filterButtons.length || !reportItems.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-filter-btn') || 'all';
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        reportItems.forEach(function (item) {
          var itemCat = item.getAttribute('data-category');
          var visible = category === 'all' || itemCat === category;
          if (visible) {
            item.removeAttribute('hidden');
          } else {
            item.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.querySelector('[data-mobile-menu-toggle]');
    var menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      if (isOpen) {
        menu.setAttribute('hidden', '');
      } else {
        menu.removeAttribute('hidden');
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('hidden', '');
      });
    });
  }

  function initBackToTop() {
    var links = document.querySelectorAll('a[href="#top"]');
    if (!links.length) return;

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var prefersReduced =
          window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      });
    });
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('header nav a[href*="#"]');
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) {
      return;
    }

    var setActive = function (id) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href') || '';
        var hashIdx = href.indexOf('#');
        var targetId = hashIdx !== -1 ? href.slice(hashIdx + 1) : '';
        if (targetId === id) {
          link.setAttribute('data-active', 'true');
        } else {
          link.removeAttribute('data-active');
        }
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-28% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initCopyEmail();
    initReportFilters();
    initMobileMenu();
    initBackToTop();
    initScrollSpy();
  });
})();
