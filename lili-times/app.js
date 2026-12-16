(() => {
  'use strict';

  /* ========================================================================
     CURATED GALLERY DATA (using photos/01.jpg .. photos/49.jpg)
     Categories: family | cult | couple | funny
     ======================================================================== */
  const GALLERY_PHOTOS = [
    {
      src: 'photos/18.jpg',
      alt: 'לילי ומילה באגם גארדה',
      caption: 'אגם גארדה: כובע, חיוך של מיליון דולר ומילה בצמוד.',
      categories: ['family', 'cult'],
      pos: 'center 15%',
    },
    {
      src: 'photos/03.jpg',
      alt: 'משפחה באגם גארדה מול ההרים',
      caption: 'הרכב מלא על שפת אגם גארדה מול ההרים.',
      categories: ['family'],
      pos: 'center 50%',
    },
    {
      src: 'photos/45.jpg',
      alt: 'לילי בסט Alo Yoga שותה גולדסטאר',
      caption: 'סט נייבי של Alo Yoga + פחית גולדסטאר — אייקון תרבות.',
      categories: ['funny', 'couple'],
      pos: '32% top',
    },
    {
      src: 'photos/22.jpg',
      alt: 'לילי ומילה ישנות בטסלה',
      caption: 'כיבוי מערכות מסונכרן בטסלה — תמונת העשור.',
      categories: ['funny', 'family'],
      pos: 'center 45%',
    },
    {
      src: 'photos/23.jpg',
      alt: 'לילי ומילה בבנדנות תואמות עם פיץ',
      caption: 'הכת של אמא בהתכנסות חירום: בנדנות תואמות ופיץ מאחור.',
      categories: ['cult', 'funny'],
      pos: 'center 20%',
    },
    {
      src: 'photos/43.jpg',
      alt: 'צילום הריון מצחיק עם בעיטה בצחוק',
      caption: 'צילומי הריון גרסת יעקבסון — אפס דרמה, 100% צחוק.',
      categories: ['funny', 'couple'],
      pos: 'center 35%',
    },
    {
      src: 'photos/08.jpg',
      alt: 'כל הארבעה במרפסת בלבן עם פיץ',
      caption: 'לילה בלבן במרפסת: מילה מחבקת את פיץ וכולם מאושרים.',
      categories: ['family', 'cult'],
      pos: 'center 25%',
    },
    {
      src: 'photos/36.jpg',
      alt: 'סלפי מול המראה של Liat & gal עם מילה התינוקת ופיץ',
      caption: 'המראה של Liat & gal: הימים הראשונים של הרביעייה.',
      categories: ['family', 'cult'],
      pos: 'center 20%',
    },
    {
      src: 'photos/41.jpg',
      alt: 'צללית רומנטית בשקיעה על הים',
      caption: 'שקיעה על קו המים — רגע של קסם נקי.',
      categories: ['couple'],
      pos: 'center 35%',
    },
    {
      src: 'photos/39.jpg',
      alt: 'חליפות Speed Racer בהריון',
      caption: 'Speed Racer בהריון: גם בחודש מתקדם, מקום ראשון בפורים.',
      categories: ['funny', 'couple'],
      pos: 'center 25%',
    },
    {
      src: 'photos/05.jpg',
      alt: 'אחו אלפיני עם פסגות מושלגות',
      caption: 'באלפים: מילה על הכתפיים של גל ולילי בסטייל אירופאי.',
      categories: ['family'],
      pos: 'center 25%',
    },
    {
      src: 'photos/13.jpg',
      alt: 'הדולומיטים סצ׳דה עם מילה במנשא',
      caption: 'פסגות הדולומיטים: כובע קש, מנשא ונוף מהסרטים.',
      categories: ['family'],
      pos: 'center 25%',
    },
    {
      src: 'photos/16.jpg',
      alt: 'לילי מרימה את מילה כמו אווירון על הדשא',
      caption: 'טיסת אווירון ישירה של לילי איירליינס על הדשא.',
      categories: ['cult'],
      pos: 'center 30%',
    },
    {
      src: 'photos/17.jpg',
      alt: 'לילי מרימה את מילה גבוה בבריכה',
      caption: 'הנפה אולימפית בבריכה — האמא הכי כיפית ביקום.',
      categories: ['cult'],
      pos: 'center 25%',
    },
    {
      src: 'photos/21.jpg',
      alt: 'לילי ומילה בקרטינג על הדשא',
      caption: 'קרטינג על הדשא בצחוק פרוע — גננת, אמא ונהגת מרוצים.',
      categories: ['cult', 'funny'],
      pos: 'center 25%',
    },
    {
      src: 'photos/26.jpg',
      alt: 'קרדיגנים תואמים עם לבבות אדומים',
      caption: 'קרדיגני לבבות תואמים וחיבוק מלמעלה.',
      categories: ['cult'],
      pos: 'center 25%',
    },
    {
      src: 'photos/27.jpg',
      alt: 'פיקניק בשדה פרגים בקרדיגני לבבות',
      caption: 'פיקניק בשדה פרגים עם כריות וסטייל תואם.',
      categories: ['cult'],
      pos: 'center 25%',
    },
    {
      src: 'photos/20.jpg',
      alt: 'מילה חובשת את הכובע הענק של לילי',
      caption: 'כשהמאמינה הראשית מאמצת את הכובע של מנהיגת הכת.',
      categories: ['cult', 'funny'],
      pos: 'center 25%',
    },
    {
      src: 'photos/24.jpg',
      alt: 'מילה על הכתפיים של לילי בקפוצ׳ון דינוזאור ורוד',
      caption: 'מילה על הכתפיים בקפוצ׳ון דינוזאור ורוד.',
      categories: ['cult'],
      pos: 'center 20%',
    },
    {
      src: 'photos/29.jpg',
      alt: 'לילי מרימה ומנשקת את הלחי של מילה מול הגבעות',
      caption: 'נשיקה באוויר מול הגבעות הירוקות.',
      categories: ['cult'],
      pos: 'center 20%',
    },
    {
      src: 'photos/32.jpg',
      alt: 'נשיקה בשעת זהב בלבן',
      caption: 'שעת זהב בלבן — פשוט מושלמים.',
      categories: ['couple'],
      pos: 'center 35%',
    },
    {
      src: 'photos/38.jpg',
      alt: 'נשיקה בשקיעה על החוף עם פיץ',
      caption: 'נשיקה בשקיעה על החוף, ופיץ בודק שאין חריגות.',
      categories: ['couple', 'family'],
      pos: 'center 22%',
    },
    {
      src: 'photos/47.jpg',
      alt: 'נשיקה במים הטורקיזיים של תאילנד',
      caption: 'תאילנד: מים טורקיז ואהבה בלי פילטר.',
      categories: ['couple'],
      pos: 'center 30%',
    },
    {
      src: 'photos/49.jpg',
      alt: 'הליכה יד ביד בריזורט Keemala בתאילנד',
      caption: 'Keemala, תאילנד — יד ביד בלבן.',
      categories: ['couple'],
      pos: 'center 50%',
    },
    {
      src: 'photos/33.jpg',
      alt: 'גל מנשק את הלחי של לילי על גבעה אלפינית',
      caption: 'נשיקה על גבעה ירוקה באלפים.',
      categories: ['couple'],
      pos: 'center 25%',
    },
    {
      src: 'photos/37.jpg',
      alt: 'תצפית באתונה, לילי בכובע קש ומכנסיים ורודים',
      caption: 'תצפית באתונה — שיק ורוד על רקע העיר.',
      categories: ['couple'],
      pos: 'center 20%',
    },
    {
      src: 'photos/02.jpg',
      alt: 'מעלית בחלוקי ספא כחולים עם לשון בחוץ',
      caption: 'חלוקי ספא כחולים, לשון בחוץ ומילה קופצת למטה.',
      categories: ['funny', 'family'],
      pos: 'center 20%',
    },
    {
      src: 'photos/04.jpg',
      alt: 'סלפי משפחתי בשכיבה כשמילה לועסת קופסת פלסטיק',
      caption: 'אנחנו צוחקים למצלמה, ומילה מרוכזת בלעיסת קופסת פלסטיק.',
      categories: ['funny', 'family'],
      pos: 'center 25%',
    },
    {
      src: 'photos/19.jpg',
      alt: 'סלפי במיטה עם קרקר ופרצוף מצחיק',
      caption: 'קרקר במיטה ופרצופים מצחיקים עם מילה.',
      categories: ['funny', 'cult'],
      pos: 'center 20%',
    },
    {
      src: 'photos/11.jpg',
      alt: 'FlyBox בחליפות צהובות וקסדות עם מילה התינוקת',
      caption: 'צוות FlyBox בחליפות צהובות — מוכנים להמראה.',
      categories: ['funny', 'family'],
      pos: 'center 25%',
    },
    {
      src: 'photos/46.jpg',
      alt: 'סלפי רחוב בלילה עם פרצוף מצחיק של גל מאחור',
      caption: 'לילי זוהרת, וגל עושה פרצוף פוטובומב מאחור.',
      categories: ['funny', 'couple'],
      pos: 'center 20%',
    },
    {
      src: 'photos/15.jpg',
      alt: 'טיול שקיעה בשכונה במוד מעופף',
      caption: 'טיול שקיעה בשכונה — פליז אוברסייז ומוד מעופף קלאסי.',
      categories: ['funny', 'cult'],
      pos: 'center 20%',
    },
    {
      src: 'photos/09.jpg',
      alt: 'בריכה בקיץ עם כובע קש וחיוך למילה',
      caption: 'קיץ בבריכה: כובע קש, מים וחיוך שאי אפשר לעמוד בפניו.',
      categories: ['family'],
      pos: 'center 20%',
    },
    {
      src: 'photos/10.jpg',
      alt: 'סלפי מעלית בלוק חורף שמנת-לבן',
      caption: 'סלפי מעלית בלוק חורפי מדוגם של כל המשפחה.',
      categories: ['family'],
      pos: 'center 20%',
    },
    {
      src: 'photos/28.jpg',
      alt: 'ליד הטסלה בלוק חום ואגז עם מילה',
      caption: 'סטייל מושלם ליד הטסלה — בחסות העגלה ב-Next.',
      categories: ['cult', 'family'],
      pos: 'center 20%',
    },
    {
      src: 'photos/40.jpg',
      alt: 'צילום הריון בשחור-לבן על הסלעים',
      caption: 'שחור-לבן על הסלעים — צוחקים יחד מכל הלב.',
      categories: ['couple'],
      pos: 'center 25%',
    },
  ];

  /* ========================================================================
     GALLERY RENDER & FILTERING
     ======================================================================== */
  const galleryGrid = document.getElementById('galleryGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  let activeGalleryItems = [...GALLERY_PHOTOS];

  function renderGallery(filter) {
    activeGalleryItems =
      filter === 'all'
        ? [...GALLERY_PHOTOS]
        : GALLERY_PHOTOS.filter((item) => item.categories.includes(filter));

    const fragment = document.createDocumentFragment();
    activeGalleryItems.forEach((item, index) => {
      const card = document.createElement('figure');
      card.className = 'gallery-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `פתיחת תמונה: ${item.caption}`);

      const imgWrap = document.createElement('div');
      imgWrap.className = 'gallery-card-img-wrap';

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.style.objectPosition = item.pos || 'center 20%';

      const caption = document.createElement('figcaption');
      caption.className = 'gallery-card-caption';
      caption.textContent = item.caption;

      imgWrap.appendChild(img);
      card.appendChild(imgWrap);
      card.appendChild(caption);

      const openHandler = () => openLightbox(activeGalleryItems, index);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      fragment.appendChild(card);
    });

    galleryGrid.innerHTML = '';
    galleryGrid.appendChild(fragment);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderGallery(filter);
    });
  });

  renderGallery('all');

  /* ========================================================================
     PRINTED MAGAZINE VERSIONS TAB MENU (V1 / V2 / V3)
     ======================================================================== */
  const MAGAZINE_VERSIONS = {
    v1: { label: 'V1 Classic Times', pages: 6 },
    v2: { label: 'V2 Vogue Chic (מהדורת הדפוס)', pages: 6 },
    v3: { label: 'V3 Warm Scrapbook', pages: 6 },
  };

  const versionTabs = Array.from(document.querySelectorAll('.version-tab'));
  const versionPanels = new Map(
    Array.from(document.querySelectorAll('[data-version-panel]')).map((panel) => [
      panel.dataset.versionPanel,
      panel,
    ])
  );
  const renderedVersions = new Set();

  function buildVersionItems(versionKey) {
    const meta = MAGAZINE_VERSIONS[versionKey];
    if (!meta) return [];
    return Array.from({ length: meta.pages }, (_, i) => {
      const pageNum = i + 1;
      return {
        src: `versions/${versionKey}/page-${pageNum}.jpg`,
        alt: `${meta.label} — עמוד ${pageNum} מתוך ${meta.pages}`,
        caption: `${meta.label} • עמוד ${pageNum} מתוך ${meta.pages}`,
      };
    });
  }

  function renderVersionPanel(versionKey) {
    if (renderedVersions.has(versionKey)) return;
    const panel = versionPanels.get(versionKey);
    const meta = MAGAZINE_VERSIONS[versionKey];
    if (!panel || !meta) return;

    const items = buildVersionItems(versionKey);
    const grid = document.createElement('div');
    grid.className = 'version-pages-grid';

    items.forEach((item, index) => {
      const card = document.createElement('figure');
      card.className = 'version-page-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `פתיחת ${item.alt} במסך מלא`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.decoding = 'async';

      const cap = document.createElement('figcaption');
      cap.className = 'version-page-caption';
      cap.innerHTML = `<span>עמוד ${index + 1} מתוך ${meta.pages}</span><span class="version-page-zoom">לחצי להגדלה</span>`;

      card.appendChild(img);
      card.appendChild(cap);

      const openHandler = () => openLightbox(items, index);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(card);
    });

    panel.innerHTML = '';
    panel.appendChild(grid);
    renderedVersions.add(versionKey);
  }

  function selectVersion(versionKey, { updateHash = false, scrollToSection = false } = {}) {
    if (!MAGAZINE_VERSIONS[versionKey]) return;

    renderVersionPanel(versionKey);

    versionTabs.forEach((tab) => {
      const isActive = tab.dataset.version === versionKey;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    versionPanels.forEach((panel, key) => {
      panel.hidden = key !== versionKey;
    });

    if (updateHash && window.location.hash !== `#${versionKey}`) {
      history.replaceState(null, '', `#${versionKey}`);
    }

    if (scrollToSection) {
      const section = document.getElementById('versions');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  versionTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      selectVersion(tab.dataset.version, { updateHash: true });
    });

    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      // RTL tablist: ArrowRight moves to previous tab, ArrowLeft moves to next tab
      if (e.key === 'ArrowRight') nextIdx = (idx - 1 + versionTabs.length) % versionTabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx + 1) % versionTabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = versionTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const nextTab = versionTabs[nextIdx];
        nextTab.focus();
        selectVersion(nextTab.dataset.version, { updateHash: true });
      }
    });
  });

  function syncVersionFromHash(scrollIfMatched) {
    const hashKey = window.location.hash.replace('#', '').toLowerCase();
    if (MAGAZINE_VERSIONS[hashKey]) {
      selectVersion(hashKey, { updateHash: false, scrollToSection: scrollIfMatched });
      return true;
    }
    return false;
  }

  if (!syncVersionFromHash(true)) {
    selectVersion('v2', { updateHash: false });
  }

  window.addEventListener('hashchange', () => {
    syncVersionFromHash(true);
  });

  /* ========================================================================
     FULLSCREEN LIGHTBOX (EDITORIAL PHOTOS + GALLERY PHOTOS)
     ======================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let lightboxList = [];
  let lightboxIndex = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  // Bind all editorial photos with [data-lightbox]
  const editorialImgs = Array.from(document.querySelectorAll('img[data-lightbox]'));
  const editorialItems = editorialImgs.map((img) => ({
    src: img.getAttribute('src'),
    alt: img.getAttribute('alt') || '',
    caption: img.dataset.caption || img.getAttribute('alt') || '',
  }));

  editorialImgs.forEach((img, idx) => {
    img.addEventListener('click', () => openLightbox(editorialItems, idx));
  });

  function updateLightboxView() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxList.length}`;
  }

  function openLightbox(items, startIndex) {
    lightboxList = items;
    lightboxIndex = startIndex;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!lightboxList.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxList.length) % lightboxList.length;
    updateLightboxView();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));

  lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    // RTL intuition: Right arrow goes to previous (right), Left arrow goes to next (left)
    if (e.key === 'ArrowRight') stepLightbox(-1);
    if (e.key === 'ArrowLeft') stepLightbox(1);
  });

  lightbox.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        // Swipe right -> previous, swipe left -> next
        stepLightbox(diff > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  /* ========================================================================
     CONFETTI ENGINE & BIRTHDAY TOAST
     ======================================================================== */
  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctx = confettiCanvas.getContext('2d');
  const toastEl = document.getElementById('toast');
  let confettiPieces = [];
  let confettiRaf = null;
  let toastTimer = null;

  const CONFETTI_COLORS = ['#C59B5F', '#8C2F39', '#E6CFA8', '#D98E96', '#FFF8EE', '#B07B3C'];
  const TOAST_MESSAGES = [
    'מזל טוב ליום הולדת 32 לילי! לחיים 🥂',
    'יום הולדת שמח למלכת הבית! 🎉',
    'לחיים ל-32 הכי יפות, מצחיקות ומושלמות שיש! ✨',
  ];
  let toastIndex = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 3600);
  }

  function launchConfetti() {
    const count = window.innerWidth < 640 ? 95 : 150;
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      const originX = fromLeft ? w * 0.2 : w * 0.8;
      const originY = h * 0.28 + (Math.random() - 0.5) * 80;
      const angle = fromLeft
        ? -Math.PI * 0.22 - Math.random() * 0.9
        : -Math.PI * 0.78 + Math.random() * 0.9;
      const speed = 5 + Math.random() * 9;

      confettiPieces.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2.5,
        vy: Math.sin(angle) * speed - 2,
        size: 6 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: 0.006 + Math.random() * 0.006,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      });
    }

    showToast(TOAST_MESSAGES[toastIndex % TOAST_MESSAGES.length]);
    toastIndex += 1;

    if (!confettiRaf) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);

    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16; // gentle gravity
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (confettiPieces.length > 0) {
      confettiRaf = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiRaf = null;
    }
  }

  document.querySelectorAll('[data-confetti]').forEach((btn) => {
    btn.addEventListener('click', launchConfetti);
  });

  /* ========================================================================
     GIFT REVEAL INTERACTION & ANIMATED UGG SHOWCASE
     ======================================================================== */
  const giftRevealBtn = document.getElementById('giftRevealBtn');
  const giftRevealPanel = document.getElementById('giftRevealPanel');
  const uggStage = document.getElementById('uggStage');
  const uggShoeImg = document.getElementById('uggShoeImg');
  const uggAngleButtons = Array.from(document.querySelectorAll('.ugg-angle-btn'));
  let shoeIdleTimer = null;

  function triggerShoeEntrance() {
    if (!uggShoeImg || !uggStage) return;
    clearTimeout(shoeIdleTimer);
    uggShoeImg.classList.remove('is-dropping', 'is-idle');
    uggStage.classList.remove('is-shining');
    // Force reflow so re-clicking restarts the drop & shine animations cleanly
    void uggShoeImg.offsetWidth;
    uggShoeImg.classList.add('is-dropping');
    uggStage.classList.add('is-shining');
    shoeIdleTimer = setTimeout(() => {
      uggShoeImg.classList.remove('is-dropping');
      uggShoeImg.classList.add('is-idle');
    }, 980);
  }

  if (giftRevealBtn && giftRevealPanel) {
    giftRevealBtn.addEventListener('click', () => {
      launchConfetti();
      const wasOpen = giftRevealPanel.classList.contains('is-open');
      if (!wasOpen) {
        giftRevealPanel.classList.add('is-open');
        giftRevealPanel.setAttribute('aria-hidden', 'false');
        giftRevealBtn.setAttribute('aria-expanded', 'true');
      }
      if (uggShoeImg) uggShoeImg.loading = 'eager';
      triggerShoeEntrance();
    });
  }

  if (uggShoeImg) {
    const uggLightboxItems = [
      {
        src: 'assets/ugg-1.jpg',
        alt: 'UGG Disquette Heritage בצבע Chestnut — זווית 1',
        caption: 'UGG Disquette Heritage בצבע Chestnut',
      },
      {
        src: 'assets/ugg-2.jpg',
        alt: 'UGG Disquette Heritage בצבע Chestnut — זווית 2',
        caption: 'UGG Disquette Heritage בצבע Chestnut',
      },
    ];

    uggAngleButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        uggAngleButtons.forEach((b) => b.classList.toggle('active', b === btn));
        uggShoeImg.src = btn.dataset.uggSrc;
        uggShoeImg.dataset.angleIndex = String(idx);
      });
    });

    uggShoeImg.addEventListener('click', () => {
      const idx = Number(uggShoeImg.dataset.angleIndex || 0);
      openLightbox(uggLightboxItems, idx);
    });
  }

  /* ========================================================================
     SCROLL PROGRESS, BACK TO TOP, ACTIVE NAV, REVEAL OBSERVER
     ======================================================================== */
  const readingProgress = document.getElementById('readingProgress');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    readingProgress.style.width = `${pct}%`;

    backToTop.classList.toggle('visible', scrollTop > 420);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Active nav highlighting
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const match = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', match);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }
})();
