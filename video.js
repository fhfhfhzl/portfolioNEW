const categories = document.querySelectorAll('[data-video-category]');
const videoPanels = document.querySelectorAll('[data-video-panel]');
const episodeButtons = document.querySelectorAll('[data-episode-button]');
const episodePanels = document.querySelectorAll('[data-episode-panel]');

categories.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.dataset.videoCategory;

        categories.forEach(item => {
            item.setAttribute('aria-pressed', String(item === button));
        });

        videoPanels.forEach(panel => {
            panel.hidden = panel.dataset.videoPanel !== category;
            if (panel.hidden) {
                panel.querySelectorAll('video').forEach(video => video.pause());
            }
        });
    });
});

episodeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const episode = button.dataset.episodeButton;

        episodeButtons.forEach(item => {
            item.classList.toggle('active', item === button);
            item.setAttribute('aria-pressed', String(item === button));
        });

        episodePanels.forEach(panel => {
            panel.hidden = panel.dataset.episodePanel !== episode;
        });
    });
});

// Missing external thumbnails must never hide the video link.
document.querySelectorAll('.episode-thumbnail img').forEach(img => {
    const fallback = () => { img.hidden = true; img.nextElementSibling.hidden = false; };
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
});
