document.addEventListener('DOMContentLoaded', function () {
  // Theme toggle (defaults to browser prefers-color-scheme unless manually toggled)
  var mediaQuery = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  if (mediaQuery && mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', function (e) {
      if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }

  var toggleBtns = document.querySelectorAll('[data-theme-toggle]');
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
    });
  });

  // Desktop sidebar pin/unpin toggle
  var desktopSidebar = document.getElementById('desktop-sidebar');
  var sidebarPinBtn = document.querySelector('[data-sidebar-pin]');
  if (sidebarPinBtn) {
    sidebarPinBtn.addEventListener('click', function () {
      var isWide = window.matchMedia && window.matchMedia('(min-width: 1280px)').matches;
      var willUnpin = false;

      if (isWide) {
        var isCurrentlyUnpinned = document.documentElement.classList.contains('is-sidebar-unpinned');
        willUnpin = !isCurrentlyUnpinned;
        document.documentElement.classList.toggle('is-sidebar-unpinned', willUnpin);
        document.documentElement.classList.toggle('is-sidebar-pinned', !willUnpin);
      } else {
        var isCurrentlyPinned = document.documentElement.classList.contains('is-sidebar-pinned');
        willUnpin = isCurrentlyPinned;
        document.documentElement.classList.toggle('is-sidebar-pinned', !willUnpin);
        document.documentElement.classList.toggle('is-sidebar-unpinned', willUnpin);
      }

      localStorage.setItem('sidebar-pin', willUnpin ? 'unpinned' : 'pinned');

      if (desktopSidebar) {
        desktopSidebar.classList.remove('is-touch-expanded');
        desktopSidebar.classList.toggle('is-just-unpinned', willUnpin && desktopSidebar.matches(':hover'));
      }
    });
  }

  if (desktopSidebar) {
    var lastSidebarPointerType = '';

    desktopSidebar.addEventListener('mouseleave', function () {
      desktopSidebar.classList.remove('is-just-unpinned');
    });

    desktopSidebar.addEventListener('pointerdown', function (e) {
      lastSidebarPointerType = e.pointerType || '';
    });

    desktopSidebar.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      var pointerType = lastSidebarPointerType || e.pointerType;
      lastSidebarPointerType = '';
      if (pointerType === 'mouse') return;
      desktopSidebar.classList.toggle('is-touch-expanded');
    });

    document.addEventListener('pointerdown', function (e) {
      if (desktopSidebar.classList.contains('is-touch-expanded') && !desktopSidebar.contains(e.target)) {
        desktopSidebar.classList.remove('is-touch-expanded');
      }
    }, true);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && desktopSidebar.classList.contains('is-touch-expanded')) {
        desktopSidebar.classList.remove('is-touch-expanded');
      }
    });
  }

  // Shrink long site/author name in desktop sidebar so it fits without overflowing
  var sidebarBrandName = desktopSidebar ? desktopSidebar.querySelector('.sidebar-brand-name') : null;
  function fitSidebarBrandName() {
    if (!sidebarBrandName || !desktopSidebar) return;
    sidebarBrandName.style.fontSize = '';
    var textWidth = sidebarBrandName.scrollWidth;
    var availableWidth = desktopSidebar.clientWidth >= 200 ? sidebarBrandName.clientWidth : 160;
    if (availableWidth > 0 && textWidth > availableWidth) {
      var basePx = parseFloat(window.getComputedStyle(sidebarBrandName).fontSize) || 16;
      var nextPx = Math.max(11, Math.floor((basePx * availableWidth / textWidth) * 10) / 10);
      sidebarBrandName.style.fontSize = nextPx + 'px';
    }
  }
  if (sidebarBrandName) {
    fitSidebarBrandName();
    window.addEventListener('resize', fitSidebarBrandName);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitSidebarBrandName);
    }
  }

  // Mobile drawer
  var openBtn = document.querySelector('[data-drawer-open]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  var drawer = document.getElementById('nav-drawer');
  var backdrop = document.querySelector('[data-drawer-backdrop]');
  var handle = drawer ? drawer.querySelector('.drawer-handle') : null;
  var bgTargets = document.querySelectorAll('.main-content, .mobile-nav, .theme-toggle');

  function setBackgroundInert(inertState) {
    bgTargets.forEach(function (el) {
      el.inert = inertState;
    });
  }

  function setDrawer(open) {
    if (!drawer || !backdrop || !openBtn) return;
    if (open) {
      document.documentElement.classList.add('is-drawer-open');
      document.body.classList.add('is-drawer-open');
      setBackgroundInert(true);
      drawer.inert = false;
      drawer.classList.remove('is-fullscreen');
      drawer.style.transform = '';
      backdrop.hidden = false;
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
    } else {
      if (drawer.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      document.documentElement.classList.remove('is-drawer-open');
      document.body.classList.remove('is-drawer-open');
      setBackgroundInert(false);
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open', 'is-fullscreen', 'is-dragging');
      drawer.style.transform = '';
      drawer.inert = true;
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus({ preventScroll: true });
      setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          backdrop.hidden = true;
        }
      }, 220);
    }
  }

  if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawer(false);
    }
  });

  if (handle && drawer) {
    handle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        drawer.classList.toggle('is-fullscreen');
      }
    });
  }

  // Swipe up to fullscreen / swipe down to close directly
  if (drawer) {
    var startY = 0;
    var currentY = 0;
    var tracking = false;
    var startedInDragZone = false;
    var dragZone = drawer.querySelector('[data-drawer-drag-zone]');

    drawer.addEventListener('touchstart', function (e) {
      if (!drawer.classList.contains('is-open') || e.touches.length !== 1) return;
      startedInDragZone = !!(dragZone && dragZone.contains(e.target));
      if (drawer.classList.contains('is-fullscreen') && !startedInDragZone) {
        tracking = false;
        return;
      }
      startY = e.touches[0].clientY;
      currentY = startY;
      tracking = true;
    }, { passive: true });

    drawer.addEventListener('touchmove', function (e) {
      if (!tracking || e.touches.length !== 1) return;
      currentY = e.touches[0].clientY;
      var deltaY = currentY - startY;

      if (deltaY > 0) {
        e.preventDefault();
        drawer.classList.add('is-dragging');
        drawer.style.transform = 'translateY(' + deltaY + 'px)';
      }
    }, { passive: false });

    drawer.addEventListener('touchend', function () {
      if (!tracking) return;
      tracking = false;
      var deltaY = currentY - startY;
      drawer.classList.remove('is-dragging');
      drawer.style.transform = '';

      if (deltaY < -45 && !drawer.classList.contains('is-fullscreen')) {
        drawer.classList.add('is-fullscreen');
      } else if (deltaY > 60) {
        setDrawer(false);
      }
    });
  }

  // Infinite scroll for paginated lists
  var listEl = document.querySelector('[data-infinite-list]');
  var sentinel = document.querySelector('[data-infinite-sentinel]');
  if (listEl && sentinel && 'IntersectionObserver' in window) {
    var loading = false;

    function loadNextPage() {
      var nextUrl = sentinel.getAttribute('data-next-url');
      if (!nextUrl || loading) return;
      loading = true;
      sentinel.classList.add('is-loading');

      fetch(nextUrl)
        .then(function (res) { return res.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var nextList = doc.querySelector('[data-infinite-list]');
          var nextSentinel = doc.querySelector('[data-infinite-sentinel]');

          if (nextList) {
            Array.from(nextList.children).forEach(function (card) {
              listEl.appendChild(card);
              if (typeof renderMathInElement === 'function') {
                renderMathInElement(card, {
                  delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '\\[', right: '\\]', display: true },
                    { left: '$', right: '$', display: false },
                    { left: '\\(', right: '\\)', display: false }
                  ],
                  throwOnError: false
                });
              }
            });
          }

          var upcomingUrl = nextSentinel ? nextSentinel.getAttribute('data-next-url') : '';
          if (upcomingUrl) {
            sentinel.setAttribute('data-next-url', upcomingUrl);
          } else {
            observer.disconnect();
            sentinel.remove();
          }
        })
        .catch(function () {
          observer.disconnect();
        })
        .finally(function () {
          loading = false;
          sentinel.classList.remove('is-loading');
        });
    }

    var observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) {
        loadNextPage();
      }
    }, { rootMargin: '200px 0px' });

    observer.observe(sentinel);
  }

  // Auto-hide bottom mobile nav on scroll down, show on scroll up
  var mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) {
    var lastScrollY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      if (document.body.classList.contains('is-drawer-open')) return;
      var currentY = window.scrollY || 0;

      if (currentY <= 16) {
        mobileNav.classList.remove('is-hidden');
        lastScrollY = currentY;
        return;
      }

      if (Math.abs(currentY - lastScrollY) < 8) return;

      if (currentY > lastScrollY) {
        mobileNav.classList.add('is-hidden');
      } else {
        mobileNav.classList.remove('is-hidden');
      }
      lastScrollY = currentY;
    }, { passive: true });
  }

  // Code block copy buttons
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-code-copy]');
    if (!btn) return;
    var block = btn.closest('.code-block');
    var codeEl = block ? (block.querySelector('.lntd:last-child pre code') || block.querySelector('pre code')) : null;
    if (!codeEl || !navigator.clipboard) return;

    navigator.clipboard.writeText(codeEl.innerText).then(function () {
      btn.classList.add('is-copied');
      setTimeout(function () {
        btn.classList.remove('is-copied');
      }, 1500);
    });
  });

  // Toast helper
  var toastEl = document.getElementById('toast-notice');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 1600);
  }

  // Tap LaTeX formula to copy raw TeX source
  document.addEventListener('click', function (e) {
    var katexEl = e.target.closest('.article-prose .katex');
    if (!katexEl) return;
    if (window.getSelection && window.getSelection().toString()) return;
    var ann = katexEl.querySelector('annotation[encoding="application/x-tex"]');
    var tex = ann ? ann.textContent.trim() : '';
    if (!tex || !navigator.clipboard) return;

    navigator.clipboard.writeText(tex).then(function () {
      katexEl.classList.add('is-copied');
      showToast('Copied LaTeX');
      setTimeout(function () {
        katexEl.classList.remove('is-copied');
      }, 600);
    });
  });

  // Tap image or diagram to zoom & pan via Panzoom in lightbox
  var lightbox = document.getElementById('diagram-lightbox');
  var lightboxStage = lightbox ? lightbox.querySelector('[data-lightbox-stage]') : null;
  var lightboxClose = lightbox ? lightbox.querySelector('[data-lightbox-close]') : null;
  var lightboxResetBtn = lightbox ? lightbox.querySelector('[data-lightbox-zoom="0"]') : null;
  var panzoomInstance = null;
  var lightboxHistoryPushed = false;

  function closeLightbox(fromPopState) {
    if (!lightbox || lightbox.hidden) return;
    if (lightbox.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    if (panzoomInstance) {
      panzoomInstance.destroy();
      panzoomInstance = null;
    }
    lightbox.hidden = true;
    lightbox.inert = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('is-drawer-open');
    document.body.classList.remove('is-drawer-open');
    if (lightboxStage) lightboxStage.innerHTML = '';

    if (lightboxHistoryPushed) {
      lightboxHistoryPushed = false;
      if (!fromPopState && window.history && window.history.state && window.history.state.diagramLightbox) {
        window.history.back();
      }
    }
  }

  if (lightbox && lightboxStage) {
    function openLightboxWith(el) {
      lightboxStage.innerHTML = '';
      lightboxStage.appendChild(el);
      if (lightboxResetBtn) lightboxResetBtn.textContent = '100%';

      lightbox.hidden = false;
      lightbox.inert = false;
      lightbox.setAttribute('aria-hidden', 'false');
      document.documentElement.classList.add('is-drawer-open');
      document.body.classList.add('is-drawer-open');

      if (window.history && window.history.pushState) {
        window.history.pushState({ diagramLightbox: true }, '');
        lightboxHistoryPushed = true;
      }

      if (typeof Panzoom === 'function') {
        panzoomInstance = Panzoom(el, {
          maxScale: 4,
          minScale: 0.5,
          step: 0.3
        });
        el.addEventListener('panzoomzoom', function (ev) {
          if (lightboxResetBtn && ev.detail) {
            lightboxResetBtn.textContent = Math.round(ev.detail.scale * 100) + '%';
          }
        });
      }
    }

    document.addEventListener('click', function (e) {
      var img = e.target.closest('.article-prose img');
      if (img) {
        var imgClone = document.createElement('img');
        imgClone.src = img.currentSrc || img.src;
        imgClone.alt = img.alt || '';
        imgClone.style.maxWidth = 'none';
        imgClone.style.width = Math.min(window.innerWidth * 0.92, img.naturalWidth || 800) + 'px';
        imgClone.style.height = 'auto';
        openLightboxWith(imgClone);
        return;
      }

      var block = e.target.closest('.diagram-block');
      if (!block) return;
      var svg = block.querySelector('svg');
      if (!svg) return;

      var rect = svg.getBoundingClientRect();
      var clone = svg.cloneNode(true);
      clone.style.maxWidth = 'none';
      clone.style.width = Math.max(rect.width, 300) + 'px';
      clone.style.height = 'auto';
      openLightboxWith(clone);
    });

    lightboxStage.addEventListener('wheel', function (e) {
      if (panzoomInstance) {
        panzoomInstance.zoomWithWheel(e);
      }
    }, { passive: false });

    var pointerDownOnBackdrop = false;

    lightbox.addEventListener('pointerdown', function (e) {
      pointerDownOnBackdrop = (e.target === lightboxStage || e.target.classList.contains('lightbox-toolbar'));
    });

    lightbox.addEventListener('click', function (e) {
      var zoomBtn = e.target.closest('[data-lightbox-zoom="0"]');
      if (zoomBtn && panzoomInstance) {
        panzoomInstance.reset();
        return;
      }

      if (pointerDownOnBackdrop && (e.target === lightboxStage || e.target.classList.contains('lightbox-toolbar'))) {
        closeLightbox(false);
      }
      pointerDownOnBackdrop = false;
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', function () {
        closeLightbox(false);
      });
    }
    window.addEventListener('popstate', function () {
      if (!lightbox.hidden) {
        closeLightbox(true);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox(false);
      }
    });
  }

  // Instant filter on /tags/
  var tagFilterInput = document.querySelector('[data-tag-filter]');
  var tagGroups = document.querySelectorAll('[data-tag-group]');
  var tagEmptyHint = document.querySelector('[data-tag-empty]');
  if (tagFilterInput && tagGroups.length > 0) {
    tagFilterInput.addEventListener('input', function () {
      var q = tagFilterInput.value.trim().toLowerCase();
      var visibleGroups = 0;

      tagGroups.forEach(function (group) {
        var pills = group.querySelectorAll('.tag-pill');
        var visibleInGroup = 0;
        pills.forEach(function (pill) {
          var name = pill.getAttribute('data-tag-name') || '';
          var match = !q || name.indexOf(q) !== -1;
          pill.hidden = !match;
          if (match) visibleInGroup += 1;
        });
        group.hidden = visibleInGroup === 0;
        if (visibleInGroup > 0) visibleGroups += 1;
      });

      if (tagEmptyHint) {
        tagEmptyHint.hidden = visibleGroups > 0;
      }
    });
  }
});
