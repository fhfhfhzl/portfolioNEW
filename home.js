'use strict';
(() => {
    const root = document.querySelector('#fullpage');
    if (!root) return;
    const sections = [...root.querySelectorAll(':scope > .section[id]')];
    if (!sections.length) return;
    const desktop = matchMedia('(min-width: 1001px) and (min-height: 600px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const nav = [...document.querySelectorAll('header nav a[href^="#"]')];
    const names = ['HOME','ABOUT','PLAYBACK 2000','2000-archives','FNC entertainment','HYEIN SEO','GRAPHIC'];
    const dots = document.createElement('nav');
    dots.className = 'fullpage-dots';
    dots.setAttribute('aria-label','섹션 이동');
    sections.forEach((section, i) => {
        const a = document.createElement('a');
        a.href = '#' + section.id;
        a.setAttribute('aria-label', names[i] || section.id);
        a.title = names[i] || section.id;
        dots.append(a);
    });
    document.body.append(dots);
    let current = 0, locked = false, lockTimer, pending = false, scrollTimer;
    const clamp = n => Math.max(0, Math.min(sections.length - 1,n));
    const indexFromHash = () => sections.findIndex(s => '#' + s.id === location.hash);
    const offset = s => s.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    const lockedByDialog = () => !!document.querySelector('dialog[open]');
    function mark(i) {
        current = clamp(i);
        const anchor = sections[current].id;
        const main = ['s3','s4','s5','s6'].includes(anchor) ? 's3' : anchor;
        nav.forEach(a => a.hash === '#' + main ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
        document.querySelectorAll('.project-jump, .fullpage-dots a').forEach(a => {
            if (a.hash === '#' + anchor) a.setAttribute('aria-current','location');
            else a.removeAttribute('aria-current');
        });
    }
    function syncHash() {
        if (desktop.matches && !locked && location.hash !== '#' + sections[current].id) {
            history.replaceState(null, '', '#' + sections[current].id);
        }
    }
    function measure() {
        if (desktop.matches) {
            let best = 0;
            sections.forEach((s,i) => {
                if (Math.abs(offset(s)-root.scrollTop) < Math.abs(offset(sections[best])-root.scrollTop)) best=i;
            });
            mark(best);
        } else {
            const edge = (document.querySelector('header')?.offsetHeight || 0) + 60;
            let best=0;
            sections.forEach((s,i) => { if(s.getBoundingClientRect().top<=edge) best=i; });
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-4) best=sections.length-1;
            mark(best);
        }
    }
    function update() {
        if (!pending) {
            pending = true;
            requestAnimationFrame(() => { measure(); pending=false; });
        }
        clearTimeout(scrollTimer);
        scrollTimer=setTimeout(() => { measure(); syncHash(); }, 150);
    }
    function go(i, mode='replace', instant=false) {
        i=clamp(i);
        const section=sections[i];
        if (mode==='push' && location.hash !== '#' + section.id) history.pushState(null,'','#'+section.id);
        else if (mode==='replace' && location.hash !== '#' + section.id) history.replaceState(null,'','#'+section.id);
        if (desktop.matches) {
            clearTimeout(lockTimer);
            locked=true;
            root.scrollTo({top:offset(section),behavior:instant || reduced.matches ? 'instant' : 'smooth'});
            lockTimer=setTimeout(() => { locked=false; measure(); syncHash(); }, instant || reduced.matches ? 100 : 650);
        } else section.scrollIntoView({behavior:instant || reduced.matches ? 'instant' : 'smooth',block:'start'});
        mark(i);
    }
    function setMode() {
        const target=indexFromHash() >= 0 ? indexFromHash() : current;
        document.body.classList.toggle('fullpage-active',desktop.matches);
        dots.hidden=!desktop.matches;
        if (desktop.matches) {
            go(target,'none',true);
        } else {
            locked=false;
            if (target>0) go(target,'none',true);
            update();
        }
    }
    document.addEventListener('click', e => {
        if (e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const a=e.target.closest('a[href^="#"]');
        if(!a) return;
        const i=sections.findIndex(s => '#' + s.id===a.hash);
        if(i<0) return;
        e.preventDefault();
        go(i,'push');
    });
    function canScroll(section, direction) {
        return direction>0 ? section.scrollTop+section.clientHeight < section.scrollHeight-3 : section.scrollTop>3;
    }
    root.addEventListener('wheel', e => {
        if(!desktop.matches || e.ctrlKey || lockedByDialog() || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
        if(locked) { e.preventDefault(); return; }
        const section=sections[current];
        const direction=e.deltaY>0 ? 1 : -1;
        if(canScroll(section,direction)) return;
        e.preventDefault();
        if(Math.abs(e.deltaY)<2 || current+direction<0 || current+direction>=sections.length) return;
        go(current+direction);
    },{passive:false});
    window.addEventListener('keydown', e => {
        if(!desktop.matches || lockedByDialog() || e.altKey || e.ctrlKey || e.metaKey ||
           e.target.closest?.('input, textarea, select, button, a, [contenteditable], video')) return;
        const direction=({ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1})[e.key];
        if(!direction) return;
        e.preventDefault();
        if(locked || e.repeat) return;
        const section=sections[current];
        if(canScroll(section,direction)) {
            section.scrollBy({top:direction*(e.key.startsWith('Page') ? section.clientHeight*.85 : 60),behavior:reduced.matches?'instant':'smooth'});
        } else go(current+direction);
    });
    root.addEventListener('scroll',update,{passive:true});
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    window.addEventListener('hashchange',() => {const i=indexFromHash();if(i>=0)go(i,'none',true);});
    desktop.addEventListener('change',setMode);
    setMode();
})();
