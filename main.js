'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const works=[
 ['世界杯周边',15,41],['浴室转角架',15,41],['饰品',9,58],['地板清洁实测',15,34],['透明挂钩',15,44],['床铺除尘',15,46],['玄关收纳',15,52],
 ['雨天公交站',12,39],['印花卡点',15,36],['猫眼换装',15,33],['门前变奏',15,33]
];
// Portfolio sections follow the owner's editorial grouping. Keep source labels in the footage.
const collections=[
 {key:'live',label:'实拍',theme:'家居与饰品',ids:[1,2,6,4,3,5],covers:[2,1,6],
  description:'家居收纳、清洁演示和饰品开箱特写。'},
 {key:'ai',label:'AI',theme:'时装与世界杯周边',ids:[7,0,9,8,10],covers:[7,0,8],
  description:'雨伞转场、猫眼换装和球迷的棒球帽穿搭。'}
];
const byFilm=new Map(collections.flatMap(set=>set.ids.map(id=>[id,set])));
const pad=v=>String(v).padStart(2,'0');
const still=(id,kind='lite')=>'<img loading="lazy" decoding="async" draggable="false" alt="" data-src="'+kind+'/'+id+'.webp?v=1229w" style="--y:'+works[id][2]+'%">';
const iconPlay='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M6 3.7v12.6L16.5 10z" fill="currentColor"/></svg>';
const iconGo='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 6h13v13M18 6 5 19"/></svg>';
function gateway(set){
 return `<a class="gateway gateway-${set.key}" href="#${set.key}" aria-label="查看${set.label}作品，共${set.ids.length}条">
   <div class="gatewayArt">
    <div class="gatewayTitle"><h3>${set.label}</h3><span>${set.theme}</span></div>
    <div class="contactPrints" aria-hidden="true">${set.covers.map(id=>still(id)).join('')}</div>
    <div class="gatewayAction"><i>${iconGo}</i>查看 ${set.ids.length} 条作品</div>
   </div>
   <p>${set.description}</p>
 </a>`
}
function film(id){
 const [title,duration]=works[id];
 return `<button class="film" data-film="${id}" aria-label="播放${byFilm.get(id).label}作品：${title}，${duration}秒">
   <span class="poster">${still(id)}<i>${iconPlay}</i><time datetime="PT${duration}S">00:${pad(duration)}</time></span>
   <strong>${title}</strong>
 </button>`
}
$('.gateways').innerHTML=collections.map(gateway).join('');
const choices=[{key:'projects',label:'全部',ids:works},...collections];
$('.workTabs').innerHTML=choices.map(set=>`<a href="#${set.key}" aria-controls="collectionGrid" data-key="${set.key}">${set.label}<small>${pad(set.ids.length)}</small></a>`).join('');
$('.stack').innerHTML=collections.map(set=>`<article class="project" data-kind="${set.key}" aria-labelledby="title-${set.key}">
   <div class="head"><h3 id="title-${set.key}">${set.label}<span>${set.theme}</span></h3>
     <button data-film="${set.ids[0]}" aria-label="连续播放${set.label}作品">${iconPlay} 连续播放</button>
   </div>
   <div class="films" style="--count:${set.ids.length}">${set.ids.map(film).join('')}</div>
 </article>`).join('');
