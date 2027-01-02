/* En-tête des pages publiques de français et de latin, collège Jean Rostand. */
(() => {
  'use strict';
  const script = document.currentScript;
  const mode = script.dataset.page;
  const home = mode === 'accueil';
  const frame = window.self !== window.top;
  const params = new URLSearchParams(location.search);
  const fromPortal = /^https:\/\/(?:sites\.google\.com|(?:[a-z0-9-]+\.)*(?:gstatic\.com|googleusercontent\.com))(?:\/|$)/;
  const google = fromPortal.test(document.referrer) || Array.from(location.ancestorOrigins || []).some(x => fromPortal.test(x));
  // Les formulaires intégrés gardent la barre de leur espace et leur propre session.
  if (!home && (params.has('espace') || params.has('module') || params.has('apercu') ||
      /^#(?:essai|espace)=/.test(location.hash) || document.body.classList.contains('readonly') ||
      frame && (!google || mode === 'archives'))) return;
  const base = new URL('../', script.src);
  const stamp = 'Le site de français/latin de M. Weens';
  const orb = document.createElement('button');
  orb.type = 'button';
  orb.className = 'mw-screen';
  const screenStyle = `
    .mw-screen{box-sizing:border-box;cursor:pointer;flex:none;width:44px;height:44px;display:inline-grid;place-items:center;
      padding:0;background:#ffffff0b;border:1px solid #e6bb76a8;color:#ffe1a0;box-shadow:none;border-radius:12px;transition:background .15s}
    .mw-screen:hover,.mw-screen[aria-pressed=true]{background:#ffe5a0;color:#511922}
    .mw-screen:focus-visible{outline:3px solid white;outline-offset:3px}
    .mw-screen svg{display:block;width:22px;height:22px;pointer-events:none}
  `;
  let root, host;
  const applyStyle = rules => {
    const css = document.createElement('style');
    css.textContent = rules;
    document.head.append(css);
  };
  if (home) {
    const bar = document.querySelector('.topbar .wrap.nav');
    if (!bar || bar.querySelector('.mw-screen')) return;
    applyStyle(screenStyle + `
      .topbar .wrap.nav{width:calc(100% - clamp(24px,4vw,86px));max-width:1640px}
      .topbar .navlinks a{white-space:nowrap}
      .topbar .brand{flex-shrink:0}
      .topbar .mw-screen{order:3}
      @media(min-width:1021px) and (max-width:1540px) {
        .topbar .wrap.nav{display:grid;grid-template-columns:1fr auto 44px;gap:3px 14px;padding-top:10px}
        .topbar .acces-espaces{grid-area:1/2}
        .topbar .mw-screen{grid-area:1/3}
        .topbar .navlinks{grid-area:2/1/3/-1;justify-content:center;gap:clamp(20px,3vw,48px)}
        .topbar .navlinks a{padding:10px 0 14px}
        .topbar .navlinks a:after{bottom:6px}
      }
      @media(min-width:771px) and (max-width:960px){.topbar .brand-text small{display:none}.topbar .acces-espaces a{padding:9px 10px}}
      @media(max-width:770px) {
        .topbar .wrap.nav{grid-template-columns:minmax(0,1fr) 44px 44px}
        .topbar .menu{grid-area:1/2;padding:0}
        .topbar .mw-screen{grid-area:1/3}
        .topbar .brand-mark{width:38px;height:38px}
      }
      @media(max-width:375px){.topbar .brand-text small{display:none}.topbar .brand-text strong{font-size:1.04rem}}
      @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}
      :is(#classes,#outils,#projets,#accueil){scroll-margin-top:var(--mw-offset,112px)}
      html[data-mw-wide] .wrap:not(.nav){width:calc(100% - clamp(28px,6vw,120px));max-width:1660px}
    `);
    // Google Sites conserve sa propre position de défilement dans le cadre long.
    // L’ancre active ouvre alors sa rubrique juste sous le menu, sans masquer les autres.
    if (frame) applyStyle(`
      main{display:flex;flex-direction:column}
      main>section:target{order:-2}
      main>section:target ~ section{order:-1}
    `);
    bar.append(orb);
    const height = () => document.documentElement.style.setProperty('--mw-offset', (bar.offsetHeight+2)+'px');
    height();
    if (window.ResizeObserver) new ResizeObserver(height).observe(bar);
    root = bar;
  } else {
    if (document.querySelector('licques-entete')) return;
    host = document.createElement('licques-entete');
    root = host.attachShadow({mode:'open'});
    root.innerHTML = `
     <style>
       :host{display:block;position:relative;z-index:5;isolation:isolate;width:100%;margin:0;padding:0;flex:none;color:#fffaf0;text-align:left;
             font:16px/1.35 system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:normal;text-transform:none}
       *{box-sizing:border-box}
       a,button{font:inherit;color:inherit;text-decoration:none}
       a:focus-visible,button:focus-visible{outline:3px solid #ffe6a4;outline-offset:3px}
       .row{background:linear-gradient(112deg,#45141d,#6e2331 57%,#461420);border-bottom:2px solid #daa749}
       .bar{position:relative;z-index:2;display:flex;align-items:center;width:calc(100% - clamp(24px,4vw,86px));max-width:1640px;min-height:62px;margin:auto;gap:20px;justify-content:space-between}
       .logo{color:#ffdc89;display:grid;place-items:center;border:1.5px solid #ebc384;border-radius:100%;width:41px;height:41px;font:bold 21px Georgia,serif}
       nav{display:flex;align-items:center;gap:clamp(18px,2.4vw,46px)}
       nav a{position:relative;display:block;padding:18px 0;font-weight:700;font-size:15px;white-space:nowrap}
       nav a:after{content:'';position:absolute;inset:auto 0 6px;height:3px;border-radius:9px;background:#ffe09a;transform:scaleX(0);transition:transform .18s}
       nav a:is(:hover,:focus-visible,[aria-current]):after{transform:scaleX(1)}
       .menu{cursor:pointer;display:none;background:none;border:0;align-items:center;gap:9px;min-height:44px;padding:0 6px;font-weight:700}
       .cover{position:relative;isolation:isolate;display:flex;align-items:center;overflow:hidden;background:#08263b;min-height:clamp(144px,13.4vw,225px);border-bottom:3px solid #d5ab59}
       .cover img{position:absolute;inset:0 0 0 auto;width:70%;height:100%;object-fit:cover;object-position:50% 50%;z-index:-3}
       .cover:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#08263b 0%,#08263b 30%,#08263be8 37%,#08263b44 57%,transparent 73%),linear-gradient(0deg,#08263b52,transparent 52%)}
       .copy{display:grid;width:min(1440px,91%);margin:0 auto;padding:20px 0 22px;justify-items:start}
       .school{display:flex;gap:12px;align-items:center;color:#ffdc8c;font:750 clamp(10px,.87vw,14px)/1.3 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}
       .school:before{content:'';height:2px;width:33px;background:currentColor}
       .title{display:block;font:700 clamp(26px,3.15vw,52px)/1.05 Georgia,'Times New Roman',serif;letter-spacing:-.025em;margin-top:11px;color:#fffcf0;text-shadow:0 2px 6px #041e30b0}
       .title em{display:block;font-weight:500;color:#ffe2a4}
       @media(max-width:1020px) {
        .bar{min-height:57px;gap:12px}
        .menu{display:flex;margin-right:auto}
        nav{display:none;position:absolute;top:100%;left:-10px;right:-10px;background:#501824;padding:8px 20px 12px;max-height:70dvh;overflow:auto;border:1px solid #d5ab5977;border-radius:0 0 14px 14px;box-shadow:0 12px 19px #16090440}
        nav.open{display:block}nav a{padding:12px 2px}nav a:after{bottom:3px}
       }
       @media(max-width:720px){
        .cover img{width:100%;object-position:61% 49%}
        .cover{min-height:156px;align-items:flex-end}
        .cover:before{background:linear-gradient(90deg,#062036e8,#06203688 50%,transparent 90%),linear-gradient(0deg,#08263be6,transparent 78%)}
        .title{font-size:clamp(21px,5.6vw,32px);line-height:1.08;margin-top:7px}
        .school{font-size:10px;letter-spacing:.07em;gap:7px}.school:before{width:18px}
        .copy{padding:17px 0}
       }
       @media(max-height:560px){.cover{min-height:92px}.title{font-size:23px;margin-top:5px}.copy{padding:12px 0}}
       @media print{:host{display:none!important}}
       ${screenStyle}
     </style>
     <div class="row"><div class="bar">
       <a class="logo" href="${base.href}" aria-label="Retour au site de M. Weens">W</a>
       <button class="menu" type="button" aria-controls="sections" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg> Menu
       </button>
       <nav aria-label="Navigation principale" id="sections">
        <a href="${base.href}#accueil">Accueil</a>
        <a href="${base.href}#classes">Français &amp; Latin</a>
        <a href="${base.href}#outils">Outils interactifs</a>
        <a href="${base.href}#projets">Voyages et Projets</a>
        <a href="/Courgettes-d-or/">Courgettes d’or</a>
        <a href="/Messages/">Messages</a>
       </nav>
     </div></div>
     <a class="cover" href="${base.href}" aria-label="${stamp} · Accueil">
       <img alt="" width="1672" height="941" src="${new URL('assets/college-licques.webp',base)}" fetchpriority="high">
       <span class="copy">
        <span class="school">Collège Jean Rostand · Licques</span>
        <span class="title">Le site de français/latin <em>de M. Weens</em></span>
       </span>
     </a>`;
    root.querySelector('.bar').append(orb);
    const menu = root.querySelector('.menu'), nav = root.querySelector('nav');
    const toggle = open => {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded',String(open));
    };
    menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
    nav.addEventListener('click',()=>toggle(false));
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))toggle(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
    const route = location.pathname.split('/')[1];
    const current = route==='Messages'?5:route==='Courgettes-d-or'?4:/^Nos-/.test(route)?3:
                    /^(Calendrier|Dictees-dominicales|Orientation)$/.test(route)?2:1;
    nav.children[current].setAttribute('aria-current',current>3?'page':'location');
    script.before(host);
    if (mode === 'classe') applyStyle('licques-entete ~ header:first-of-type{display:none!important}');
    if (mode === 'outil') applyStyle('licques-entete ~ .top{display:none!important}');
    if (mode === 'cadre') applyStyle('body{display:flex;flex-direction:column}body>iframe,body>#archives{flex:1;min-height:0;height:auto}');
    if (mode === 'pause') applyStyle('body{padding:0;grid-template-rows:auto 1fr}main{margin:4rem auto;width:min(calc(100% - 32px),40rem)}');
    if (mode === 'monstres') applyStyle('body>.course-brand{display:none}');
  }
  const doc = document.documentElement;
  const active = () => document.fullscreenElement || document.webkitFullscreenElement;
  const native = doc.requestFullscreen || doc.webkitRequestFullscreen;
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  const allowed = () => (document.fullscreenEnabled ?? document.webkitFullscreenEnabled) !== false && !!native;
  const sync = () => {
    const full = !!active() || doc.dataset.mwWide === 'local';
    const name = full ? 'Quitter le plein écran' : 'Plein écran';
    orb.title = name;
    orb.setAttribute('aria-label',name);
    orb.setAttribute('aria-pressed',String(full));
    orb.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+
      (full?'M8 3v5H3m13-5v5h5M8 21v-5H3m13 5v-5h5':'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5')+'"/></svg>';
    if (active()) doc.dataset.mwWide='native';
    else if(doc.dataset.mwWide==='native') delete doc.dataset.mwWide;
  };
  const help = document.createElement('div');
  help.setAttribute('role','status');
  help.style.cssText='position:absolute;z-index:1999;right:10px;top:calc(100% + 5px);max-width:calc(100% - 20px);width:335px;box-sizing:border-box;border-radius:12px;background:#fffaef;border:1px solid #d5ad68;box-shadow:0 6px 26px #0e162a4a;padding:15px 18px;font:500 15px/1.45 system-ui;color:#172e42;text-align:left';
  help.hidden=true;
  orb.after(help);
  const closeHelp = () => {help.hidden=true};
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(help)&&!e.composedPath().includes(orb))closeHelp()});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(!help.hidden){closeHelp();orb.focus()}
    if(doc.dataset.mwWide==='local'){delete doc.dataset.mwWide;sync()}
  });
  const alternate = () => {
    if (frame) {
      // Un geste explicite ouvre la page d’origine sans modifier le contenu du cadre.
      const link = document.createElement('a');
      link.href=location.href;
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.style.cssText='display:block;color:#fffbef;background:#6c2330;border-radius:8px;text-align:center;padding:11px 9px;margin-top:12px;font-weight:bold;text-decoration:none';
      link.textContent='Ouvrir sans les bandes';
      link.addEventListener('click',e=>{if(e.isTrusted)closeHelp()});
      window.addEventListener('blur',closeHelp,{once:true});
      help.replaceChildren('Dans le nouvel onglet, appuie de nouveau sur le bouton plein écran. Si rien ne s’ouvre, utilise le lien ci-dessous.',link);
      help.hidden=false;
      link.focus({preventScroll:true});
      link.click();
    } else {
      doc.dataset.mwWide='local';
      sync();
      help.textContent='La page occupe toute la fenêtre. Le navigateur a conservé ses barres de navigation.';
      help.hidden=false;
      setTimeout(closeHelp,4100);
    }
  };
  orb.addEventListener('click',async()=>{
    if(!help.hidden&&frame){closeHelp();return}
    closeHelp();
    if(active()){
      try { await exit.call(document); } catch {sync()}
      return;
    }
    if(doc.dataset.mwWide==='local'){delete doc.dataset.mwWide;sync();return}
    if(!allowed()){alternate();return}
    try { await native.call(doc); sync() } catch { alternate() }
  });
  document.addEventListener('fullscreenchange',sync);
  document.addEventListener('webkitfullscreenchange',sync);
  sync();
})();