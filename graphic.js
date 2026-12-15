'use strict';
(() => {
  const gallery = document.querySelector('.graphic-gallery');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('.gallery-count');
  const groups = [...document.querySelectorAll('.gallery-group')];
  const previousPage = document.querySelector('.gallery-prev');
  const nextPage = document.querySelector('.gallery-next');
  const pageLabel = document.querySelector('.gallery-page');
  let selected = 'detail', pages = [], page = 0;
  const pageSize = () => innerWidth <= 620 ? 1 : innerWidth <= 1000 ? 2 : 3;
  let size = pageSize();

  function matchingGroups() {
    return groups.filter(group => selected === 'all' || group.dataset.group === selected);
  }
  function render(direction = 0) {
    if (!previousPage || !nextPage) {
      groups.forEach(group => {
        group.hidden = !matchingGroups().includes(group);
        group.querySelectorAll('.graphic-card').forEach(card => card.hidden = false);
      });
      if (count) count.textContent = '총 ' + matchingGroups().reduce((n, group) => n + group.querySelectorAll('.graphic-card').length, 0) + '개 작업물';
      return;
    }
    const current = pages[page];
    if (!current) return;
    groups.forEach(group => {
      group.hidden = group !== current.group;
      group.querySelectorAll('.graphic-card').forEach(card => {
        card.hidden = !current.cards.includes(card);
      });
    });
    current.group.style.setProperty('--page-columns', current.cards.length);
    const total = matchingGroups().reduce((n, group) => n + group.querySelectorAll('.graphic-card').length, 0);
    if (count) count.textContent = '총 ' + total + '개 작업물' + (selected === 'all' ? ' · ' + current.group.getAttribute('aria-label') : '');
    if (pageLabel) pageLabel.textContent = (page + 1) + ' / ' + pages.length;
    if (previousPage) previousPage.disabled = page === 0;
    if (nextPage) nextPage.disabled = page === pages.length - 1;
    if (direction && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.group.querySelector('.gallery-grid').animate(
        [{ transform: 'translateX(' + (direction * 45) + 'px)', opacity: 0.45 },
         { transform: 'translateX(0)', opacity: 1 }],
        { duration: 220, easing: 'ease-out' });
    }
  }
  function paginate(focusCard) {
    pages = matchingGroups().flatMap(group => {
      const cards = [...group.querySelectorAll('.graphic-card')];
      const result = [];
      for (let i = 0; i < cards.length; i += size) {
        result.push({ group, cards: cards.slice(i, i + size) });
      }
      return result;
    });
    page = focusCard ? Math.max(0, pages.findIndex(item => item.cards.includes(focusCard))) : 0;
    render();
  }
  function filter(key) {
    selected = key;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === key)));
    paginate();
  }
  function movePage(direction) {
    const target = page + direction;
    if (target < 0 || target >= pages.length) return;
    page = target;
    render(direction);
  }
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
  previousPage?.addEventListener('click', () => movePage(-1));
  nextPage?.addEventListener('click', () => movePage(1));
  gallery?.closest('.graphic-section')?.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    movePage(e.key === 'ArrowLeft' ? -1 : 1);
  });
  addEventListener('resize', () => {
    const newSize = pageSize();
    if (newSize !== size) {
      const first = pages[page]?.cards[0];
      size = newSize;
      paginate(first);
    }
  });
  filter('detail');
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
  let opener = null, items = [], index = 0, oldOverflow = '';
  function display(i) {
    index = i;
    const item = items[i];
    if (!item) return;
    title.textContent = item.dataset.title;
    image.alt = item.dataset.title + ' 원본 작업물';
    image.hidden = false; error.hidden = true;
    image.className = 'viewer-fit';
    image.src = item.dataset.full;
    scroll.scrollTop = 0;
    prev.disabled = i === 0; next.disabled = i === items.length-1;
  }
  function open(button) {
    opener = button;
    if (button.classList.contains('project-thumbnail')) {
      items = matchingGroups().flatMap(group => [...group.querySelectorAll('.project-thumbnail[data-full]')]);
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
  image.addEventListener('error', () => { if (viewer.open) { image.hidden = true; error.hidden = false; }});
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
    image.removeAttribute('src'); opener?.focus(); opener = null;
  });
})();
