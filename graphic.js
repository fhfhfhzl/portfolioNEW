'use strict';

const gallery = document.querySelector('.graphic-gallery');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const viewer = document.querySelector('.project-viewer');
const viewerScroll = document.querySelector('.viewer-scroll');
const viewerImage = document.querySelector('#viewer-image');
const title = document.querySelector('#viewer-title');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let drag = null;
let suppressClick = false;
let opener = null;
let oldOverflow = '';
let viewStart = null;
let lastViewScroll = -Infinity;

document.querySelector('#count').textContent = '(' + gallery.children.length + ')';

function updateArrows() {
    prev.disabled = gallery.scrollLeft <= 2;
    next.disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
}
function slide(direction) {
    const card = gallery.querySelector('.graphic-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
    gallery.scrollBy({left: direction * (card.offsetWidth + gap), behavior: reduced.matches ? 'instant' : 'smooth'});
}
function snap() {
    const cards = Array.from(gallery.children);
    if (!cards.length) return;
    const first = cards[0].offsetLeft;
    const positions = cards.map(card => Math.min(gallery.scrollWidth-gallery.clientWidth, card.offsetLeft-first));
    const target = positions.reduce((best, p) => Math.abs(p-gallery.scrollLeft)<Math.abs(best-gallery.scrollLeft)?p:best, 0);
    gallery.scrollTo({left:target,behavior:reduced.matches?'instant':'smooth'});
}
prev.addEventListener('click',()=>slide(-1));
next.addEventListener('click',()=>slide(1));
gallery.addEventListener('scroll',updateArrows,{passive:true});
window.addEventListener('resize',updateArrows);
gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();slide(e.key==='ArrowLeft'?-1:1);}
});
gallery.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0)return;
    suppressClick=false;
    drag={id:e.pointerId,x:e.clientX,left:gallery.scrollLeft,moved:false};
});
window.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const delta=e.clientX-drag.x;
    if(!drag.moved&&Math.abs(delta)>6){
        drag.moved=true;
        suppressClick=true;
        gallery.classList.add('dragging');
        gallery.setPointerCapture(e.pointerId);
    }
    if(drag.moved){e.preventDefault();gallery.scrollLeft=drag.left-delta;}
});
function endDrag(e){
    if(!drag||e.pointerId!==drag.id)return;
    const moved=drag.moved;
    drag=null;
    gallery.classList.remove('dragging');
    if(gallery.hasPointerCapture(e.pointerId))gallery.releasePointerCapture(e.pointerId);
    if(moved){snap();setTimeout(()=>{suppressClick=false;},0);}
}
window.addEventListener('pointerup',endDrag);
window.addEventListener('pointercancel',endDrag);
gallery.addEventListener('dragstart',e=>e.preventDefault());

function openProject(button){
    opener=button;
    viewer.classList.toggle("plan-viewer",button.classList.contains("plan-button"));
    title.textContent=button.dataset.title;
    viewerImage.src=button.dataset.full;
    viewerImage.alt=button.dataset.title+' 전체 작업물';
    oldOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    viewer.showModal();
    viewerScroll.scrollTop=0;
    viewer.querySelector('.viewer-close').focus();
}
gallery.addEventListener('click',e=>{
    if(suppressClick){e.preventDefault();e.stopPropagation();return;}
    const button=e.target.closest('[data-full]');
    if(button)openProject(button);
});
viewer.addEventListener('pointerdown',e=>{
    viewStart={x:e.clientX,y:e.clientY,top:viewerScroll.scrollTop,scrollbar:e.target===viewerScroll && e.clientX>=viewerScroll.getBoundingClientRect().left+viewerScroll.clientWidth};
});
viewerScroll.addEventListener('scroll',()=>{lastViewScroll=performance.now();},{passive:true});
viewer.addEventListener('click',e=>{
    if(e.target===viewer || e.target.closest('.viewer-close')){viewer.close();return;}
    if(!viewStart){viewer.close();return;}
    const moved=Math.hypot(e.clientX-viewStart.x,e.clientY-viewStart.y)>8;
    const scrolled=Math.abs(viewerScroll.scrollTop-viewStart.top)>3||performance.now()-lastViewScroll<160;
    if(!moved&&!scrolled&&!viewStart.scrollbar)viewer.close();
    viewStart=null;
});
viewer.addEventListener('close',()=>{
    document.body.style.overflow=oldOverflow;
    viewerImage.removeAttribute('src');
    viewer.classList.remove('plan-viewer');
    opener?.focus();
    opener=null;
});
updateArrows();
