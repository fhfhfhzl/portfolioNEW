'use strict';
(() => {
  const gallery = document.querySelector('.graphic-gallery');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('.gallery-count');
  const groups = [...document.querySelectorAll('.gallery-group')];
  // Measure the actual toolbar, action strip and longest caption, not a fixed
  // guessed height. The next row begins below the viewport while scrolling stays unchanged.
  const section = gallery?.closest('.graphic-section');
  const desktop = matchMedia('(min-width: 621px)');
  let sizingFrame = 0;
  function fitPreviews() {
    sizingFrame = 0;
    if (!section || !desktop.matches) {
      section?.style.removeProperty('--graphic-preview-height');
      section?.style.removeProperty('--graphic-row-gap');
      return;
    }
    const firstGroup = groups.find(group => !group.hidden);
    if (!firstGroup || firstGroup.dataset.group === 'web') return;
    const grid = firstGroup.querySelector('.gallery-grid');
    const columns = grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 3;
    const cards = [...firstGroup.querySelectorAll('.graphic-card')].filter(card => !card.hidden).slice(0, Math.max(1, columns));
    if (!cards.length) return;
    const firstFrame = cards[0].querySelector('.artwork-frame');
    if (!firstFrame || firstFrame.getBoundingClientRect().width === 0) return;
    const chrome = Math.max(...cards.map(card => {
      const frame = card.querySelector('.artwork-frame');
      return card.getBoundingClientRect().height - frame.getBoundingClientRect().height;
    }));
    const toolbar = section.querySelector('.gallery-toolbar');
    const header = document.querySelector('header');
    const headerHeight = header?.getBoundingClientRect().height || 120;
    const sectionPadding = parseFloat(getComputedStyle(section).paddingTop) || 0;
    const toolbarHeight = toolbar ? toolbar.getBoundingClientRect().height + (parseFloat(getComputedStyle(toolbar).marginBottom) || 0) : 0;
    const fallback = document.documentElement.classList.contains('fullpage-fallback');
    const layoutTop = fallback ? headerHeight + 24 + sectionPadding : Math.max(headerHeight + 30, sectionPadding);
    const scroller = section.querySelector('.fp-overflow');
    const relativeTop = firstFrame.getBoundingClientRect().top - section.getBoundingClientRect().top + (scroller?.scrollTop || 0);
    const imageTop = Math.max(layoutTop + toolbarHeight, relativeTop + (fallback ? headerHeight + 24 : 0));
    const viewportHeight = document.documentElement.clientHeight;
    const height = Math.max(100, Math.floor(viewportHeight - imageTop - chrome - 40));
    section.style.setProperty('--graphic-preview-height', height + 'px');
    // Keep the start of the next row below the initial viewport, even when a
    // category (like Promotion) has no extra AI-credit line in its captions.
    const rowHeight = Math.max(...cards.map(card => card.getBoundingClientRect().height));
    const rowGap = Math.max(64, Math.ceil(viewportHeight - imageTop - rowHeight + 48));
    section.style.setProperty('--graphic-row-gap', rowGap + 'px');
  }
  function scheduleSizing() {
    if (!sizingFrame) sizingFrame = requestAnimationFrame(fitPreviews);
  }
  if (section) {
    addEventListener('resize', scheduleSizing, {passive:true});
    addEventListener('load', scheduleSizing, {once:true});
    addEventListener('hashchange', scheduleSizing);
    desktop.addEventListener('change', scheduleSizing);
    document.fonts?.ready.then(scheduleSizing);
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(scheduleSizing);
      const measured = [section.querySelector('.gallery-toolbar'), document.querySelector('header'),
        ...section.querySelectorAll('.graphic-card .project-info, .image-action')];
      measured.filter(Boolean).forEach(el => observer.observe(el));
    }
    scheduleSizing();
  }
  // Keep all four detail works in the same carousel rather than a hidden second row.
  const detailGroup = groups.find(group => group.dataset.group === 'detail');
  const detailCards = detailGroup ? [...detailGroup.querySelectorAll('.graphic-card')] : [];
  const detailControls = detailGroup?.querySelector('.detail-slider-controls');
  const detailPrev = detailControls?.querySelector('[data-detail-prev]');
  const detailNext = detailControls?.querySelector('[data-detail-next]');
  const detailStatus = detailControls?.querySelector('.detail-slider-status');
  const detailWide = matchMedia('(min-width: 1001px)');
  let detailStart = 0;
  function renderDetail() {
    if (!detailControls || !detailPrev || !detailNext || !detailStatus || !detailCards.length) return;
    const perView = detailWide.matches ? 3 : desktop.matches ? 2 : 1;
    const last = Math.max(0, detailCards.length - perView);
    detailStart = Math.max(0, Math.min(last, detailStart));
    const end = Math.min(detailStart + perView, detailCards.length);
    detailCards.forEach((card, index) => card.hidden = index < detailStart || index >= end);
    detailPrev.disabled = detailStart === 0;
    detailNext.disabled = detailStart === last;
    detailStatus.textContent = (detailStart + 1) + '–' + end + ' / ' + detailCards.length;
    detailControls.hidden = detailCards.length <= perView;
    scheduleSizing();
  }
  detailPrev?.addEventListener('click', () => { detailStart--; renderDetail(); });
  detailNext?.addEventListener('click', () => { detailStart++; renderDetail(); });
  detailWide.addEventListener('change', renderDetail);
  desktop.addEventListener('change', renderDetail);
  renderDetail();
  function filter(key) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === key)));
    groups.forEach(group => group.hidden = key !== 'all' && group.dataset.group !== key);
    const visible = groups.filter(group => !group.hidden).reduce((n,group) => n + group.querySelectorAll('.graphic-card').length,0);
    if (count) count.textContent = '총 ' + visible + '개 작업물';
    scheduleSizing();
    // Keep the category controls visible when a shorter collection is selected.
    const toolbar = gallery?.previousElementSibling;
    if (toolbar && gallery.getBoundingClientRect().top < (document.querySelector('header')?.offsetHeight || 0)) toolbar.scrollIntoView({block:'start'});
  }
  buttons.forEach(button => button.addEventListener('click',() => filter(button.dataset.filter)));
  if (new URLSearchParams(location.search).get('graphic') === 'card-news') filter('card-news');
  const viewer = document.querySelector('.project-viewer');
  if (!viewer) return;
  const image = viewer.querySelector('#viewer-image');
  const title = viewer.querySelector('#viewer-title');
  const scroll = viewer.querySelector('.viewer-scroll');
  const prev = viewer.querySelector('.viewer-prev');
  const next = viewer.querySelector('.viewer-next');
  const error = document.createElement('p');
  error.className = 'viewer-error'; error.textContent = '이미지 파일을 불러올 수 없습니다. 원본 이미지 경로를 확인해 주세요.'; error.hidden = true;
  scroll.append(error);
  const series = document.createElement('div');
  series.className = 'viewer-series';
  series.hidden = true;
  scroll.append(series);
  let opener = null, items = [], index = 0, oldOverflow = '';
  function display(i) {
    index = i;
    const item = items[i];
    if (!item) return;
    title.textContent = item.dataset.title;
    image.alt = item.dataset.title + ' 원본 작업물';
    error.hidden = true;
    series.replaceChildren();
    const pages = (item.dataset.images || '').split('|').filter(Boolean);
    if (pages.length) {
      image.hidden = true;
      image.removeAttribute('src');
      series.hidden = false;
      pages.forEach((src, idx) => {
        const figure = document.createElement('figure');
        const link = document.createElement('a');
        link.href = src;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', item.dataset.title + ' ' + (idx + 1) + '장 원본 새 창에서 보기');
        const page = document.createElement('img');
        page.src = src;
        page.width = Number(item.dataset.pageWidth) || 1080;
        page.height = Number(item.dataset.pageHeight) || 1080;
        page.style.aspectRatio = `${page.width} / ${page.height}`;
        page.alt = item.dataset.title + ' ' + (idx + 1) + '장';
        const caption = document.createElement('figcaption');
        caption.textContent = (idx + 1) + ' / ' + pages.length;
        link.append(page);
        figure.append(link, caption);
        series.append(figure);
      });
    } else {
      series.hidden = true;
      image.hidden = false;
      image.className = 'viewer-fit';
      image.src = item.dataset.full;
    }
    scroll.scrollTop = 0;
    prev.disabled = i === 0; next.disabled = i === items.length-1;
  }
  function open(button) {
    opener = button;
    if (button.classList.contains('project-thumbnail')) {
      items = [...document.querySelectorAll('.project-thumbnail[data-full]')].filter(b => !b.closest('.gallery-group[hidden]'));
    } else items = [button];
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.fullpage_api?.setAllowScrolling(false);
    window.fullpage_api?.setKeyboardScrolling(false);
    viewer.showModal();
    display(items.indexOf(button));
    viewer.querySelector('.viewer-close').focus();
  }
  document.addEventListener('click', e => {
    const button = e.target.closest('button[data-full]');
    if (button) open(button);
  });
  image.addEventListener('load', () => {
    image.className = image.naturalHeight > image.naturalWidth * 1.5 ? 'viewer-long' : 'viewer-fit';
  });
  image.addEventListener('error', () => { if (viewer.open && series.hidden) { image.hidden = true; error.hidden = false; }});
  prev.addEventListener('click', () => { if (index > 0) display(index-1); });
  next.addEventListener('click', () => { if (index < items.length-1) display(index+1); });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => { if (e.target === viewer) {const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && index > 0) { e.preventDefault(); display(index-1); }
    if (e.key === 'ArrowRight' && index < items.length-1) { e.preventDefault(); display(index+1); }
  });
  viewer.addEventListener('close', () => {
    document.body.style.overflow = oldOverflow;
    window.fullpage_api?.setAllowScrolling(true);
    window.fullpage_api?.setKeyboardScrolling(true);
    image.removeAttribute('src'); series.replaceChildren(); series.hidden = true; opener?.focus(); opener = null;
  });
})();
