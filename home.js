'use strict';
(() => {
    const sections = [...document.querySelectorAll('#fullpage > .section[id]')];
    const nav = [...document.querySelectorAll('header nav a[href^="#"]')];
    if (!sections.length) return;
    function mark(anchor) {
        const current = ['s3','s4','s5','s6'].includes(anchor) ? 's3' : anchor;
        nav.forEach(a => {
            if (a.hash === '#' + current) a.setAttribute('aria-current','location');
            else a.removeAttribute('aria-current');
        });
        document.querySelectorAll('.project-jump').forEach(a => {
            if (a.hash === '#' + anchor) a.setAttribute('aria-current','location');
            else a.removeAttribute('aria-current');
        });
    }
    let pending = false;
    function update() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            const header = document.querySelector('header');
            const edge = (header?.offsetHeight || 0) + 60;
            let current = sections[0];
            sections.forEach(s => { if (s.getBoundingClientRect().top <= edge) current = s; });
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
            mark(current.id);
            pending = false;
        });
    }
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    window.addEventListener('load', update);
    update();
})();
