(() => {
  const root=document.documentElement;
  document.addEventListener('keydown',event=>{if(event.key==='Tab')root.style.scrollBehavior='auto';});
  document.addEventListener('pointerdown',()=>{root.style.scrollBehavior='';},{passive:true});
  const theme=document.querySelector('.theme-toggle');
  function syncTheme(){const dark=root.dataset.theme==='dark';theme?.setAttribute('aria-pressed',String(dark));theme?.setAttribute('aria-label',dark?'Ativar tema claro':'Ativar tema escuro');document.querySelector('meta[name="theme-color"]')?.setAttribute('content',getComputedStyle(root).getPropertyValue('--p-bg').trim());}
  syncTheme();
  theme?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('jk-theme',root.dataset.theme);}catch{}syncTheme();});
  document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Intl.DateTimeFormat('pt-BR',{year:'numeric',timeZone:'America/Sao_Paulo'}).format(new Date());});
  const filterGroup=document.querySelector('.filters');
  if(filterGroup){
    filterGroup.hidden=false;
    const buttons=[...filterGroup.querySelectorAll('button')];
    const cards=[...document.querySelectorAll('.project-card')];
    buttons.forEach(button=>button.addEventListener('click',event=>{
      const filter=button.dataset.filter;
      document.querySelector('.projects-section').classList.toggle('is-filtered',filter!=='all');
      buttons.forEach(b=>{const on=b===button;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});
      let count=0;
      cards.forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden)count++;});
      document.querySelector('.project-count').textContent=`${count} ${count===1?'projeto':'projetos'}`;
      if(event.detail>0&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        document.querySelector('.project-grid').animate([{opacity:.45},{opacity:1}],{duration:180,easing:'cubic-bezier(.2,.8,.2,1)'});
      }
    }));
  }
  const nav=document.querySelector('header.nav');
  if(nav){
    const toggle=nav.querySelector('.nav__toggle');
    function navState(){const open=nav.classList.contains('is-open');document.querySelector('main')?.toggleAttribute('inert',open);document.querySelector('footer')?.toggleAttribute('inert',open);toggle?.setAttribute('aria-label',open?'Fechar menu de navegação':'Abrir menu de navegação');}
    new MutationObserver(navState).observe(nav,{attributes:true,attributeFilter:['class']});
    nav.addEventListener('keydown',event=>{
      if(event.key!=='Tab'||!nav.classList.contains('is-open'))return;
      const focusable=[...nav.querySelectorAll('a[href],button')].filter(el=>el.getClientRects().length>0);
      const first=focusable[0],last=focusable.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    });
    nav.addEventListener('click',event=>{const link=event.target.closest('a[href^="#"]');if(!link)return;const target=document.getElementById(link.hash.slice(1));if(target){requestAnimationFrame(()=>{target.setAttribute('tabindex','-1');target.focus({preventScroll:true});});}});
  }
  const oldAnchors={Inicio:'top',Projetos:'projetos',Habilidades:'habilidades',Jornada:'sobre',experiencia:'sobre',Contato:'contato'};
  const target=oldAnchors[decodeURIComponent(location.hash.slice(1))];
  if(target)requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView());
})();
