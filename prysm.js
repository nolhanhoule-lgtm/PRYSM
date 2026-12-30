// PRYSM : identité visuelle (palette, logo, favicon, mouvements)
(()=>{
const logo="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#08090D"/><path d="M32 9L54 50H10Z" fill="#8957FF"/><path d="M32 9L32 50H10Z" fill="#A78BFA"/><path d="M32 29L43 50H21Z" fill="#08090D"/><path d="M40 33L58 27V34L44 41Z" fill="#54C8FF"/></svg>');
const css=document.createElement('style');
css.textContent=`
:root{color-scheme:dark;--bg:#08090D;--card:#10121A;--tx:#F5F5F7;--mu:#9295A3;--line:#ffffff14;--violet:#8957FF;--violet2:#A78BFA;--glace:#54C8FF;--ok:#3DDC97;--alerte:#FFB454;--erreur:#FF5C7A}
body{background:radial-gradient(900px 420px at 50% -160px,#8957FF26,transparent),var(--bg);background-attachment:fixed}
main::before{content:"PRYSM";display:block;height:28px;margin-bottom:14px;padding-left:38px;background:url("${logo}") left center/28px no-repeat;font-weight:800;font-size:15px;line-height:28px;letter-spacing:.34em}
h1{font-weight:700;letter-spacing:-.035em}
.c,.ex,.group{background:var(--card);border-radius:20px;box-shadow:inset 0 1px 0 #ffffff0a,0 8px 24px #0004}
.group>.c{box-shadow:none}
.dark,.reg{background:var(--card);border:0}
button{transition:transform .15s,filter .15s}
button:hover{filter:brightness(1.15)}
button.p,#fab{background:linear-gradient(135deg,var(--ac),color-mix(in srgb,var(--ac) 70%,#4a2bd0));color:#fff}
:focus-visible{outline:2px solid var(--glace);outline-offset:2px}
input,select,textarea{border:1px solid var(--line)}
nav{background:#10121Ad9}
.big{font-weight:200;font-size:88px;letter-spacing:-.04em}
progress{height:6px}
.body .m{fill:#454957;stroke:#08090D}
.body .m.r0{fill:#C4B1FF}.body .m.r1{fill:#8957FF}.body .m.r2{fill:#54C8FF}
.body .m.sel{filter:brightness(1.35) drop-shadow(0 0 4px #A78BFA)}
.leg i:nth-of-type(2){background:#C4B1FF!important}.leg i:nth-of-type(3){background:#8957FF!important}.leg i:nth-of-type(4){background:#54C8FF!important}
.entree>*{animation:entree .35s ease both}
.entree>*:nth-child(3){animation-delay:.05s}.entree>*:nth-child(n+4){animation-delay:.1s}
@keyframes entree{from{opacity:0;transform:translateY(8px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
document.head.append(css);
for(const rel of ['icon','apple-touch-icon']){const l=document.createElement('link');l.rel=rel;l.href=logo;document.head.append(l)}

// Violet par défaut ; les thèmes achetés en boutique restent prioritaires
let vu;
const ancien=render;
render=function(){
  ancien();
  if(S.accent==='#e8380d')document.documentElement.style.setProperty('--ac','#8957FF');
  const app=$('app');
  app.classList.toggle('entree',vu!==tab);vu=tab;
};
render();
})();
