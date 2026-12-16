'use strict';
(() => {
    const root = document.querySelector('#fullpage');
    const sections = root ? Array.from(root.children).filter(el => el.classList.contains('section')) : [];
    const nav = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
    function mark(anchor) {
        const web = ['s3', 's4', 's5', 's6', 's7', 's8'].includes(anchor);
        const current = web ? 's3' : anchor;
        nav.forEach(a => {
            if (a.hash === '#' + current) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
        });
        document.querySelectorAll('.project-jump').forEach(a => {
            if (a.hash === '#' + anchor) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
        });
    }
    if (!root) { mark('s9'); return; }
    if (typeof fullpage === 'function') {
        try {
            // Avoid duplicate HTML IDs and fullPage anchor names.
            sections.forEach((section, index) => {
                section.removeAttribute('id');
                if (index > 0) section.classList.add('fp-auto-height-responsive');
            });
            new fullpage('#fullpage', {
                scrollOverflow: true,
                css3: false,
                navigation: true,
                navigationPosition: 'left',
                scrollingSpeed: 1000,
                responsiveWidth: 1001,
                responsiveHeight: 801,
                normalScrollElements: '.viewer-scroll, .project-viewer',
                anchors: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'],
                afterLoad: (origin, destination) => mark(destination.anchor),
                afterRender: () => mark(location.hash.slice(1) || 's1')
            });
            return;
        } catch (error) {
            console.warn('fullPage 초기화 실패:', error);
            window.fullpage_api?.destroy?.('all');
        }
    }
    // If CDN is unavailable, regular anchor navigation still works.
    sections.forEach(section => { section.id = section.dataset.anchor; });
    document.documentElement.classList.add('fullpage-fallback');
    let pending = false;
    function onScroll() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            let current = sections[0];
            const edge = (document.querySelector('header')?.offsetHeight || 0) + 40;
            for (const section of sections) if (section.getBoundingClientRect().top <= edge) current = section;
            mark(current.dataset.anchor);
            pending = false;
        });
    }
    addEventListener('scroll', onScroll, {passive:true});
    addEventListener('resize', onScroll);
    onScroll();
})();
