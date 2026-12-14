'use strict';
(() => {
    const groups = [...document.querySelectorAll('.gallery-group[data-group]')];
    const filters = [...document.querySelectorAll('[data-filter]')];
    const count = document.querySelector('.gallery-count');
    let activeFilter = 'all';
    function filter(category) {
        activeFilter = category;
        filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
        groups.forEach(g => { g.hidden = category !== 'all' && g.dataset.group !== category; });
        if (count) count.textContent = '총 ' + groups.filter(g => !g.hidden).reduce((n,g) => n + g.querySelectorAll('.graphic-card').length, 0) + '개 작업물';
    }
    filters.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter)));
    filter('all');

    const viewer = document.querySelector('.project-viewer');
    if (!viewer) return;
    const image = viewer.querySelector('#viewer-image');
    const title = viewer.querySelector('#viewer-title');
    const scroll = viewer.querySelector('.viewer-scroll');
    const prev = viewer.querySelector('.viewer-prev');
    const next = viewer.querySelector('.viewer-next');
    const close = viewer.querySelector('.viewer-close');
    const error = document.createElement('p');
    error.className = 'viewer-error'; error.hidden = true;
    error.textContent = '이미지를 불러올 수 없습니다.';
    scroll.append(error);
    let items = [], index = 0, opener = null, oldOverflow = '';
    function show(i) {
        index = i;
        const button = items[index];
        if (!button) return;
        const long = button.closest('[data-group="detail"]') && !button.classList.contains('plan-button');
        image.classList.toggle('viewer-long', Boolean(long));
        image.classList.toggle('viewer-fit', !long);
        title.textContent = button.dataset.title || '작업물';
        image.alt = title.textContent + ' 원본';
        image.hidden = false; error.hidden = true;
        image.src = button.dataset.full;
        scroll.scrollTop = 0;
        if (prev) prev.disabled = index === 0;
        if (next) next.disabled = index === items.length - 1;
    }
    image.addEventListener('error', () => { image.hidden = true; error.hidden = false; });
    image.addEventListener('load', () => { image.hidden = false; error.hidden = true; });
    document.addEventListener('click', e => {
        const button = e.target.closest('button[data-full]');
        if (!button) return;
        opener = button;
        items = button.closest('.gallery-group') && !button.classList.contains('plan-button')
            ? groups.filter(g => !g.hidden).flatMap(g => [...g.querySelectorAll('.project-thumbnail[data-full]')])
            : [button];
        if (!items.includes(button)) items = [button];
        oldOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        if (typeof viewer.showModal === 'function') viewer.showModal();
        else viewer.setAttribute('open','');
        show(items.indexOf(button));
        close?.focus();
    });
    function dismiss() {
        if (typeof viewer.close === 'function') viewer.close();
        else { viewer.removeAttribute('open'); restore(); }
    }
    function restore() {
        document.body.style.overflow = oldOverflow;
        image.removeAttribute('src');
        opener?.focus({preventScroll:true});
        opener = null;
    }
    close?.addEventListener('click', dismiss);
    prev?.addEventListener('click', () => { if(index > 0) show(index-1); });
    next?.addEventListener('click', () => { if(index < items.length-1) show(index+1); });
    viewer.addEventListener('click', e => { if (e.target === viewer) dismiss(); });
    viewer.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' && index > 0) { e.preventDefault(); show(index-1); }
        if (e.key === 'ArrowRight' && index < items.length-1) { e.preventDefault(); show(index+1); }
    });
    viewer.addEventListener('close', restore);
})();
