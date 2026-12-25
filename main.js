'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const works=[
 ['街头棒球帽',15,41],['浴室转角架',15,41],['圣诞礼盒',9,58],['地板清洁实测',15,34],['透明挂钩',15,44],['床铺除尘',15,46],['玄关收纳',15,52],
 ['雨天公交站',12,39],['印花卡点',15,36],['猫眼换装',15,33],['门前变奏',15,33]
];
const sets=[['时装变奏','换装与节拍',[7,9,8,10]],['家居实演','安装与使用',[1,4,6,3,5]],['街头与节日','配饰与礼物',[0,2]]];
const order=sets.flatMap(s=>s[2]),pad=v=>String(v).padStart(2,'0');
const still=id=>'<img loading="lazy" draggable="false" alt="" src="media/'+id+'.webp" style="--y:'+works[id][2]+'%">';
const film=id=>'<button class="film" data-film="'+id+'">'+still(id)+'<strong>'+works[id][0]+'<small>▶　00:'+pad(works[id][1])+'</small></strong></button>';
$('.stack').innerHTML=sets.map(([title,sub,ids],i)=>'<article class="project" id="p'+(i+1)+'" style="--n:'+i+';--count:'+ids.length+'"><div class="head"><b>0'+(i+1)+'</b><div><h3>'+title+'</h3><p>'+sub+'　/　'+ids.length+' 支</p></div><button data-film="'+ids[0]+'">播放本组 ↗</button></div><div class="films">'+ids.map(film).join('')+'</div></article>').join('');
$$('.track').forEach((el,i)=>{
 const ids=i?[1,6,5,3,4,2]:[8,7,0,9,10];
 el.innerHTML=ids.concat(ids).map((id,j)=>'<button data-film="'+id+'" '+(j>=ids.length?'aria-hidden="true" tabindex="-1"':'')+'>'+still(id)+'<span>▶　'+works[id][0]+'</span></button>').join('');
});
const shopMetrics = [
  ['S$50,•••', '1,5••', '1,4••'],
  ['RM94,•••', '1,2••', '1,1••'],
  ['S$43,•••', '1,3••', '1,3••'],
  ['S$57,•••', '1,7••', '1,7••']
];
$('#charts').innerHTML=curves.map((pair,k)=>{
  const [gmv,items,sku]=shopMetrics[k];
  const plot=pair.map((s,i)=>'<polyline fill="none" stroke-linejoin="round" stroke="'+(i?'#71cedf':'#b984ff')+'" stroke-width="2.2" points="'+s.map((y,j)=>j*4+','+y).join(' ')+'"/>').join('');
  return `<article class="graph"><div>店铺 <i class="mask" aria-label="店名已打码"></i><small>趋势片段 0${k+1}</small></div>
    <dl class="numbers">
      <div><dt>成交额</dt><dd>${gmv}</dd></div>
      <div><dt>成交件数</dt><dd>${items}</dd></div>
      <div><dt>SKU 订单数</dt><dd>${sku}</dd></div>
    </dl>
    <svg viewBox="0 -8 564 130" role="img" aria-label="青色为成交额，紫色为成交件数">${plot}</svg>
    <button type="button" class="openProof" data-report="${k}" aria-haspopup="dialog" aria-controls="proofbox" aria-label="查看趋势片段 0${k+1} 的后台截图">查看后台截图 <span aria-hidden="true">↗</span></button></article>`
}).join('');
const modal=$('dialog'),stage=$('#screen');
let group=order,index=0,playingSeries=false;
const proofBox=$('#proofbox'),proofStage=$('#proofStage'),proofImg=$('#proofImg'),proofView=$('#proofView');
let report=0,zoom=false,origin=null,triggerProof;
function setZoom(on){
 zoom=on;
 proofStage.classList.toggle('zoomed',on);
 proofView.setAttribute('aria-label',on?'缩小截图':'放大截图');
 $('#proofZoom').textContent=on?'恢复原图大小':'放大查看';
 proofStage.scrollTo(on?(proofStage.scrollWidth-proofStage.clientWidth)/2:0,0)
}
function viewReport(k){
 report=(k+curves.length)%curves.length;
 const n=pad(report+1);
 $('#proofNum').textContent='趋势片段 '+n+' / '+pad(curves.length)+'　已打码';
 proofImg.alt='店铺报表 '+n+'，敏感信息已遮挡';
 proofImg.src='proof/report-'+(report+1)+'.png';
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
function unload(){let old=$('video');if(old){old.onended=old.onerror=null;old.pause();old.removeAttribute('src');old.load()}stage.replaceChildren()}
function play(i){
 unload();index=(i+group.length)%group.length;
 let id=group[index],v=document.createElement('video');
 $('#caption').textContent=works[id][0];$('#meta').textContent=sets.find(s=>s[2].includes(id))[0]+'　'+pad(index+1)+' / '+pad(group.length);
 v.playsInline=v.controls=true;v.setAttribute('controlslist','nodownload noremoteplayback');v.disableRemotePlayback=true;v.draggable=false;
 v.poster='media/'+id+'.webp';v.src='media/'+id+'.mp4';
 v.onerror=()=>{let b=document.createElement('button');b.textContent='加载失败，点此重试';b.onclick=()=>play(index);stage.replaceChildren(b)};
 v.onended=()=>{if(playingSeries&&index+1<group.length)play(index+1)};
 stage.append(v);v.play().catch(()=>{});
}
document.addEventListener('click',e=>{
 let trigger=e.target.closest('[data-film]');if(!trigger)return;
 const id=Number(trigger.dataset.film);
 playingSeries=!!trigger.closest('.head');
 group=playingSeries?sets.find(s=>s[2].includes(id))[2]:order;
 document.body.classList.add('lock');modal.showModal();play(group.indexOf(id));
});
$('#close').onclick=()=>modal.close();$('#next').onclick=()=>play(index+1);$('#prev').onclick=()=>play(index-1);
modal.onclose=()=>{unload();document.body.classList.remove('lock')};
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)modal.close()}};
modal.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight')play(index+1);if(e.key==='ArrowLeft')play(index-1)};
let sw;
stage.addEventListener('touchstart',e=>{const p=e.touches[0];sw=e.touches.length===1&&p.clientY<stage.getBoundingClientRect().bottom-75?p:null},{passive:true});
stage.addEventListener('touchend',e=>{if(!sw)return;let t=e.changedTouches[0],dx=t.clientX-sw.clientX,dy=t.clientY-sw.clientY;sw=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){if(e.cancelable)e.preventDefault();play(index+(dx<0?1:-1))}},{passive:false});
for(let ev of ['dragstart','contextmenu'])document.addEventListener(ev,e=>{if(e.target.closest('#screen,.film,.track,.face'))e.preventDefault()});
let pause=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toggle(){document.documentElement.classList.toggle('paused',pause);let m=$('.motion');m.title=pause?'启用动效':'暂停动效';m.setAttribute('aria-label',m.title);m.textContent=pause?'▶':'Ⅱ'}
toggle();$('.motion').onclick=()=>{pause=!pause;toggle();renderPage()};
const reveal=$('.reveal');for(let t of [...reveal.childNodes])if(t.nodeType===3)t.replaceWith(...Array.from(t.textContent,txt=>{let n=document.createElement('span');n.textContent=txt;return n}));
const letters=$$('.reveal span'),hero=$('.hero'),face=$('.face'),about=$('#about');
let hx=0,hy=0,tx=0,ty=0,shown=true,aboutShown=false;
hero.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/hero.clientHeight-.5});hero.onpointerleave=()=>{tx=ty=0};
function renderPage(){
 const r=about.getBoundingClientRect(),h=innerHeight;
 shown=scrollY<hero.offsetHeight;aboutShown=r.top<h&&r.bottom>0;
 let a=pause?1.3:(h*.93-r.top-r.height*.39)/(h*.44);
 letters.forEach((s,i)=>s.style.opacity=Math.min(1,Math.max(.16,(a-i/letters.length)*5)));
 if(pause)face.style.transform='none'
}
addEventListener('scroll',renderPage,{passive:true});addEventListener('resize',renderPage);renderPage();
let last=0,elapsed=0;
function loop(now){
 requestAnimationFrame(loop);
 if(now-last<15)return;
 let dt=Math.min(.05,(now-last)/1000);last=now;
 if(modal.open||proofBox.open||pause||document.hidden)return;
 elapsed+=dt;
 if(shown){
  hx+=(tx-hx)*(1-Math.exp(-dt*6));hy+=(ty-hy)*(1-Math.exp(-dt*6));
  const bob=Math.sin(elapsed*1.88)*.036;
  face.style.transform='translate3d('+(hx*4)+'%,'+(bob*100+hy*4+scrollY/hero.offsetHeight*18)+'%,0) rotate('+(hx*7+Math.sin(elapsed*1.03)*1.3)+'deg)';
 }
 if(window.drawStudio&&(shown||aboutShown))window.drawStudio(elapsed,hx,hy)
}requestAnimationFrame(loop);
for(const control of $$('.bar button')){
 let start=null;
 control.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 control.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(start&&e.cancelable&&Math.hypot(t.clientX-start.clientX,t.clientY-start.clientY)<12){e.preventDefault();control.click()}start=null},{passive:false})
}
