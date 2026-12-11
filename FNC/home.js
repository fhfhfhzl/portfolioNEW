'use strict';

document.querySelectorAll('.artist-track').forEach(track => {
    const cards = Array.from(track.children);

    cards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });
});


const hero = document.querySelector('.hero');
const sharedHeader = document.querySelector('.shared-header');
const heroMenu = document.querySelector('body > .navigation');
const heroHeader = document.querySelector('.hero-header');
function updateMenu() {
    if (!hero || !sharedHeader) return;
    const switched = hero.getBoundingClientRect().bottom <= window.innerHeight * 0.5;
    document.body.classList.toggle('past-hero', switched);
    sharedHeader.hidden = !switched;
    if (heroMenu) heroMenu.inert = switched;
    if (heroHeader) heroHeader.inert = switched;
}
window.addEventListener('scroll', updateMenu, { passive: true });
window.addEventListener('resize', updateMenu);
window.addEventListener('load', updateMenu);
updateMenu();

const explore = document.querySelector('.explore-grid');

if (explore) {

    const originalExplore = Array.from(explore.children);

    for (let i = 0; i < 3; i++) {

        originalExplore.forEach(card => {

            const copy = card.cloneNode(true);

            copy.removeAttribute('id');
            copy.setAttribute('aria-hidden', 'true');
            copy.tabIndex = -1;

            explore.append(copy);

        });

    }

}


document.querySelectorAll('img').forEach(img => {

    const loaded = () => {

        img.style.visibility = 'visible';

        img.closest('.explore-card')
            ?.classList.add('has-image');

    };

    const failed = () => {

        img.style.visibility = 'hidden';

    };

    img.addEventListener('load', loaded);
    img.addEventListener('error', failed);

    if (img.complete) {

        if (img.naturalWidth) {
            loaded();
        } else {
            failed();
        }

    }

});


document.querySelectorAll('a[href="#"]').forEach(a => {

    a.addEventListener('click', event => {
        event.preventDefault();
    });

});


const pages = Array.from(
    document.querySelectorAll('#fullpage > .section')
);

const desktopFullpage = matchMedia(
    '(min-width: 701px) and (min-height: 601px)'
);

let wheelLock = false;
let wheelTimer;


function activePage() {

    return pages.reduce((best, page, index) => {

        const currentTop = Math.abs(
            page.getBoundingClientRect().top
        );

        const bestTop = Math.abs(
            pages[best].getBoundingClientRect().top
        );

        return currentTop < bestTop ? index : best;

    }, 0);

}


function goPage(index) {

    const target = pages[
        Math.max(0, Math.min(pages.length - 1, index))
    ];

    if (!target) return;

    window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY,

        behavior: matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches ? 'instant' : 'smooth',


    });

}


function unlockAfterGesture() {

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {
        wheelLock = false;
    }, 700);

}


window.addEventListener('wheel', event => {

    if (!desktopFullpage.matches) return;

    if (event.ctrlKey) return;

    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
    }

    if (
        event.target instanceof Element &&
        event.target.closest('select, video[controls]')
    ) {
        return;
    }

    if (!event.deltaY) return;

    event.preventDefault();

    if (wheelLock) {

        return;

    }

    if (Math.abs(event.deltaY) < 4) return;

    wheelLock = true;

    const direction = event.deltaY > 0 ? 1 : -1;

    goPage(activePage() + direction);

    unlockAfterGesture();

}, { passive: false });


window.addEventListener('keydown', event => {

    if (!desktopFullpage.matches) return;

    if (event.altKey || event.ctrlKey || event.metaKey) {
        return;
    }

    if (
        event.target instanceof Element &&
        event.target.closest(
            'input, textarea, select, button, a, video, [contenteditable]'
        )
    ) {
        return;
    }

    const direction = {

        ArrowDown: 1,
        PageDown: 1,
        ArrowUp: -1,
        PageUp: -1

    }[event.key];

    if (!direction || event.repeat) return;

    event.preventDefault();

    if (wheelLock) return;
    wheelLock = true;
    goPage(activePage() + direction);
    unlockAfterGesture();

});