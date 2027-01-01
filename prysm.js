// PRYSM : identité visuelle (palette, logo, favicon, mouvements)
(()=>{
const logo="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%226%204%20292%2058%22%20role%3D%22img%22%20aria-label%3D%22PRYSM%22%3E%3Cpath%20fill%3D%22%238B5CF6%22%20d%3D%22M10%208H20V49L10%2058Z%22/%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M23%208H43L55%2020V32L43%2044H23V34H39L45%2028V24L39%2018H23Z%22/%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%225.5%22%20stroke-linejoin%3D%22miter%22%20stroke-linecap%3D%22butt%22%3E%3Cpath%20transform%3D%22translate%2880%2013%29%22%20d%3D%22M0%2040V0H18L26%208V14L18%2022H0%22/%3E%3Cpath%20transform%3D%22translate%28123%2013%29%22%20d%3D%22M0%2040V0H18L26%208V14L18%2022H0M13%2022L26%2040%22/%3E%3Cpath%20transform%3D%22translate%28166%2013%29%22%20d%3D%22M0%200L14%2018L28%200M14%2018V40%22/%3E%3Cpath%20transform%3D%22translate%28211%2013%29%22%20d%3D%22M26%200H8L0%208V12L8%2020H18L26%2028V32L18%2040H0%22/%3E%3Cpath%20transform%3D%22translate%28254%2013%29%22%20d%3D%22M0%2040V0L15%2020L30%200V40%22/%3E%3C/g%3E%3C/svg%3E";
const css=document.createElement('style');
css.textContent=`
:root{color-scheme:dark;--bg:#08090D;--card:#10121A;--tx:#F5F5F7;--mu:#9295A3;--line:#ffffff14;--violet:#8957FF;--violet2:#A78BFA;--glace:#54C8FF;--ok:#3DDC97;--alerte:#FFB454;--erreur:#FF5C7A}
body{background:radial-gradient(900px 420px at 50% -160px,#8957FF26,transparent),var(--bg);background-attachment:fixed}
main::before{content:"";display:block;height:30px;margin-bottom:18px;background:url("${logo}") left center/contain no-repeat}") left center/28px no-repeat;font-weight:800;font-size:15px;line-height:28px;letter-spacing:.34em}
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
for(const [rel,href] of [['icon',"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%20role%3D%22img%22%20aria-label%3D%22PRYSM%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2214%22%20fill%3D%22%23080808%22/%3E%3Cg%20transform%3D%22translate%2832%2032%29%20scale%28.72%29%20translate%28-32.5%20-33%29%22%3E%3Cpath%20fill%3D%22%238B5CF6%22%20d%3D%22M10%208H20V49L10%2058Z%22/%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M23%208H43L55%2020V32L43%2044H23V34H39L45%2028V24L39%2018H23Z%22/%3E%3C/g%3E%3C/svg%3E"],['apple-touch-icon',"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAAFFUlEQVR4nOzdz0ukdRzA8c/kDI5XEzrZKbsInQIhERwFnQ6JB00IwmtdonOHbgvRP1AIESxpwUROSmmgQ+luQmAINpVMOIPzQ6eV1p3arV13t33YuexhP5eZ7/M83++X9+s4R3nz+Tqf52G+yXQ6LcDTPCOAgjigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqIgDKuKAijigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqIgDKuKAijigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqIgDKuKAijigSooFXnhu8vlnX5aO3GiVDmtfPfnJ4ODg4uKixGHnMfFFwobfIX31pSuvvPi2dOTX+jef77355Cejo6NbW1sSh8vLy9nZ2UKhIF7gWDEplUrl8/mJiQnxAnEY5lMfxGGeN30QRyj86IM4wuJBH8QRItf7II5wOd0HcYTO3T6IIwrtPrLZrDiFOCIS9JHL5dzqgziik0wm3eqDOCLlVh/EETWH+iCOGLjSB3HEw4k+iCM29vdBHHGyvA/iiJnNfVjxDqlZFxcXu7u7Eqbh4eH+/n4xJOhjdXV1YWFhbW1NbOJhHMVicWpqSsI0NDRUKBQGBgbEnOXl5fn5+c3NTbEGx0onSqVS8CDt/PxczLHwfCGODrX7aDabYo5tfRBH59p9nJ6eijnt/z8s6YM4unJ8fBz0Ua/XxajJyUmxAHF0q1KpZDIZ433YgDgMqFarXvZBHGa0+zg5ORGPEIcx/vVBHCY1Gg2f+iAOw9p9lMtlcR9xmBf0EXy/rdVq4jjiCMXZ2dnBwYE4jjigIg6oiAMq4oCKOKAiDqiIAyoP3yG1wcjIiCXvZHSDOMwLytjY2Ojr6xPHcawYNjY25kcZwuQwKyhjfX29t7dXvMDkMCZ42OZTGcLkMCUoI5/Pp1Ip8QiTw4BsNutfGcLk6F5QRi6XSyY9/EsSR1fCKKPZbC4tLYkFOFY6NzMzE0YZ4+PjpVJJLMDk6FBQxsrKSk9Pj5jTLqNSqYgdmBydmJub874M8XJyxHjHW8csLEM4VmxgZxlCHLGztgwhjnjZXIYQR4wsL0OIIy72lyHEEQsnyhDiiJ4rZQhLsIjV63VXyhAmR5SCMjKZTLVaFUcQR0ScK0OIIxouliHEEQFHyxDiCJu7ZQhxhMrpMoQ4wuN6GUIcIfGgDCGOMPhRhhCHcd6UIcRhlk9liJdxHB4eTk9PSxyOjo7M3t0ULw/jaLVaOzs7gq7xVBYq4oCKOKAiDqiIAyrigIo4oCIOqOxYgiUS0qm//vHhNjU7ub0h/bH00XeH7wvC4XAc3x68t/fHx4LQOBnHw/8ffL3/7s+VZUGY3Ivj3v07X+wtlprbgpA5Fsftu+dXr73euOn8rZxOcCmOW3fqn/zw2s3bFUEknImjeev3q9fmWv82BFFxI47yjevL19+4e/9vQYQciOOXWv7Ln9568PCeIFq2x7Ff/iy//44gDlbHsV384PvfPhTExNI4WHPZwMY4WHNZwro4/rtsfbozy5rLBnbFEay5gmXGn60jgQUsioM1l21siYM1l4V6bLi5LiGJ7eIV1ly2SaTTaQGehheMoSIOqIgDKuKAijigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqIgDKuKAijigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqIgDKuKAijigIg6oiAMq4oCKOKAiDqiIAyrigIo4oCIOqB4BAAD//0zPzmUAAAAGSURBVAMAxwLzE+VTmh8AAAAASUVORK5CYII="]]){const l=document.createElement('link');l.rel=rel;l.href=href;document.head.append(l)}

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