const tabs=$$('.workTabs a'),panels=$$('.project');
function syncGallery(){
 const anchor=location.hash.slice(1);
 const key=({p1:'ai',p2:'live',p3:'projects'})[anchor]||anchor;
 if(!choices.some(item=>item.key===key))return;
 for(const a of tabs){
  if(a.dataset.key===key)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current')
 }
 for(const panel of panels)panel.hidden=key!=='projects'&&panel.dataset.kind!==key;
}
tabs[0].setAttribute('aria-current','location');
syncGallery();
addEventListener('hashchange',syncGallery);
$$('.track').forEach((el,i)=>{
 const set=collections[1-i],ids=set.ids;
 el.setAttribute('aria-label',set.label+'作品预览');
 el.innerHTML=ids.concat(ids).map((id,j)=>'<button data-film="'+id+'" '+(j>=ids.length?'aria-hidden="true" tabindex="-1"':'')+'>'+still(id)+'<span><small>'+set.label+'</small>'+works[id][0]+'</span></button>').join('');
});
// One row per source panel, in the same order as the original chart traces.
// Values and changes are transcribed from the dashboard, never inferred from the curves.
const reports = [
 {month:9,period:'9月1日–30日',previous:'8月2日–31日',unit:'新加坡元',
  gmv:'S$50,003.32',items:'1,533',sku:'1,461',orders:'1,381',changes:[12.94,22.64,22.67,19.98]},
 {month:9,period:'9月1日–30日',previous:'8月2日–31日',unit:'马来西亚林吉特',
  gmv:'RM94,140.20',items:'1,229',sku:'1,189',orders:'1,080',changes:[12.68,10.22,10.19,18.55]},
 {month:10,period:'10月1日–31日',previous:'8月31日–9月30日',unit:'新加坡元',
  gmv:'S$43,469.71',items:'1,390',sku:'1,325',orders:'1,293',changes:[-15.1,-11.18,-11.25,-8.43]},
 {month:11,period:'11月1日–30日',previous:'10月2日–31日',unit:'新加坡元',
  gmv:'S$57,936.19',items:'1,767',sku:'1,739',orders:'1,666',changes:[35.92,30.21,34.49,32.12]}
];
function variation(num){
 const up=num>=0;
 return '<span class="change '+(up?'up':'down')+'"><span aria-hidden="true">'+(up?'↑':'↓')+'</span><span class="srOnly">'+(up?'上升':'下降')+'</span>'+Math.abs(num)+'%</span>'
}
function chartPath(series){
 return series.map((y,i)=>(i?'L':'M')+(i*564/(series.length-1)).toFixed(1)+' '+y).join(' ')
}
$('#charts').innerHTML=reports.map((r,k)=>{
 const [itemLine,gmvLine]=curves[k].map(chartPath);
 const title='2026 年 '+r.month+' 月';
 const labels=['成交件数','SKU 订单数','订单数'];
 return `<article class="graph">
   <div class="reportBar">
    <h3><time datetime="2026-${pad(r.month)}">${title}</time><small>${r.unit==='新加坡元'?'SGD':'MYR'}</small></h3>
    <button type="button" class="openProof" data-report="${k}" aria-haspopup="dialog" aria-controls="proofbox" aria-label="查看${title}${r.unit}报表">查看报表 <span aria-hidden="true">↗</span></button>
   </div>
   <div class="amount">
    <header><span class="axis sales">成交额（GMV）</span><small class="dataStamp">© 仅限用以陈彦恩作品集</small></header>
    <div><strong>${r.gmv}</strong>${variation(r.changes[0])}</div>
   </div>
   <svg class="trend" viewBox="0 0 564 114" preserveAspectRatio="none" role="img" aria-label="${r.period}每日趋势，青色为成交额，紫色为成交件数">
    <path class="rules" d="M0 4H564M0 40H564M0 76H564M0 112H564"/>
    <path d="${itemLine}" stroke="var(--pieces)"/>
    <path d="${gmvLine}" stroke="var(--sales)"/>
   </svg>
   <dl class="numbers">${[r.items,r.sku,r.orders].map((value,i)=>`<div><dt${i===0?' class="axis pieces"':''}>${labels[i]}</dt><dd>${value}${variation(r.changes[i+1])}</dd></div>`).join('')}</dl>
 </article>`
}).join('');
const modal=$('dialog'),stage=$('#screen');
let group=collections[0].ids,index=0,playingSeries=false;
const proofBox=$('#proofbox'),proofStage=$('#proofStage'),proofImg=$('#proofImg'),proofView=$('#proofView');
let report=0,zoom=false,origin=null,triggerProof;
function setZoom(on){
 zoom=on;
 proofStage.classList.toggle('zoomed',on);
 proofView.setAttribute('aria-label',on?'缩小截图':'放大截图');
 $('#proofZoom').textContent=on?'显示全图':'放大查看';
 proofStage.scrollTo(0,0)
}
function viewReport(k){
 report=(k+reports.length)%reports.length;
 const r=reports[report];
 $('#proofTitle').textContent='2026 年 '+r.month+' 月 · '+r.unit;
 $('#proofNum').textContent=pad(report+1)+' / '+pad(reports.length)+'　对比 '+r.previous;
 const labels=['成交额','成交件数','SKU 订单数','订单数'];
 const rows=[r.gmv,r.items,r.sku,r.orders].map((val,i)=>'<div><dt>'+labels[i]+'</dt><dd>'+val+variation(r.changes[i])+'</dd></div>');
 $('#proofReadout').innerHTML='<small class="dataStamp">© 仅限用以陈彦恩作品集</small><dl>'+rows.join('')+'</dl>';
 proofImg.alt=r.period+'店铺报表，成交额 '+r.gmv+'，成交 '+r.items+' 件，SKU 订单 '+r.sku+'，订单 '+r.orders;
 const file='proof/report-'+(report+1)+'.png?v=1229w';
 const loading=$('#proofStatus');
 proofImg.style.visibility='hidden';
 proofImg.width=report===0?657:991;
 proofImg.height=report===0?298:454;
 loading.hidden=false;loading.disabled=true;loading.textContent='正在加载报表…';
 proofImg.onload=()=>{if(proofImg.naturalWidth){proofImg.style.visibility='visible';loading.hidden=true}};
 proofImg.onerror=()=>{loading.disabled=false;loading.textContent='加载失败，点此重试'};
 loading.onclick=()=>viewReport(report);
 proofImg.src=file;
 if(proofImg.complete&&proofImg.naturalWidth)proofImg.onload();
 setZoom(false)
}
for(const b of $$('.openProof'))b.onclick=()=>{
 triggerProof=b;document.body.classList.add('lock');proofBox.showModal();viewReport(+b.dataset.report)
};
$('#proofClose').onclick=()=>proofBox.close();
$('#proofBack').onclick=()=>viewReport(report-1);
$('#proofForward').onclick=()=>viewReport(report+1);
$('#proofZoom').onclick=proofView.onclick=()=>setZoom(!zoom);
proofBox.onclose=()=>{document.body.classList.remove('lock');triggerProof?.focus({preventScroll:true})};
proofBox.onclick=e=>{if(e.target===proofBox){const r=proofBox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)proofBox.close()}};
proofBox.onkeydown=e=>{if(!zoom&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();viewReport(report+(e.key==='ArrowLeft'?-1:1))}};
proofStage.addEventListener('touchstart',e=>{origin=!zoom&&e.touches.length===1?e.touches[0]:null},{passive:true});
proofStage.addEventListener('touchcancel',()=>origin=null);
proofStage.addEventListener('touchend',e=>{
 if(!origin)return;
 const p=e.changedTouches[0],dx=p.clientX-origin.clientX,dy=p.clientY-origin.clientY;origin=null;
 if(Math.abs(dx)>46&&Math.abs(dx)>1.6*Math.abs(dy)){
   if(e.cancelable)e.preventDefault();
   viewReport(report+(dx<0?1:-1))
 }
},{passive:false});
function unload(){releaseFilm(stage)}
function play(i){
 unload();index=(i+group.length)%group.length;
 let id=group[index];
 $('#caption').textContent=works[id][0];$('#meta').textContent=byFilm.get(id).label+'　'+pad(index+1)+' / '+pad(group.length);
 mountFilm(stage,id,'lite/'+id+'.webp?v=1229w',()=>{if(playingSeries&&index+1<group.length)play(index+1)})
}
document.addEventListener('click',e=>{
 let trigger=e.target.closest('[data-film]');if(!trigger)return;
 const id=Number(trigger.dataset.film);
 playingSeries=!!trigger.closest('.head');
 group=byFilm.get(id).ids;
 document.body.classList.add('lock');modal.showModal();play(group.indexOf(id));
});
$('#close').onclick=()=>modal.close();$('#next').onclick=()=>play(index+1);$('#prev').onclick=()=>play(index-1);
modal.onclose=()=>{unload();document.body.classList.remove('lock')};
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)modal.close()}};
modal.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')play(index+1);if(e.key==='ArrowLeft')play(index-1)};
let sw;
stage.addEventListener('touchstart',e=>{const p=e.touches[0];sw=e.touches.length===1&&p.clientY<stage.getBoundingClientRect().bottom-75?p:null},{passive:true});
stage.addEventListener('touchend',e=>{if(!sw)return;let t=e.changedTouches[0],dx=t.clientX-sw.clientX,dy=t.clientY-sw.clientY;sw=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){if(e.cancelable)e.preventDefault();play(index+(dx<0?1:-1))}},{passive:false});
for(let ev of ['dragstart','contextmenu'])document.addEventListener(ev,e=>{if(e.target.closest('#screen,.film,.track,.face,.gateway'))e.preventDefault()});
const compact=matchMedia('(pointer:coarse), (max-width:900px)').matches||navigator.connection?.saveData;
const imageWatch=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const el=entry.target;
  if(el.classList.contains('marquee'))el.classList.toggle('running',entry.isIntersecting);
  if(entry.isIntersecting){
   for(const img of el.querySelectorAll('img[data-src]')){img.src=img.dataset.src;img.removeAttribute('data-src')}
   if(!el.classList.contains('marquee'))imageWatch.unobserve(el)
  }
 }
},{rootMargin:'-2px 0px'});
for(const el of $$('.project,.marquee,.gateway'))imageWatch.observe(el);
const portrait=$('.face img');
const markReady=()=>portrait.closest('.face').classList.add('ready');
if(portrait.complete&&portrait.naturalWidth)markReady();else portrait.onload=markReady;
let pause=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toggle(){document.documentElement.classList.toggle('paused',pause);let m=$('.motion');m.title=pause?'启用动效':'暂停动效';m.setAttribute('aria-label',m.title);m.textContent=pause?'▶':'Ⅱ'}
toggle();$('.motion').onclick=()=>{pause=!pause;toggle();renderPage()};
const hero=$('.hero'),face=$('.face'),about=$('#about');
let hx=0,hy=0,tx=0,ty=0,shown=true,aboutShown=false;
hero.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/hero.clientHeight-.5});hero.onpointerleave=()=>{tx=ty=0};
function renderPage(){
 if(compact)return;
 const r=about.getBoundingClientRect(),h=innerHeight;
 shown=scrollY<hero.offsetHeight;aboutShown=r.top<h&&r.bottom>0;
 if(pause)face.style.transform='none'
}
addEventListener('scroll',renderPage,{passive:true});addEventListener('resize',renderPage);renderPage();
let last=0,elapsed=0;
function loop(now){
 requestAnimationFrame(loop);
 if(now-last<24)return;
 let dt=Math.min(.05,(now-last)/1000);last=now;
 if(modal.open||proofBox.open||pause||document.hidden)return;
 elapsed+=dt;
 if(shown){
  hx+=(tx-hx)*(1-Math.exp(-dt*6));hy+=(ty-hy)*(1-Math.exp(-dt*6));
  const bob=Math.sin(elapsed*1.88)*.036;
  face.style.transform='translate3d('+(hx*4)+'%,'+(bob*100+hy*4+scrollY/hero.offsetHeight*18)+'%,0) rotate('+(hx*7+Math.sin(elapsed*1.03)*1.3)+'deg)';
 }
 if(window.drawStudio&&(shown||aboutShown))window.drawStudio(elapsed,hx,hy)
}
if(!compact){
 requestAnimationFrame(loop);
 const enable3D=()=>{
  if(pause||document.hidden||modal.open||proofBox.open||window.THREE)return;
  const load=document.createElement('script');load.src='three.min.js';load.fetchPriority='low';
  load.onload=()=>{const studio=document.createElement('script');studio.src='studio.js?v=1228c';document.head.append(studio)};
  document.head.append(load)
 };
 window.addEventListener('load',()=>setTimeout(enable3D,650),{once:true})
}
for(const control of $$('.bar button')){
 let start=null;
 control.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 control.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(start&&e.cancelable&&Math.hypot(t.clientX-start.clientX,t.clientY-start.clientY)<12){e.preventDefault();control.click()}start=null},{passive:false})
}

