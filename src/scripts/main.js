import Lenis from 'lenis';

export function init(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  requestAnimationFrame(function(){document.body.classList.add('ready')});

  // smooth scroll (skipped for reduced motion)
  var lenis=null;
  if(!reduced){lenis=new Lenis({lerp:.1});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());}
  function scrollToY(y){if(lenis)lenis.scrollTo(y,{duration:1.2});else window.scrollTo(0,y);}
  $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var el=document.querySelector(id);if(!el)return;e.preventDefault();scrollToY(el.offsetTop);});});

  // live time
  var days=['SUN','MON','TUE','WED','THU','FRI','SAT'];
  function tick(){var d=new Date(),h=('0'+d.getHours()).slice(-2),m=('0'+d.getMinutes()).slice(-2);
    $('#time').innerHTML=h+'<i>:</i>'+m;$('#date').textContent=days[d.getDay()]+' '+d.getDate();$('#winTime').textContent=h+':'+m;$('#wbTime').textContent=h+':'+m;$('#menuTime').textContent=h+':'+m;$('#sTime').textContent=h+':'+m;$('#sDate').textContent=days[d.getDay()]+' '+d.getDate();}
  tick();setInterval(tick,15000);

  // tick rings
  function ring(svg,n,active,dark){var s='',c=100;for(var k=0;k<n;k++){var a=k/n*Math.PI*2-Math.PI/2,long=k%5===0,r1=long?88:92,r2=98;
    var on=active!==null&&k===active;var col=on?'#5E6B2D':(long?'#9A9184':'#D6CBB6');
    s+='<line x1="'+(c+Math.cos(a)*r1).toFixed(2)+'" y1="'+(c+Math.sin(a)*r1).toFixed(2)+'" x2="'+(c+Math.cos(a)*r2).toFixed(2)+'" y2="'+(c+Math.sin(a)*r2).toFixed(2)+'" stroke="'+col+'" stroke-width="'+(on?2.4:(long?1.1:.7))+'" stroke-linecap="round"/>';}svg.innerHTML=s;}
  ring($('#ticks'),60,0);ring($('#ringHero'),60,null);ring($('#wbTicks'),60,0);

  // exploded layers (line drawings)
  var S='#E9E3D6', O='#A7B07A';
  var layers=[
    {name:'Curved glass',note:'Edge to edge',svg:'<svg viewBox="0 0 300 120"><path d="M30 60 Q30 20 70 20 H230 Q270 20 270 60 Q270 100 230 100 H70 Q30 100 30 60Z" fill="rgba(233,227,214,.05)" stroke="'+S+'" stroke-width="1.5"/><path d="M70 36 L120 36" stroke="'+S+'" stroke-opacity=".4"/></svg>'},
    {name:'Display',note:'Dims at night',svg:'<svg viewBox="0 0 300 120"><rect x="44" y="26" width="212" height="68" rx="30" fill="none" stroke="'+S+'" stroke-width="1.5"/><text x="150" y="68" text-anchor="middle" font-family="Space Grotesk" font-size="26" fill="'+O+'">10:09</text></svg>'},
    {name:'Case and crown',note:'Brushed aluminium',svg:'<svg viewBox="0 0 300 120"><rect x="34" y="18" width="232" height="84" rx="36" fill="none" stroke="'+S+'" stroke-width="1.5"/><rect x="40" y="24" width="220" height="72" rx="31" fill="none" stroke="'+O+'" stroke-width="1.5"/><rect x="266" y="44" width="16" height="32" rx="6" fill="none" stroke="'+S+'" stroke-width="1.5"/></svg>'},
    {name:'Battery',note:'About a week',svg:'<svg viewBox="0 0 300 120"><rect x="70" y="34" width="160" height="52" rx="20" fill="none" stroke="'+S+'" stroke-width="1.5"/><rect x="82" y="46" width="96" height="28" rx="10" fill="'+O+'" fill-opacity=".35"/></svg>'},
    {name:'Sensor',note:'Heart, sleep, motion',svg:'<svg viewBox="0 0 300 120"><ellipse cx="150" cy="60" rx="74" ry="40" fill="none" stroke="'+S+'" stroke-width="1.5"/><ellipse cx="150" cy="60" rx="46" ry="24" fill="none" stroke="'+S+'" stroke-opacity=".5"/><circle cx="136" cy="60" r="5" fill="'+O+'"/><circle cx="164" cy="60" r="5" fill="'+O+'"/></svg>'}
  ];
  var ex=$('#explode');
  layers.forEach(function(l){var d=document.createElement('div');d.className='layer';d.innerHTML=l.svg;ex.appendChild(d);
    var c=document.createElement('div');c.className='callout';c.innerHTML='<i></i><b>'+l.name+'</b><span>'+l.note+'</span>';ex.appendChild(c);});
  var hs=document.createElement('div');hs.className='hstrap';
  hs.innerHTML='<span class="sl"></span><span class="sr"><i style="left:22%"></i><i style="left:36%"></i><i style="left:50%"></i><i style="left:64%"></i><b></b></span>';
  ex.insertBefore(hs,ex.firstChild);
  var sl=hs.querySelector('.sl'),sr=hs.querySelector('.sr');
  var lEls=$$('.layer'), cEls=$$('.callout');

  // lens parts
  var parts=$$('.part'), imgs=$$('.lens img'), bars=parts.map(function(p){return p.querySelector('.bar i')});
  var data=[
    {copy:'A ridged crown with a thin olive ring. Turn it to scroll, press it to go home.',tag:'Turn to scroll'},
    {copy:'The glass curves into the case, so the screen looks like it floats above your wrist.',tag:'Curved front'},
    {copy:'A soft woven band that breathes all day, with a pin that clicks neatly into place.',tag:'Soft woven band'},
    {copy:'A flat sensor on the back reads heart rate and sleep without pressing into your skin.',tag:'Heart and sleep'}];
  var cur=0;
  function setPart(i){if(i===cur)return;cur=i;
    parts.forEach(function(p,k){p.classList.toggle('on',k===i);p.setAttribute('aria-selected',k===i)});
    imgs.forEach(function(im,k){im.classList.toggle('on',k===i)});
    $('#ticks').style.transform='rotate('+(-i*90)+'deg)';
    var cp=$('#copy'),tg=$('#tag');cp.classList.add('swap');tg.classList.add('swap');
    setTimeout(function(){cp.querySelector('p').textContent=data[i].copy;tg.textContent=data[i].tag;cp.classList.remove('swap');tg.classList.remove('swap')},260);}
  var lens=$('#lens');
  parts.forEach(function(p,k){p.addEventListener('click',function(){scrollToY(lens.offsetTop+(lens.offsetHeight-innerHeight)*(k/4+.02))})});

  // straps
  var sImgs=$$('#strapView img'), sws=$$('.sw'), names=['Black sport','Olive weave','Cream leather'], si=0;
  sws.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;if(i===si)return;
    sImgs.forEach(function(im){im.classList.remove('was')});sImgs[si].classList.remove('on');sImgs[si].classList.add('was');
    void sImgs[i].offsetWidth;sImgs[i].classList.add('on');si=i;
    sws.forEach(function(s,k){s.setAttribute('aria-pressed',k===i)});$('#swName').textContent=names[i];
    $$('.wp').forEach(function(w,k){w.classList.toggle('on',k===i)});$('.sscreen').classList.toggle('light',i===2);
    $('#sNote').textContent=['Contour','Fern','Dune'][i];})});

  // rings on view
  var rio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;
    $$('.ring-card').forEach(function(c,k){var v=+c.dataset.v;setTimeout(function(){c.querySelector('.arc').style.strokeDashoffset=(440*(1-v)).toFixed(1);
      c.querySelector('.hand').style.transform='rotate('+(v*360)+'deg)'},k*180)});rio.disconnect();})},{threshold:.35});
  rio.observe($('#rings'));

  // menu
  var mb=$('#menuBtn'),menu=$('#menu');
  function setMenu(o){document.body.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');
    menu.setAttribute('aria-hidden',!o);if(o){menu.removeAttribute('inert')}else{menu.setAttribute('inert','')}
    $$('.menu nav a').forEach(function(a,k){a.style.transitionDelay=o?(0.06+k*0.04)+'s':'0s'});}
  document.addEventListener('click',function(e){if(document.body.classList.contains('menu-open')&&!e.target.closest('.top-r'))setMenu(false)});
  mb.addEventListener('click',function(){setMenu(!document.body.classList.contains('menu-open'))});
  $$('.menu a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  var sio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');
    [].slice.call(en.target.querySelectorAll('dl div')).forEach(function(d,k){d.style.setProperty('--d',k)});sio.disconnect()}})},{threshold:.3});
  sio.observe($('#specs'));
  // FAQ
  $$('.q button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});

  // scroll engine
  var header=$('#top'),watch=$('#watch'),ringHero=$('#ringHero'),words=$('.words'),foot=$('.hero-foot'),hero=$('#hero'),inside=$('#inside'),win=$('#win'),winSec=$('#window'),winOut=$('#winOut');
  var base={cx:0,cy:0};
  function measure(){var t=watch.style.transform;watch.style.transform='none';var r=watch.getBoundingClientRect();base.cx=r.left+r.width*.828;base.cy=r.top+r.height*.374;watch.style.transform=t;}
  function prog(el){return clamp((scrollY-el.offsetTop)/(el.offsetHeight-innerHeight),0,1)}
  function onScroll(){
    var y=scrollY,vh=innerHeight,vw=innerWidth;
    header.classList.toggle('solid',y>20);
    // dark header over dark sections
    var mid=60, dark=false;$$('section.dark').forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)dark=true});
    var wr=win.getBoundingClientRect(); if(win.classList.contains('open')&&wr.top<=mid&&wr.bottom>mid) dark=true;
    header.classList.toggle('dark',dark);
    // hero
    var hp=prog(hero),e=ease(hp);
    if(!reduced){var sc=1+e*(vw<900?2.2:1.9),tx=(vw/2-base.cx)*e,ty=(vh/2-base.cy)*e;
      watch.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+sc.toFixed(3)+')';
      words.style.opacity=(1-clamp(hp*3,0,1)).toFixed(2);words.style.transform='translateY('+(-hp*60)+'px)';foot.style.opacity=(1-clamp(hp*4,0,1)).toFixed(2);
      var rp=clamp((hp-.45)/.4,0,1);ringHero.style.opacity=rp.toFixed(2);ringHero.style.left=(base.cx+tx).toFixed(1)+'px';ringHero.style.top=(base.cy+ty).toFixed(1)+'px';
      ringHero.style.transform='translate(-50%,-50%) rotate('+(rp*90)+'deg) scale('+(.7+rp*.3)+')';}
    // lens
    var lp=Math.min(prog(lens),.9999);setPart(Math.floor(lp*4));
    bars.forEach(function(b,k){b.style.transform='scaleX('+clamp(lp*4-k,0,1).toFixed(3)+')'});
    // exploded
    var ip=reduced?1:prog(inside),ie=reduced?1:ease(clamp((ip-.14)/.6,0,1)),gap=(vw<900?52:92)*ie,n=lEls.length;
    var so=clamp((ip-.04)/.14,0,1), lo=1;
    sl.style.opacity=(1-so).toFixed(2);sr.style.opacity=(1-so).toFixed(2);
    sl.style.transform='translate('+(-so*60).toFixed(1)+'px,-50%)';sr.style.transform='translate('+(so*80).toFixed(1)+'px,-50%)';
    lEls.forEach(function(l,k){var off=(k-(n-1)/2)*gap;l.style.opacity=lo.toFixed(2);l.style.transform='translate(-50%,calc(-50% + '+off.toFixed(1)+'px))';
      cEls[k].style.transform='translateY(calc(-50% + '+off.toFixed(1)+'px))';var show=clamp((ie-.35-k*.1)/.2,0,1);cEls[k].style.opacity=show.toFixed(2);cEls[k].classList.toggle('in',show>.5)});
    // window reveal
    var wp=reduced?1:prog(winSec),we=reduced?1:ease(clamp(wp*1.3,0,1));
    var w0=vw<900?200:300,h0=vw<900?240:360,r0=vw<900?56:84;
    win.style.width=(w0+(vw-w0)*we).toFixed(1)+'px';win.style.height=(h0+(vh-h0)*we).toFixed(1)+'px';win.style.borderRadius=(r0*(1-we)).toFixed(1)+'px';
    win.classList.toggle('open',we>.6);
    var to=clamp((we-.78)/.17,0,1), h2=win.querySelector('h2'), pp=win.querySelector('.win-in p');
    h2.style.opacity=to.toFixed(2);h2.style.transform='translateY('+((1-to)*30).toFixed(1)+'px)';pp.style.opacity=clamp((we-.86)/.12,0,1).toFixed(2);
    win.querySelector('.win-in .t').style.opacity=we<.78?1:(1-to*.0).toFixed(2);winOut.style.opacity=(1-clamp(wp*4,0,1)).toFixed(2);
  }
  var ticking=false;
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){onScroll();ticking=false})}},{passive:true});
  addEventListener('resize',function(){measure();onScroll()});
  addEventListener('load',function(){measure();onScroll()});
  measure();onScroll();
}
