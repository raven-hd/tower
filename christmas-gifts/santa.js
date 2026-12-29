(()=>{
'use strict';
const data=window.SANTA_GIFTS;
const pile='assets/santa/pile.png', room=document.querySelector('.scene');
const trigger=document.createElement('button');
trigger.className='santa-pile-trigger';trigger.type='button';trigger.setAttribute('aria-label','Тайный Рейв-Санта — подарки под ёлкой');
trigger.innerHTML='<img src="'+pile+'" alt="">'; room.append(trigger);
const modal=document.createElement('dialog');modal.className='santa-dialog';modal.setAttribute('aria-label','Тайный Рейв-Санта'); document.body.append(modal);
let current=0, slide=0, previousFocus=null, viewMode='pile';
const ns='http://www.w3.org/2000/svg';
const polygons=[
'74,86 84,51 115,35 164,59 203,23 234,26 260,48 274,87 268,132 240,153 175,180 74,175',
'278,85 319,71 351,38 393,38 416,58 443,72 504,83 505,127 439,142 392,167 278,167',
'520,105 551,91 544,66 560,53 606,59 635,89 682,58 714,53 726,71 719,94 751,108 750,208 686,197 614,190 598,167 573,147 519,140',
'731,61 765,58 763,42 774,27 795,27 822,53 845,38 869,40 874,57 897,63 892,118 846,143 827,171 827,184 760,178 749,170 750,109 731,101',
'829,176 864,149 878,120 907,117 924,147 953,146 968,162 983,175 984,301 943,320 883,322 883,205 829,195',
'18,224 46,215 42,196 52,184 76,184 97,208 121,184 144,182 166,193 166,217 171,271 145,272 124,294 116,340 39,336 18,323',
'268,198 290,181 275,168 295,151 311,130 330,153 345,146 361,167 375,180 392,195 393,250 371,264 369,329 309,341 273,329',
'392,170 405,144 424,132 450,131 481,148 486,127 508,124 538,138 542,156 573,172 599,190 599,302 575,326 562,337 492,334 490,266 461,253 430,255 411,244 397,240',
'371,269 392,256 397,245 412,242 428,250 445,241 458,248 459,257 483,260 490,273 491,343 474,354 398,352 371,342',
'604,250 628,236 638,222 654,217 684,234 707,213 724,212 740,229 757,241 754,313 734,339 676,352 623,342 604,315',
'744,202 772,195 781,178 798,174 816,187 837,192 853,182 866,190 867,204 881,208 882,252 851,252 754,255 742,245',
'752,277 764,253 805,254 859,255 874,264 872,332 856,355 774,354 751,339'
];
function button(text,cls,fn){const el=document.createElement('button');el.type='button';el.textContent=text;el.className=cls;el.addEventListener('click',fn);return el}
function closeView(){
 if(viewMode==='pile'){modal.close()}else{showPile(current)}
}
function closeButton(label='К коробочкам'){
 const b=button('×','santa-close',closeView);b.setAttribute('aria-label',label);return b;
}
function makeView(mode){
 viewMode=mode;modal.replaceChildren();const v=document.createElement('div');v.className='santa-view santa-'+mode+'-view';modal.append(v);return v;
}
function svg(tag,attrs={}){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e}
const dotPositions=[[171,111],[391,109],[637,132],[813,107],[925,234],[76,268],[324,250],[491,204],[431,303],[677,285],[812,222],[814,303]];
function makeHit(points,i,cx,cy){
 const group=svg('g',{class:'santa-box'});
 const hit=svg('polygon',{points,class:'santa-hit',tabindex:'0',role:'button','aria-label':'Коробочка '+(i+1),'data-box':i});
 const light=svg('g',{class:'santa-light','aria-hidden':'true',transform:'translate('+cx+' '+cy+')'});
 light.append(svg('circle',{r:20,fill:'url(#santa-glow)'}),svg('circle',{r:4.2,fill:'#fff8d8'}));
 group.append(hit,light);
 hit.addEventListener('click',()=>showNote(i));hit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showNote(i)}});return group;
}
function showPile(focusIndex){
 const v=makeView('pile');
 const heading=document.createElement('div');heading.className='santa-pile-heading';
 const h=document.createElement('h2');h.className='santa-title';h.textContent='ТАЙНЫЙ РЕЙВ САНТА';heading.append(h);v.append(heading);
 const art=svg('svg',{viewBox:'0 0 1000 451',class:'santa-pile-art','aria-label':'Пятнадцать подарочных коробочек'});
 const defs=svg('defs'),glow=svg('radialGradient',{id:'santa-glow'});
 [['0%','#fffcef','1'],['20%','#ffefb0','.88'],['50%','#f4bd69','.42'],['100%','#ffae42','0']].forEach(([offset,color,opacity])=>glow.append(svg('stop',{offset,'stop-color':color,'stop-opacity':opacity})));defs.append(glow);art.append(defs);
 art.append(svg('image',{href:pile,width:1000,height:375}));
 polygons.forEach((p,i)=>art.append(makeHit(p,i,...dotPositions[i])));
 // Three complete separately illustrated boxes, in front of the original pile.
 const extra=[{x:218,y:315,w:128,h:125},{x:444,y:326,w:137,h:115},{x:694,y:315,w:126,h:125}];
 extra.forEach((a,i)=>{
  art.append(svg('image',{href:'assets/santa/extra-box-'+(i+1)+'.webp',x:a.x,y:a.y,width:a.w,height:a.h,preserveAspectRatio:'xMidYMax meet','pointer-events':'none'}));
  const points=[[a.x,a.y],[a.x+a.w,a.y],[a.x+a.w,a.y+a.h],[a.x,a.y+a.h]].map(p=>p.join(',')).join(' ');
  art.append(makeHit(points,12+i,a.x+a.w/2,a.y+a.h*.7));
 });
 v.append(art);
 const hint=document.createElement('p');hint.className='santa-hint';hint.textContent='В одной из этих коробочек тебя ждёт твой подарок, осталось только его найти.';v.append(hint);
 if(Number.isInteger(focusIndex)) art.querySelector('[data-box="'+focusIndex+'"]')?.focus({preventScroll:true});
}
function receiverArrow(delta){
 const b=button(delta<0?'‹':'›','santa-receiver-arrow '+(delta<0?'santa-prev':'santa-next'),()=>showNote(current+delta,true));
 b.setAttribute('aria-label',delta<0?'Предыдущая записка':'Следующая записка');return b;
}
function downloadButton(){
 const a=document.createElement('a');a.className='santa-download';a.href='assets/santa/02-1.pdf';a.download='Схема для вышивки.pdf';a.title='Скачать схему для вышивки (PDF)';a.setAttribute('aria-label',a.title);
 const icon=svg('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'});icon.append(svg('path',{d:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4'}));a.append(icon);return a;
}
function showNote(i,fast=false){
 current=(i+data.length)%data.length;slide=0;const v=makeView('note');const stage=document.createElement('div');stage.className='santa-note-stage';
 const wrap=document.createElement('div');wrap.className='santa-paper-wrap';
 const paper=document.createElement('div');paper.className='santa-paper'+(fast?' santa-paper-fast':'');
 const address=document.createElement('p');address.className='santa-address';address.textContent='Этот подарок для';
 const name=document.createElement('h2');name.className='santa-name';name.textContent=data[current].name;
 const actions=document.createElement('div');actions.className='santa-note-actions';
 const open=button(current===1?'Рассмотреть подарок':'Открыть подарок','santa-action',()=>showGift(0));actions.append(open);if(current===1)actions.append(downloadButton());
 paper.append(address,name,actions);wrap.append(paper);stage.append(wrap,receiverArrow(-1),receiverArrow(1));v.append(stage);open.focus({preventScroll:true});
}
const beataNote=`<article class="santa-letter"><h3>Ubi ingenium floret, fabulae nascuntur.</h3><p>Было бы несколько странно подарить тебе просто «Метаморфозы» Овидия, не устроив самой книге хотя бы одну метаморфозу. Поэтому, внутренняя составляющая подарка, пожалуй, имеет куда большее значение. По крайней мере, я постаралась наполнить ее смыслом. Была у меня мысль предоставить тебе возможность самой расшифровать цветочное послание, но это же подарок, да? Поэтому в этот раз с расшифровкой справлюсь сама.</p><ul><li>Шалфей — уважение к твоим познаниям.</li><li>Лавр — признание твоего таланта, в том числе и на театральных подмостках.</li><li>Дягиль — вдохновение и способность оживлять истории, которые ты вот уже долгое время мастерски отыгрываешь.</li><li>Мирт — любовь. Не могла же я обойти вниманием твою деятельность на поприще сватовства.</li><li>Красный клевер — трудолюбие и неравнодушие к жизни факультета. Спасибо за твой вклад!</li><li>Лунария — очарование и маленькие сокровища, которые порой можно обнаружить даже в самом обыкновенном чулане.</li><li>Василек — ну куда же без Когтеврана? Даже у Тайного Санты должна быть факультетская принадлежность.</li></ul><p>Желаю, чтобы в новом году у тебя было больше поводов для вдохновения, чем пунктов в списке дел, чтобы опустошенность и выгорание обходили тебя стороной, а все метаморфозы происходили исключительно к лучшему!</p><p class="santa-sign">Твой Тайный Рейв-Санта</p></article>`;
function showUnavailable(content,media){
 content.replaceChildren();const info=document.createElement('div');info.className='santa-unavailable';
 const msg=document.createElement('p');msg.textContent='Подарок пока не загрузился. Возможно, хостинг ограничил доступ к файлу.';info.append(msg,button('Повторить загрузку','santa-action',()=>showGift(slide)));content.append(info);
}
function displayMedia(content,media,name){
 if(!media.local && media.localCandidate){
  const img=document.createElement('img');img.alt='Подарок для '+name;
  img.addEventListener('error',()=>{content.replaceChildren();displayMedia(content,{...media,localCandidate:null},name)},{once:true});
  img.src=media.localCandidate;content.append(img);return;
 }
 if(!media.local && media.kind==='frame'){
   // An external page may disallow framing. Keep the gift viewer on this site.
   const info=document.createElement('div');info.className='santa-unavailable';
   info.innerHTML='<p>Исходный хостинг пока не позволяет загрузить этот подарок. Нужен оригинал файла для просмотра здесь.</p>';
   info.append(button('Попробовать открыть внутри гостиной','santa-action',()=>{
    content.replaceChildren();const frame=document.createElement('iframe');frame.title='Подарок: '+name;frame.src=media.src;frame.referrerPolicy='no-referrer';frame.setAttribute('sandbox','allow-scripts');content.append(frame);
   }));content.append(info);return;
 }
 if(media.kind==='image'){const img=document.createElement('img');img.alt='Подарок для '+name;img.addEventListener('error',()=>showUnavailable(content,media),{once:true});img.src=media.src;content.append(img)}
 else if(media.kind==='video'){const video=document.createElement('video');video.controls=true;video.src=media.src;content.append(video)}
 else{const iframe=document.createElement('iframe');iframe.title='Подарок для '+name;iframe.src=media.src;content.append(iframe)}
}
function showGift(n){
 const d=data[current];slide=Math.max(0,Math.min(n,current===14?2:d.media.length-1));const v=makeView('gift');v.classList.add('santa-media-view');
 const name=document.createElement('h2');name.className='santa-media-name';name.textContent=d.name;
 const heading=document.createElement('div');heading.className='santa-media-heading';heading.append(name,closeButton());v.append(heading);
 const content=document.createElement('div');content.className='santa-media-content';v.append(content);
 if(current===14){
   if(slide===1){content.innerHTML=beataNote}else{displayMedia(content,d.media[slide===2?1:0],d.name)}
 }else{displayMedia(content,d.media[slide],d.name)}
 const controls=document.createElement('div');controls.className='santa-controls';
 if(current===14){
  [['Прочитать записку',1],['Открыть книгу',2]].forEach(([label,i])=>{const b=button(label,'santa-tab',()=>showGift(slide===i?0:i));b.setAttribute('aria-pressed',String(slide===i));controls.append(b)});
 }else if(d.media.length>1){
  const prev=button('‹','santa-arrow',()=>showGift(slide-1)),next=button('›','santa-arrow',()=>showGift(slide+1));
  prev.disabled=slide===0;next.disabled=slide===d.media.length-1;prev.setAttribute('aria-label','Предыдущая страница / изображение');next.setAttribute('aria-label','Следующая страница / изображение');
  const count=document.createElement('span');count.className='santa-count';count.textContent=(slide+1)+' / '+d.media.length;controls.append(prev,count,next);
 }
 if(current===1)controls.append(downloadButton());
 if(controls.childElementCount)v.append(controls);content.scrollTop=0;
}
trigger.addEventListener('click',()=>{previousFocus=trigger;showPile();modal.showModal()});
modal.addEventListener('click',e=>{
 // The dialog contains a full-size layout layer, so the backdrop is not
 // always the event target. Protect the original click path (even when
 // a box or a button has already replaced the current view).
 const onContent=e.composedPath().some(el=>el.matches?.('.santa-hit, .santa-paper, button, a'));
 if(onContent)return;
 if(viewMode==='pile'||viewMode==='note'||e.target===modal)closeView();
});
modal.addEventListener('cancel',e=>{if(viewMode!=='pile'){e.preventDefault();showPile(current)}});
modal.addEventListener('close',()=>{modal.replaceChildren();previousFocus?.focus({preventScroll:true})});
modal.addEventListener('keydown',e=>{
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 const delta=e.key==='ArrowRight'?1:-1;
 if(viewMode==='note'){e.preventDefault();showNote(current+delta,true)}
 else if(viewMode==='gift'&&current!==14&&data[current].media.length>1){e.preventDefault();showGift(slide+delta)}
});
})();
