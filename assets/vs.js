/* ===== Vostok Shop KZ — логика сайта v3 =====
   Корзина (сохраняется в localStorage) → одно сообщение в WhatsApp на номер города (город — в нижней панели).
   Квиз → 1–2 товара сразу кладутся в корзину + готовое сообщение с кодом #TEST-….
   Кнопки data-add / data-ask работают везде: коллекция, сцены «полёта», страницы товаров.
   UTM → «ref: …»; Meta Pixel (VS_CONFIG.pixelId). Анимации — GSAP (?noanim выключает); без них всё видно. */
(function(){
  const C=window.VS_CONFIG, P=window.VS_PRODUCTS, S=window.VS_STORES, L=document.documentElement.lang==='kk'?'kk':'ru';
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const fmt=n=>n.toLocaleString('ru-RU').replace(/[\s  ,]/g,' ')+' ₸';
  const mk=o=>({get(k){try{return JSON.parse(o.getItem(k))}catch(e){return null}},set(k,v){try{o.setItem(k,JSON.stringify(v))}catch(e){}}});
  let ss,ls; try{ss=mk(sessionStorage);ls=mk(localStorage)}catch(e){ss=ls={get(){return null},set(){}}}
  const B=document.body.dataset.base||'', IMG=B+'assets/img/p/', isProduct=document.body.dataset.page==='product';
  const pLink=id=>isProduct?id+'.html':'p/'+id+'.html';
  const HI=new Set(P.filter(p=>p.hi).map(p=>p.img));
  const pic=(img,sizes)=>`src="${IMG}s/${img}" srcset="${IMG}s/${img} 480w, ${IMG}${img} 800w${HI.has(img)?`, ${IMG}x/${img} 1200w`:''}" sizes="${sizes}" loading="lazy" decoding="async" width="480" height="600"`;
  const T={
    kk:{ask:'Бағасын сұрау',add:'Қосу',added:'Қосылды ✓',hello:'Сәлеметсіз бе! Кеңес алғым келеді',head:'Сәлеметсіз бе! Сайттан жазып отырмын. Мыналар қызықтырады:',
      sum:'Сомасы',city:'Қала',other:'Басқа қала',post:'Қазпошта',courier:'курьер',pay:'Төлем: Kaspi',priceAsk:'Бағасы — WhatsApp-та',set:'Жиынтық',
      bar0:'Сұрағыңыз бар ма? Кеңесші жауап береді',bar:(n,s)=>`${n} тауар${s?' · '+s:''}`,btn0:'Жазу',btn:'Жіберу',cityPick:'Қала?',
      askOne:p=>`Сәлеметсіз бе! «${p}» туралы білгім келеді. Бағасы мен жеткізуін айтасыз ба?`,more:'VITAGUM сайты →',
      quiz:[{q:'Кімге іздейсіз?',k:'who',a:[['me','Өзіме'],['kid','Балама'],['parent','Анама / әкеме'],['spouse','Жұбайыма']]},
        {q:'Негізгі мақсат?',k:'goal',a:[['sleep','Тыныш кеш пен ұйқы'],['beauty','Шаш, тері, тырнақ'],['energy','Күнделікті күш-қуат'],['season','Маусымдық қолдау']],kid:[['kidd','Күнделікті витамин'],['kidsweet','Тамшы ішпейді, тәтті сұрайды'],['season','Маусымдық қолдау']]},
        {q:'Жасы?',k:'age',a:[['25','25–34'],['35','35–44'],['45','45+']],kid:[['1','1–3 жас'],['4','4–7 жас'],['8','8–14 жас']]},
        {q:'Ерекше жағдай бар ма?',k:'cond',a:[['no','Жоқ'],['preg','Жүктімін / емізіп жүрмін'],['meds','Тұрақты дәрі ішемін']],kid:[['no','Жоқ'],['meds','Дәрі ішеді / дәрігер бақылауында']]},
        {q:'Қай қаладасыз?',k:'city',a:[['Астана','Астана'],['Алматы','Алматы'],['other','Басқа қала']]}],
      qBack:'← Артқа',res:'Сізге ұсынамыз',resWhy:'Неліктен осы?',resCta:'WhatsApp-қа жіберу',resAgain:'Тестті қайта өту',inCart:'Себетке қосылды — төмендегі панельден жіберуге болады.',passed:'Сайттағы тесттен өттім',rec:'Ұсынылғаны',askPD:'Бағасы мен жеткізуін айтасыз ба?',
      resDoc:'Бұл жағдайда алдымен дәрігермен кеңесіңіз. Кеңесшіміз жеке жауап береді — дайын тізім жібермейміз.',resDocCta:'Кеңесшіге жазу',
      why:{sleep:'Кешке тынығуға — магний. Бір банкадан бастауға болады.',beauty:'Шаш пен тырнаққа — кератин. Алдымен біреуін байқап көріңіз.',energy:'Күнделікті рационға — B тобы, мультивитамин, омега-3.',season:'Суық мезгілге — C витамині және D3K2.',kidd:'Балаларға — D3K2 тамшылары.',kidsweet:'Тамшы ішпейтін балаға — витаминді мармелад.',kid1:'Кішкентайларға — тамшы мен шәрбат.'},
      who:{me:'өзіме',kid:'балама',parent:'анама/әкеме',spouse:'жұбайыма'},route:'Маршрут'},
    ru:{ask:'Узнать цену',add:'Добавить',added:'Добавлено ✓',hello:'Сәлеметсіз бе! Хочу получить консультацию',head:'Сәлеметсіз бе! Пишу с сайта. Интересуют:',
      sum:'Сумма',city:'Город',other:'Другой город',post:'Казпочта',courier:'курьер',pay:'Оплата: Kaspi',priceAsk:'Цена — в WhatsApp',set:'Набор',
      bar0:'Есть вопрос? Консультант ответит',bar:(n,s)=>`${n} ${n%10===1&&n%100!==11?'товар':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'товара':'товаров'}${s?' · '+s:''}`,btn0:'Написать',btn:'Отправить',cityPick:'Город?',
      askOne:p=>`Сәлеметсіз бе! Хочу узнать про «${p}». Подскажете цену и доставку?`,more:'Сайт VITAGUM →',
      quiz:[{q:'Для кого ищете?',k:'who',a:[['me','Для себя'],['kid','Для ребёнка'],['parent','Для мамы / папы'],['spouse','Для мужа / жены']]},
        {q:'Главная цель?',k:'goal',a:[['sleep','Спокойный вечер и сон'],['beauty','Волосы, кожа, ногти'],['energy','Бодрость каждый день'],['season','Сезонная поддержка']],kid:[['kidd','Ежедневный витамин'],['kidsweet','Не пьёт капли, просит сладкое'],['season','Сезонная поддержка']]},
        {q:'Возраст?',k:'age',a:[['25','25–34'],['35','35–44'],['45','45+']],kid:[['1','1–3 года'],['4','4–7 лет'],['8','8–14 лет']]},
        {q:'Есть особые условия?',k:'cond',a:[['no','Нет'],['preg','Беременна / кормлю грудью'],['meds','Постоянно принимаю лекарства']],kid:[['no','Нет'],['meds','Принимает лекарства / под наблюдением врача']]},
        {q:'Ваш город?',k:'city',a:[['Астана','Астана'],['Алматы','Алматы'],['other','Другой город']]}],
      qBack:'← Назад',res:'Рекомендуем вам',resWhy:'Почему это?',resCta:'Отправить в WhatsApp',resAgain:'Пройти заново',inCart:'Добавлено в корзину — можно отправить из панели внизу.',passed:'Прошла тест на сайте',rec:'Рекомендовано',askPD:'Подскажете цену и доставку?',
      resDoc:'В этом случае сначала посоветуйтесь с врачом. Консультант ответит лично — готовый список не отправляем.',resDocCta:'Написать консультанту',
      why:{sleep:'Для спокойного вечера — магний. Можно начать с одной банки.',beauty:'Для волос и ногтей — кератин. Сначала попробуйте что-то одно.',energy:'В ежедневный рацион — витамины группы B, мультивитамин, омега-3.',season:'На холодный сезон — витамин C и D3K2.',kidd:'Для детей — капли D3K2.',kidsweet:'Ребёнку, который не пьёт капли, — витаминный мармелад.',kid1:'Малышам — капли и сироп.'},
      who:{me:'для себя',kid:'для ребёнка',parent:'для мамы/папы',spouse:'для мужа/жены'},route:'Маршрут'}
  }[L];

  /* UTM + pixel */
  const q=new URLSearchParams(location.search),u={};
  ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(k=>{if(q.get(k))u[k]=q.get(k)}); if(Object.keys(u).length)ss.set('vs_utm',u);
  const ref=()=>{const x=ss.get('vs_utm');if(!x)return '';const p=[x.utm_source,x.utm_campaign,x.utm_content].filter(Boolean);return p.length?`\n\nref: ${p.join(' / ')}`:''};
  const track=(e,p)=>{try{window.fbq&&window.fbq('track',e,p||{})}catch(err){}};
  if(C.pixelId){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init',C.pixelId);track('PageView')}

  let city=ls.get('vs_city'); const cart=new Set((ls.get('vs_cart')||[]).filter(id=>P.some(p=>p.id===id)));
  const save=()=>ls.set('vs_cart',[...cart]);
  const wa=t=>`https://wa.me/${C.wa[city]||C.wa.other}?text=${encodeURIComponent(t+ref())}`;
  const name=p=>p[L][0];

  /* новогодняя полоса — скрыть после даты */
  $$('[data-until]').forEach(e=>{if(new Date()>new Date(e.dataset.until+'T23:59:59+05:00'))e.remove()});

  /* коллекция */
  const grid=$('#grid');
  if(grid) grid.innerHTML=P.map(p=>`<article class="pc" data-c="${p.cat}">
      <a class="pc-img" href="${pLink(p.id)}">${p.set?`<span class="pc-tag">${T.set}</span>`:''}<img ${pic(p.img,'(max-width:640px) 46vw, (max-width:1020px) 31vw, 290px')} alt="${name(p)}"></a>
      <div class="pc-b"><small>${p.brand}</small><h3><a href="${pLink(p.id)}">${name(p)}</a></h3><p>${p[L][1]}</p>
        <div class="pc-f">${p.price?`<b>${fmt(p.price)}</b>`:`<em>${T.priceAsk}</em>`}
          ${p.link?`<a class="add" href="${C.vitagum}" target="_blank" rel="noopener">${T.more}</a>`
            :p.price?`<button type="button" class="add" data-add="${p.id}">${T.add}</button>`:`<a class="add" data-ask="${p.id}" href="#" target="_blank" rel="noopener">${T.ask}</a>`}</div></div></article>`).join('');
  const tab=c=>{$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===c)));$$('.pc[data-c]').forEach(e=>e.hidden=!(c==='all'||e.dataset.c===c));if(window.ScrollTrigger)ScrollTrigger.refresh()};

  /* магазины */
  const st=$('#stores-l'); if(st) st.innerHTML=S.map(s=>`<li><span class="city">${s.city}</span><span class="addr">${s[L]}</span><span class="hrs">${s.hours}</span>
    <a class="gis" href="${s.gis}" target="_blank" rel="noopener"><b>${s.rating}</b><small>★ 2ГИС · ${s.votes}</small></a><a class="rt" href="${s.gis}" target="_blank" rel="noopener">${T.route} →</a></li>`).join('');

  /* город в панели */
  const sel=$('[data-city-sel]');
  if(sel) sel.innerHTML=`<option value="">${T.cityPick}</option>`+[['Астана','Астана'],['Алматы','Алматы'],['other',T.other]].map(([v,n])=>`<option value="${v}">${n}</option>`).join('');

  function msg(){
    const items=P.filter(p=>cart.has(p.id)); if(!items.length) return T.hello;
    const sum=items.reduce((s,p)=>s+(p.price||0),0), post=city==='other'?C.postPrice:0;
    return `${T.head}\n${items.map((p,i)=>`${i+1}. ${name(p)}${p.price?' — '+fmt(p.price):''}`).join('\n')}`
      +(sum?`\n${T.sum}: ${fmt(sum)}${post?` + ${fmt(post)} (${T.post})`:''}`:'')
      +`\n${T.city}: ${city==='other'?T.other:city||'—'}${city?` (${city==='other'?T.post:T.courier})`:''}\n${T.pay}`;
  }
  function render(){
    const items=P.filter(p=>cart.has(p.id)), sum=items.reduce((s,p)=>s+(p.price||0),0);
    $$('[data-bar]').forEach(e=>e.textContent=items.length?T.bar(items.length,sum?fmt(sum):''):T.bar0);
    $$('[data-bar-btn]').forEach(e=>e.textContent=items.length?T.btn:T.btn0);
    $$('[data-order]').forEach(a=>a.href=wa(msg()));
    $$('[data-add]').forEach(b=>{const on=cart.has(b.dataset.add);b.classList.toggle('on',on);b.textContent=on?T.added:T.add});
    $$('[data-ask]').forEach(a=>{const p=P.find(x=>x.id===a.dataset.ask);if(p)a.href=wa(T.askOne(name(p))+' #CARD-'+p.id.toUpperCase())});
    $$('.wa-dyn').forEach(a=>a.href=wa(a.dataset.text||T.hello));
    if(sel) sel.value=city||'';
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-add]'); if(a){const id=a.dataset.add;cart.has(id)?cart.delete(id):(cart.add(id),track('AddToCart',{content_ids:[id]}));save();render();return}
    const tb=e.target.closest('[data-tab]'); if(tb){tab(tb.dataset.tab);return}
    const w=e.target.closest('a[href*="wa.me/"]'); if(w) track(w.hasAttribute('data-order')&&cart.size?'Lead':'Contact');
    const lg=e.target.closest('[data-lang]'); if(lg) ls.set('vs_lang',lg.dataset.lang);
  });
  if(sel) sel.addEventListener('change',()=>{city=sel.value||null;ls.set('vs_city',city);render()});

  /* квиз */
  const QZ=$('#quiz');
  if(QZ){
    const ans={}; let step=0;
    const opts=s=>ans.who==='kid'&&s.kid?s.kid:s.a;
    const pick=()=>{
      if(ans.cond&&ans.cond!=='no') return null;
      if(ans.who==='kid'){ if(ans.age==='1') return ['d3k2','zinc']; if(ans.goal==='kidsweet') return ['vitagum','zinc']; if(ans.goal==='season') return ['imunol','altun-c']; return ['d3k2','vitagum']; }
      return ({sleep:['mg','set-mg'],beauty:['keratin','set-kg'],energy:['set-bm','omega-d3'],season:['altun-c','omega-d3']})[ans.goal]||['mg'];
    };
    function draw(){
      const all=T.quiz;
      if(step<all.length){
        const s=all[step];
        QZ.innerHTML=`<div class="qz-top"><span>${step+1} / ${all.length}</span><i style="--p:${(step+1)/all.length*100}%"></i>${step?`<button type="button" class="qz-back" data-qb>${T.qBack}</button>`:''}</div>
          <h3>${s.q}</h3><div class="qz-a">${opts(s).map(([v,t])=>`<button type="button" data-qa="${s.k}:${v}">${t}</button>`).join('')}</div>`;
        return;
      }
      const ids=pick(); if(ans.city){city=ans.city;ls.set('vs_city',city)}
      const code='#TEST-'+[ans.who,ans.goal,ans.age].join('-').toUpperCase();
      if(!ids){render();QZ.innerHTML=`<h3>${T.res}</h3><p class="qz-doc">${T.resDoc}</p><a class="btn wa" href="${wa(T.hello+' '+code)}" target="_blank" rel="noopener">${T.resDocCta}</a><button type="button" class="qz-again" data-qr>${T.resAgain}</button>`;return}
      const ps=ids.map(id=>P.find(p=>p.id===id));
      ps.forEach(p=>{if(p.price&&!p.link)cart.add(p.id)}); save(); render();
      const whyK=ans.who==='kid'?(ans.age==='1'?'kid1':ans.goal==='kidsweet'?'kidsweet':ans.goal==='season'?'season':'kidd'):ans.goal;
      const ageList=ans.who==='kid'?all[2].kid:all[2].a, age=(ageList.find(x=>x[0]===ans.age)||['',''])[1];
      const text=`${T.hello.split('!')[0]}! ${T.passed}: ${T.who[ans.who]}, ${age}, ${city==='other'?T.other:city}.\n${T.rec}: ${ps.map(name).join(', ')}. ${T.askPD} ${code}`;
      QZ.innerHTML=`<h3>${T.res}</h3><div class="qz-res">${ps.map(p=>`<a class="qr" href="${pLink(p.id)}" style="text-decoration:none"><img ${pic(p.img,'(max-width:640px) 44vw, 260px')} alt=""><b>${name(p)}</b><span>${p.price?fmt(p.price):T.priceAsk}</span></a>`).join('')}</div>
        <p class="qz-why"><b>${T.resWhy}</b> ${T.why[whyK]}</p>
        <div class="qz-cta"><a class="btn wa" href="${wa(text)}" target="_blank" rel="noopener">${T.resCta}</a></div>
        <p class="qz-why" style="margin-top:12px">${ps.some(p=>p.price&&!p.link)?T.inCart:''}</p><button type="button" class="qz-again" data-qr>${T.resAgain}</button>`;
      track('Lead',{content_name:'quiz '+code});
    }
    QZ.addEventListener('click',e=>{
      const b=e.target.closest('[data-qa]'); if(b){const [k,v]=b.dataset.qa.split(':');ans[k]=v;step++;draw();return}
      if(e.target.closest('[data-qb]')){step=Math.max(0,step-1);draw();return}
      if(e.target.closest('[data-qr]')){for(const k in ans)delete ans[k];step=0;draw()}
    });
    draw();
  }

  /* нижняя панель: после первого экрана (на страницах товаров — сразу) */
  const hero=$('.hero');
  const onS=()=>document.body.classList.toggle('past-hero',!hero||scrollY>hero.offsetHeight-60);
  addEventListener('scroll',onS,{passive:true}); onS();
  if(!ls.get('vs_lang'))ls.set('vs_lang',L);
  render();

  /* ===== анимации ===== */
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap||/[?&]noanim/.test(location.search)) return;
  const g=window.gsap, STg=!!window.ScrollTrigger; if(STg){g.registerPlugin(ScrollTrigger);document.documentElement.classList.add('anim')}
  if(hero){
    g.from('.hero h1, .hero .lead, .hero .cta, .hero .cta3',{y:24,opacity:.4,duration:1,stagger:.08,ease:'power3.out'});
    g.from('.hero-p',{y:40,scale:.94,opacity:.3,duration:1.6,ease:'expo.out'});
    g.from('.bk',{scale:.8,opacity:0,duration:1.6,stagger:.12,delay:.3,ease:'expo.out'});
    g.to('.hero-p img',{y:-10,duration:3,ease:'sine.inOut',yoyo:true,repeat:-1});
    if(matchMedia('(hover:hover)').matches) addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
      g.to('.hero-p',{x:x*14,y:y*8,duration:1.4,ease:'power3.out'});$$('.bk').forEach((b,i)=>g.to(b,{x:-x*(26+i*16),y:-y*(16+i*10),duration:1.6,ease:'power3.out'}))});
  }
  if(!STg) return;
  const J=$('#journey');
  if(J){
    const sc=[...J.querySelectorAll('.scene')], n=sc.length, bars=[...J.querySelectorAll('.jprog b')];
    J.style.setProperty('--n',n);
    sc.forEach((s,i)=>g.set(s,{zIndex:n-i,opacity:i?0:1,scale:i?.86:1,filter:i?'blur(6px)':'blur(0px)'}));
    const tl=g.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:J,start:'top top',end:'bottom bottom',scrub:1,
      onUpdate:self=>{const p=self.progress*n;bars.forEach((b,i)=>b.style.setProperty('--p',Math.max(0,Math.min(1,p-i))))}}});
    sc.forEach((s,i)=>{
      tl.fromTo(s.querySelector('.sc-m'),{scale:.94,yPercent:5,rotate:-2},{scale:1.04,yPercent:-4,rotate:1.5,duration:1},i)
        .fromTo(s.querySelector('.sc-num'),{xPercent:6},{xPercent:-6,duration:1},i);
      if(i<n-1) tl.to(s,{scale:1.2,opacity:0,filter:'blur(8px)',duration:.35},i+.65).to(sc[i+1],{scale:1,opacity:1,filter:'blur(0px)',duration:.35},i+.65);
    });
  }
  addEventListener('load',()=>ScrollTrigger.refresh());
  $$('.head, .tr3 > div, .rv, .stores li, .dl > div').forEach(el=>g.from(el,{y:30,opacity:.5,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
})();
