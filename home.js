'use strict';

const fullpageRoot = document.querySelector('#fullpage');
let api = null;

if (fullpageRoot && typeof fullpage === 'function') {
    new fullpage('#fullpage', {
        scrollOverflow: false,
        navigation: true,
        navigationPosition: 'left',
        scrollingSpeed: 1000,
        responsiveWidth: 1001,
        responsiveHeight: 801,
        normalScrollElements: '.popup-content',
        anchors: ['s1', 's2', 's3', 's4', 's5', 's6', 's7']
    });
    api = window.fullpage_api;
} else {
    document.querySelectorAll('[data-anchor]').forEach(section => {
        section.id = section.dataset.anchor;
    });
}

let activePopup = null;
let opener = null;
let previousOverflow = '';

function closePopup() {
    if (!activePopup) return;
    activePopup.hidden = true;
    activePopup = null;
    document.body.classList.remove('popup-active');
    document.body.style.overflow = previousOverflow;
    api?.setAllowScrolling(true);
    api?.setKeyboardScrolling(true);
    opener?.focus();
    opener = null;
}

document.querySelectorAll('.proposal-open').forEach(button => {
    button.addEventListener('click', () => {
        const popup = document.getElementById(button.dataset.popup);
        if (!popup) return;
        opener = button;
        activePopup = popup;
        previousOverflow = document.body.style.overflow;
        popup.hidden = false;
        document.body.classList.add('popup-active');
        document.body.style.overflow = 'hidden';
        api?.setAllowScrolling(false);
        api?.setKeyboardScrolling(false);
        popup.querySelector('.popup-content').scrollTop = 0;
        popup.querySelector('.popup-close').focus();
    });
});

document.querySelectorAll('.popup-bg, .popup-close').forEach(element => {
    element.addEventListener('click', closePopup);
});

document.addEventListener('keydown', event => {
    if (!activePopup) return;
    if (event.key === 'Escape') {
        event.preventDefault();
        closePopup();
    } else if (event.key === 'Tab') {
        const elements = Array.from(activePopup.querySelectorAll('button, [tabindex="0"]'));
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});
