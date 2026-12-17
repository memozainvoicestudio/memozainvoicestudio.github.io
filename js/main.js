document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Drawer
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Showcase Tabs (App Tour & Customize Studio)
  function initShowcaseTabs(tabSelector, imgId, captionId) {
    const tabs = document.querySelectorAll(tabSelector);
    const stageImg = document.getElementById(imgId);
    const stageCaption = document.getElementById(captionId);

    if (!tabs.length || !stageImg) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const nextSrc = tab.getAttribute('data-img');
        const nextAlt = tab.getAttribute('data-alt') || '';
        const nextCaption = tab.getAttribute('data-caption') || '';

        if (nextSrc) {
          stageImg.src = nextSrc;
          stageImg.alt = nextAlt;
        }
        if (stageCaption) {
          stageCaption.textContent = nextCaption;
        }
      });
    });
  }

  initShowcaseTabs('.app-tour-tab', 'appTourImg', 'appTourCaption');
  initShowcaseTabs('.studio-tab', 'studioTourImg', 'studioTourCaption');

  // 300 DPI Template Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const templateCards = document.querySelectorAll('.template-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');

      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      templateCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Image Zoom Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || 'Preview';
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || alt || '';
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-zoom]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.tagName === 'IMG' ? trigger : trigger.querySelector('img');
      if (!img) return;
      const caption = trigger.getAttribute('data-caption') || img.alt;
      openLightbox(img.src, img.alt, caption);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
