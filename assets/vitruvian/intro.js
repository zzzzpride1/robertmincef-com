(() => {
const root = document.documentElement;
if (!root.hasAttribute('data-vitruvian')) return;
const app = document.querySelector('#portfolio');
const template = document.querySelector('#vitruvian-template');
const enterURL = new URL('?view=projects', location.href);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const isIntro = () => { const url=new URL(location.href);return !url.searchParams.has('project')&&!url.searchParams.has('view')&&!url.hash; };
const readyImages = new WeakMap();
let overlay, ring, cta, selected='', opening=false, generation=0, animations=[];
let departing = false, departureMotion = [], lastDiscipline = null;
function focusMain(){document.querySelector('#portfolio main')?.focus({preventScroll:true});}
function syncNotes(id){
 if(!overlay)return;
 overlay.dataset.active=id;
 overlay.querySelectorAll('[data-ink-region]').forEach(x=>x.classList.toggle('is-lit',x.dataset.inkRegion===id));
}
function mount(){
 if(overlay){overlay.hidden=false;ring.hidden=false;root.dataset.vitruvian='visible';app.inert=true;syncNotes(selected);return;}
 const fragment=template.content.cloneNode(true);
 overlay=fragment.querySelector('#vitruvian-intro');ring=fragment.querySelector('.vit-portal-ring');
 if(!reduced.matches)overlay.classList.add('vit-run');
 cta=overlay.querySelector('#vitruvian-cta');
 const notes=[...overlay.querySelectorAll('.vit-note')];
 for(const button of notes){
  const id=button.dataset.id;
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')syncNotes(id)});
  button.addEventListener('pointerleave',()=>syncNotes(button.matches(':focus-visible')?id:selected));
  button.addEventListener('focus',()=>syncNotes(id));
  button.addEventListener('blur',()=>syncNotes(selected));
  button.addEventListener('pointerdown',()=>syncNotes(id));
  button.addEventListener('click',openDiscipline);
 }
 app.inert=true; root.dataset.vitruvian='visible';document.body.append(fragment);
 cta.addEventListener('click',begin);
}
async function openDiscipline(event){
 const link=event.currentTarget;
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
 if(departing||opening){event.preventDefault();return;}
 lastDiscipline=link;
 selected=link.dataset.id;
 syncNotes(selected);
 if(reduced.matches||!overlay.animate)return;
 event.preventDefault();
 departing=true;
 const tempo={duration:230,easing:'cubic-bezier(.28,.65,.38,1)',fill:'forwards'};
 const drawing=overlay.querySelector('.vit-figure').animate([{transform:'scale(1)'},{transform:'scale(1.015)'}],tempo);
 const fade=overlay.animate([{opacity:1},{opacity:.12}],tempo);
 departureMotion=[drawing,fade];
 try{await fade.finished;}catch{return;}
 location.assign(link.href);
}
addEventListener('pageshow',event=>{
 if(!event.persisted||!isIntro())return;
 departing=false;departureMotion.forEach(a=>a.cancel());departureMotion=[];
 if(lastDiscipline){mount();lastDiscipline.focus({preventScroll:true});}
});
function decode(img){
 if(!readyImages.has(img)){
  img.loading='eager';
  readyImages.set(img,img.decode().then(()=>img.naturalWidth>0,()=>false));
 }
 return readyImages.get(img);
}
const covers=()=>[...app.querySelectorAll('[data-flow-card] img')];
function complete(ticket, changed=true){
 if(ticket!==generation)return;
 opening=false;animations.forEach(a=>a.cancel());animations=[];
 cta?.removeAttribute('aria-busy');
 if(changed)history.pushState(null,'',enterURL);
 if(overlay)overlay.hidden=true;
 if(ring)ring.hidden=true;
 delete root.dataset.vitruvian;app.inert=false;
 if(changed){window.scrollTo(0,0);focusMain();}
}
function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
async function begin(event){
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
 event.preventDefault();if(opening||departing)return;
 opening=true;const ticket=++generation;
 cta.setAttribute('aria-busy','true');
 const imgs=covers();
 // The underlying Cover Flow is the real destination, not a second document or screenshot.
 let ready=await Promise.race([Promise.all(imgs.map(decode)),wait(3850).then(()=>null)]);
 if(ticket!==generation)return;
 const missing=imgs.filter((img,i)=>!img.complete||!img.naturalWidth||ready?.[i]!==true).length;
 const fallback=missing>0;
 // Embedded artwork remains visible behind slow or failed full-size covers.
 // When the real images are not fully decoded, leave the aperture out entirely.
 window.__vitruvianLastReveal={missingImages:0,fallback,decoded:imgs.length-missing};
 if(reduced.matches||fallback||imgs.length===0||!window.CSS?.registerProperty||!overlay.animate){complete(ticket);return;}
 const c=overlay.querySelector('.vit-circle').getBoundingClientRect();
 const x=c.x+c.width/2,y=c.y+c.height/2,r=c.width/2;
 const end=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+12;
 root.dataset.vitruvian='opening';
 overlay.style.setProperty('--vit-x',x+'px');overlay.style.setProperty('--vit-y',y+'px');
 Object.assign(ring.style,{width:r*2+'px',height:r*2+'px',left:x-r+'px',top:y-r+'px'});
 const timing={duration:780,easing:'cubic-bezier(.58,.04,.32,1)',fill:'forwards'};
 const a=overlay.animate([{'--vit-aperture':'-4px'},{'--vit-aperture':r+'px',offset:.27},{'--vit-aperture':end+'px'}],timing);
 const rim=ring.animate([{transform:'scale(.01)',opacity:0},{transform:'scale(1)',opacity:.78,offset:.27},{opacity:.20,offset:.73},{transform:'scale('+end/r+')',opacity:0}],timing);
 const name=overlay.querySelector('.vit-copy');
 const type=name.animate([{opacity:1,transform:'translateY(0)'},{opacity:.36,transform:'translateY(-5px)',offset:.52},{opacity:0,transform:'translateY(-9px)'}],timing);
 animations=[a,rim,type];
 try{await a.finished;}catch{return;}
 complete(ticket);
}
addEventListener('popstate',()=>{
 if(isIntro()){
  ++generation;opening=false;animations.forEach(a=>a.cancel());animations=[];
  mount();cta.removeAttribute('aria-busy');cta.focus({preventScroll:true});
 }else if(overlay&&!overlay.hidden){
  complete(++generation,false);
 }
});
mount();
covers().forEach(decode);
})();