// Reuse a single metadata request for the featured film. Never preload the gallery.
const qualityButton=document.querySelector('#quality');
const isHandheld=matchMedia('(pointer:coarse), (max-width:760px)');
const network=navigator.connection;
let preferLite=isHandheld.matches||network?.saveData||/2g|3g/.test(network?.effectiveType);
const variants=new Set(["0", "1", "10", "2", "3", "4", "5", "6", "7", "8", "9"]);
let standby=null;
function sourceFor(id,lite){
 return lite&&variants.has(String(id))?'lite/'+id+'.mp4?v=1229w':('media/'+id+'.mp4?v=1229w')
}
function warmFeature(){
 if(!isHandheld.matches||document.hidden||scrollY>innerHeight*.6||location.hash||network?.saveData||/2g|3g/.test(network?.effectiveType)||document.querySelector('dialog[open]'))return;
 standby=document.createElement('video');standby.preload='metadata';standby.playsInline=true;
 standby.src=sourceFor(7,preferLite)
}
window.addEventListener('load',()=>setTimeout(warmFeature,450),{once:true});
function mountFilm(stage,id,poster,ended){
 const supported=variants.has(String(id));
 let lite=preferLite&&supported;
 qualityButton.hidden=!supported;
 const src=sourceFor(id,lite);
 const warmed=standby&&!standby.error&&standby.getAttribute('src')===src;
 const v=warmed?standby:document.createElement('video');
 if(standby&&!warmed){standby.removeAttribute('src');standby.load()}
 standby=null;
 v.playsInline=v.controls=true;v.preload='auto';v.poster=poster;v.draggable=false;
 v.setAttribute('controlslist','nodownload noremoteplayback');v.disableRemotePlayback=true;
 stage.append(v);
 const busy=()=>stage.classList.toggle('buffering',!v.paused&&v.readyState<3);
 v.onwaiting=v.onplay=busy;
 v.onplaying=v.onpause=v.oncanplay=()=>stage.classList.remove('buffering');
 v.onended=ended||null;
 let fallback=false,at=0;
 function start(reuse,resume,position){
  at=position;
  qualityButton.textContent=lite?'流畅':'原画';
  qualityButton.setAttribute('aria-label',lite?'流畅播放，切换到原画':'原画播放，切换到流畅');
  if(!reuse)v.src=sourceFor(id,lite);
  if(at>0)v.currentTime=at;
  if(resume)v.play().catch(()=>{if(v.isConnected&&v.paused)stage.classList.remove('buffering')});
  busy()
 }
 qualityButton.onclick=()=>{
  fallback=false;preferLite=lite=!lite;
  start(false,!v.paused,v.currentTime)
 };
 v.onerror=()=>{
  if(!v.isConnected)return;
  if(supported&&!fallback){fallback=true;lite=!lite;start(false,true,v.currentTime||at);return}
  stage.classList.remove('buffering');qualityButton.hidden=true;
  const retry=document.createElement('button');retry.className='retry';retry.textContent='加载失败，点此重试';
  retry.onclick=()=>mountFilmAfterError();
  function mountFilmAfterError(){stage.replaceChildren();mountFilm(stage,id,poster,ended)}
  stage.replaceChildren(retry)
 };
 start(warmed,true,0)
}
function releaseFilm(stage){
 qualityButton.hidden=true;qualityButton.onclick=null;stage.classList.remove('buffering');
 const v=stage.querySelector('video');
 if(v){
  v.onwaiting=v.onplay=v.onplaying=v.onpause=v.oncanplay=v.onerror=v.onended=null;
  v.pause();v.removeAttribute('src');v.load()
 }
 stage.replaceChildren()
}
