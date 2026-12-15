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

const modal=document.querySelector('#video-modal');
const player=document.querySelector('#modal-player');
function openVideo(title,src,youtube=false){
 document.querySelector('#modal-title').textContent=title;
 const media=document.createElement(youtube?'iframe':'video');
 if(youtube){media.src='https://www.youtube.com/embed/'+encodeURIComponent(new URL(src).searchParams.get('v'))+'?autoplay=1';media.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';media.allowFullscreen=true;media.title=title;}else{media.src=src;media.controls=true;media.autoplay=true;media.playsInline=true;}
 player.replaceChildren(media);
 if(!youtube) media.addEventListener("error",()=>{const msg=document.createElement("p");msg.className="media-error";msg.textContent="영상 재생 실패: "+src+" (파일명, 경로 또는 코덱을 확인하세요.)";player.append(msg);});
 if(youtube){const link=document.createElement('a');link.href=src;link.target='_blank';link.rel='noopener noreferrer';link.textContent='YouTube에서 직접 보기';player.append(link);}
 modal.showModal();
 if(!youtube)media.play().catch(()=>{});
}
document.querySelectorAll('.clip-thumb').forEach(b=>b.addEventListener('click',()=>openVideo(b.dataset.title,b.dataset.src)));
document.querySelectorAll('.episode-thumbnail').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openVideo(a.closest('article').querySelector('h2').textContent,a.href,true);}));
document.querySelector('#modal-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
modal.addEventListener('close',()=>{player.querySelector('video')?.pause();player.replaceChildren();});

// Load a decoded frame rather than metadata alone. Retry the original filename for clip 06.
document.querySelectorAll('.clip-thumb').forEach(button => {
    const video = button.querySelector('video');
    const status = button.querySelector('.clip-status');
    function frameReady() {
        status.hidden = true;
        if (video.currentTime === 0 && video.duration > 0.2) video.currentTime = Math.min(0.5, video.duration / 2);
    }
    video.addEventListener('loadeddata', frameReady);
    video.addEventListener('error', () => {
        if (button.dataset.fallback) {
            button.dataset.src = button.dataset.fallback;
            delete button.dataset.fallback;
            video.src = button.dataset.src;
            video.load();
        } else {
            status.hidden = false;
            status.textContent = '영상 파일 또는 경로 확인 필요';
        }
    });
    if (video.readyState >= 2) frameReady();
    else video.load();
});
