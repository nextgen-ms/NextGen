/* رسومات SVG متحركة للأقسام والمواد */
const $=s=>document.querySelector(s),P=new URLSearchParams(location.search),pg=document.body.dataset.p;
const svg=p=>`<svg class="i" viewBox="0 0 24 24"><path d="${p}"/></svg>`;
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const dl=i=>` style="animation-delay:-${(i*.9).toFixed(1)}s"`,R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const gl=a=>a.map(([t,x,y],i)=>`<text class="g a" x="${x}" y="${y}"${dl(i)}>${t}</text>`).join("");
/* ---- رسومات الأقسام (SVG متحرك) ---- */
const SC={
cs:()=>`<rect class="k" x="150" y="38" width="300" height="146" rx="14"/><circle class="f2" cx="172" cy="58" r="4.5"/><circle class="f1" cx="188" cy="58" r="4.5"/><path class="s2 c" d="M174 92h90M174 114h150M192 136h110M174 158h70"/>`+gl([["{ }",60,78],["&lt;/&gt;",470,70],["01",500,186],["λ",92,176],["#",420,34]]),
is:()=>R(3,i=>{const x=110+i*190;return`<g class="a"${dl(i)}><path class="s1" d="M${x-46} 70v64c0 14 20 22 46 22s46-8 46-22V70"/><ellipse class="s1" cx="${x}" cy="70" rx="46" ry="16"/><path class="s1" d="M${x-46} 102c0 14 20 22 46 22s46-8 46-22"/></g>`})+`<path class="s2 c" d="M160 112h84M350 112h84"/>`,
it:()=>{const n=[[100,50],[100,175],[500,50],[500,175],[300,26],[300,196]];return n.map(([x,y])=>`<path class="s2 c" d="M300 110L${x} ${y}"/>`).join("")+n.map(([x,y],i)=>`<circle class="f1 b" cx="${x}" cy="${y}" r="11"${dl(i)}/>`).join("")+`<circle class="f2 b" cx="300" cy="110" r="20"/>`},
se:()=>`<path class="s1" d="M50 150H550"/><path class="s2 c" d="M150 150C190 150 190 66 240 66H400C450 66 450 150 490 150"/>`+[50,150,240,320,400,490,550].map((x,i)=>`<circle class="f${i%2+1} b" cx="${x}" cy="${x>150&&x<490?66:150}" r="9"${dl(i)}/>`).join("")+`<text class="g a" x="250" y="40">git</text>`,
ai:()=>{const L=[[110,3],[230,5],[370,5],[490,2]].map(([x,n])=>Array.from({length:n},(_,j)=>[x,110+(j-(n-1)/2)*38]));let o="";L.forEach((l,k)=>k&&L[k-1].forEach(a=>l.forEach(b=>o+=`<path class="s1" opacity=".3" d="M${a} L${b}"/>`)));L.flat().forEach(([x,y],i)=>o+=`<circle class="${i%3?"f1":"f2"} b" cx="${x}" cy="${y}" r="9"${dl(i)}/>`);return o},
ds:()=>`<path class="s1" d="M80 28V192H540"/>`+R(6,i=>{const h=[60,95,70,125,100,150][i];return`<rect class="f1 d" x="${110+i*62}" y="${192-h}" width="34" height="${h}" rx="6"${dl(i)}/>`})+`<path class="s2 c" d="M127 120L189 90L251 105L313 60L375 78L437 30"/>`,
cy:()=>`<circle class="s2 b" cx="300" cy="110" r="100" opacity=".35"/><circle class="s1 b" cx="300" cy="110" r="130" opacity=".25" style="animation-delay:-1.5s"/><g class="a"><path class="s1" d="M300 28l78 26v54c0 42-32 66-78 80-46-14-78-38-78-80V54z"/><rect class="k" x="278" y="104" width="44" height="36" rx="7"/><path class="s2" d="M286 104v-12a14 14 0 0128 0v12"/></g>`+gl([["0x1F",70,60],["&gt;_",480,176]]),
ce:()=>`<rect class="k" x="230" y="62" width="140" height="96" rx="12"/><text class="t" x="300" y="122">CPU</text>`+R(5,i=>`<path class="s1" d="M${250+i*25} 62v-22M${250+i*25} 158v22"/>`)+`<path class="s2 c" d="M230 90H120V50M230 130H80M370 90H480V50M370 130H520"/><circle class="f2 b" cx="120" cy="50" r="7"/><circle class="f2 b" cx="480" cy="50" r="7" style="animation-delay:-1s"/>`,
wm:()=>`<rect class="k" x="100" y="36" width="300" height="150" rx="14"/><path class="s1" d="M100 66H400"/><circle class="f2" cx="120" cy="51" r="4.5"/><circle class="f1" cx="136" cy="51" r="4.5"/><path class="s2 c" d="M124 96h120M124 118h170M144 140h100"/>`+gl([["&lt;/&gt;",330,170]]),
ma:()=>`<path class="s1" d="M60 110H540M300 28V192"/><path class="s2 c" d="M60 110Q105 16 150 110T240 110T330 110T420 110T510 110"/>`+gl([["∑",70,60],["π",470,70],["∫",120,184],["√",500,180]])};
const scene=id=>`<svg class="sv" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SC[id]()}</svg>`;
/* ---- غلاف المادة: رسمة فريدة لكل مادة ---- */
const BM=[[/c#/i,"C#"],[/c\+\+/i,"C++"],[/^c programming/i,"C"],[/python/i,"Py"],[/javascript/i,"JS"],[/typescript/i,"TS"],[/^html/i,"HTML"],[/^css/i,"CSS"],[/react native/i,"RN"],[/react/i,"React"],[/vue/i,"Vue"],[/angular/i,"Ng"],[/node/i,"Node"],[/php/i,"PHP"],[/laravel/i,"Lara"],[/kotlin/i,"Kt"],[/flutter/i,"Flutter"],[/^dart/i,"Dart"],[/java/i,"Java"],[/git /i,"Git"],[/linux/i,"Linux"],[/sql|database/i,"DB"],[/spark/i,"Spark"],[/solid/i,"SOLID"],[/internet of/i,"IoT"],[/\bai\b|artificial/i,"AI"],[/api/i,"API"]];
function badge(n){for(const[r,b]of BM)if(r.test(n))return b;const w=n.replace(/ (and|of|for|to|in) /gi," ").split(" ").filter(Boolean);return w.length>1?w.slice(0,3).map(x=>x[0].toUpperCase()).join(""):""}
function cover(d,n){const h=hash(n),b=badge(n);let o=`<svg class="sv" viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
const pts=Array.from({length:5},(_,i)=>[(h>>(i*3))%340+30,(h>>(i*2+1))%110+30]);
o+=`<path class="s1 c" opacity=".4" d="M${pts.join("L")}"/>`+pts.map(([x,y],i)=>`<circle class="${i%2?"f1":"f2"} b" cx="${x}" cy="${y}" r="${4+i%3}"${dl(i)}/>`).join("");
const c=h%3;o+=c==0?`<rect class="s2 r" x="300" y="14" width="64" height="64" rx="10" opacity=".5"/>`:c==1?`<circle class="s2 r" cx="335" cy="46" r="30" stroke-dasharray="6 8" opacity=".6"/>`:`<path class="s2 r" d="M335 12l32 18v36l-32 18-32-18V30z" opacity=".5"/>`;
o+=`<g transform="translate(14 14) scale(1.2)" class="s1" style="opacity:.8"><path class="s1" d="${ic[d.id]}"/></g>`;
o+=b?`<text class="t a" x="200" y="${b.length>4?102:108}" font-size="${b.length>4?34:46}">${b}</text>`:`<g class="a" transform="translate(168 62) scale(2.8)"><path class="s2" d="${ic[d.id]}"/></g>`;
return o+`</svg>`}
