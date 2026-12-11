'use strict';

document.querySelectorAll(
    '.history-old, .history-recent'
).forEach(group => {
    group.querySelectorAll('.history-item').forEach((item, index) => {
        item.setAttribute('data-aos', 'fade-up');
        item.setAttribute('data-aos-duration', '700');
        item.setAttribute('data-aos-delay', index * 150);
    });
});

if (typeof AOS !== 'undefined') {
    AOS.init({
        once: true,
        offset: 80,
        easing: 'ease-out-cubic'
    });
} else {
    document.querySelectorAll('[data-aos]').forEach(item => {
        item.removeAttribute('data-aos');
    });
}