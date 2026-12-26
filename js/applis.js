// Le téléphone et ses six mini-démos, puis le coffre. Se charge après route.js.

/* ===== l'aire des applis ===== */
const store=id=>`https://play.google.com/store/apps/details?id=${id}`;
const APPLIS=[
 ['klaxon','Klaxon','Le code de la route en mode jeu : 300 questions, des niveaux, des vies et un examen blanc.','com.quvntvn.klaxon'],
 ['carlocator','Car Locator','Elle retient toute seule où tu t’es garé, dès que le Bluetooth de la voiture se coupe.','com.quvntvn.carlocator'],
 ['aleau','À l’eau !','Ta douche minutée, étape par étape, sur le téléphone ou sur la montre.','com.aleau.app'],
 ['vertige','Vertige Protocol','Un jeu de chute libre rétro-futuriste, avec une histoire en 40 chapitres.','com.quvntvn.vertigeprotocol'],
 ['citation','Citation du jour','Une citation différente chaque jour, à partager en image. Déjà plus de 1 000 téléchargements.','com.quvntvn.qotd_app'],
 ['promulgo','Promulgo','Ce que vote l’Assemblée, ce que vote ton député, et ce que toi tu en penses.','com.quvntvn.promulgo']
];
APPLIS.forEach(([k,n,d,id],i)=>$(i<3?'#gauche':'#droite').insertAdjacentHTML('beforeend',`<article class="place" data-app="${k}"><span class="ico">${svgIco(k)}</span><h3>${n}</h3><p>${d}</p><div><button class="essai" aria-label="Essayer ${n}">Essayer</button><a href="${store(id)}" target="_blank" rel="noopener">Sur Google Play</a></div></article>`));

const zone=$('#appli');let quitte=null;
const typo=x=>x.replace(/ ([:!?;»])(?=[\s<]|$)/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const pose=(classe,html)=>{zone.innerHTML=`<div class="app ${classe}">${typo(html)}</div>`;return zone.firstChild};
const heure=()=>new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const majHeure=()=>{const h=heure();$('#heure').textContent=h;const e=$('.accueil time');if(e)e.textContent=h};
setInterval(majHeure,10000);

let telVu=true;const veilleT=new IntersectionObserver(e=>{telVu=e[e.length-1].isIntersecting});veilleT.observe($('.tel'));

const DEMO={
 accueil(){
  const j=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  const e=pose('accueil',`<svg viewBox="0 0 294 638" preserveAspectRatio="none" aria-hidden="true"><path d="M0 425c40-34 80-30 120-14s110 6 174-22v40H0z" fill="#5b3a68"/><path d="M133 424h28l150 214H-17z" fill="#1a1e36"/><path d="M144 436h6l1 16h-8zM142 466h10l2 26h-14zM139 512h16l4 44h-24zM133 584h28l6 54h-40z" fill="#f4f5f8" opacity=".85"/></svg><time>${heure()}</time><p>${j}</p><div class="grille">${APPLIS.map(([k,n])=>`<button data-app="${k}"><span class="ico">${svgIco(k)}</span>${n}</button>`).join('')}</div>`);
  $$('button',e).forEach(b=>b.onclick=()=>ouvre(b.dataset.app));
 },

 klaxon(){
  const Q=[
   ['<svg viewBox="0 0 120 120"><rect x="22" y="22" width="76" height="76" rx="9" fill="#fff" transform="rotate(45 60 60)"/><rect x="30" y="30" width="60" height="60" rx="5" fill="#ffc20e" stroke="#15161b" stroke-width="1.5" transform="rotate(45 60 60)"/></svg>','Que veut dire ce panneau ?',['Je dois céder le passage','Je suis sur une route prioritaire','Attention, travaux'],1,'Losange jaune : ce sont les autres qui attendent.'],
   ['<svg viewBox="0 0 170 120"><circle cx="60" cy="60" r="54" fill="#fff"/><circle cx="60" cy="60" r="47" fill="none" stroke="#e1251b" stroke-width="12"/><text x="60" y="75" text-anchor="middle" font-family="Overpass,Arial" font-weight="800" font-size="42" fill="#15161b">130</text><g stroke="#5aa8f0" stroke-width="5" stroke-linecap="round"><path d="M134 40l-6 18M152 40l-6 18M143 70l-6 18M161 70l-6 18"/></g></svg>','Autoroute, il pleut. Hors permis probatoire, je roule à combien au maximum ?',['130 km/h','110 km/h','90 km/h'],1,'130 par temps sec, 110 dès qu’il pleut.'],
   ['<svg viewBox="0 0 200 110"><rect y="82" width="200" height="22" fill="#4a4e59"/><path d="M6 93h22M44 93h22M82 93h22M120 93h22M158 93h22" stroke="#fff" stroke-width="3"/><path d="M12 78c-2-14 2-20 12-22l12-14h26l14 14c10 2 12 8 11 22z" fill="#e1251b"/><path d="M122 78c-2-14 2-20 12-22l12-14h26l14 14c10 2 12 8 11 22z" fill="#5aa8f0"/><g fill="#15161b" stroke="#c7cdd8" stroke-width="3"><circle cx="30" cy="80" r="8"/><circle cx="70" cy="80" r="8"/><circle cx="140" cy="80" r="8"/><circle cx="180" cy="80" r="8"/></g><path d="M92 26h26M92 26l6-6M92 26l6 6M118 26l-6-6M118 26l-6 6" stroke="#ffc20e" stroke-width="4" stroke-linecap="round" fill="none"/></svg>','La distance de sécurité, c’est au moins…',['Une longueur de voiture','10 mètres','2 secondes'],2,'On compte deux secondes après le passage de la voiture de devant.'],
   ['<svg viewBox="0 0 120 120"><path d="M20 50c0-5 4-8 8-8h20l38-22c4-2 8 0 8 5v70c0 5-4 7-8 5L48 78H28c-4 0-8-3-8-8z" fill="#ffc20e"/><path d="M103 44a24 24 0 0 1 0 32" stroke="#ffc20e" stroke-width="7" stroke-linecap="round" fill="none"/></svg>','En ville, de jour, j’ai le droit de klaxonner…',['Seulement en cas de danger immédiat','Pour dire bonjour','Quand le feu passe au vert'],0,'Donc tout à l’heure, sur la route, c’était limite.']];
  let i=0,bon=0,vies=3;
  const pas=()=>{
   if(i>=Q.length){const e=pose('a-klaxon',`<div class="k-fin"><b>${bon}/${Q.length}</b><h4>${bon===Q.length?'Sans faute !':bon>1?'Pas mal du tout.':'On révise et on y retourne.'}</h4><p>La vraie appli a 400 questions et un examen blanc.</p><button class="k-suite" style="padding-inline:28px">Rejouer</button></div>`);$('button',e).onclick=()=>{i=bon=0;vies=3;pas()};if(bon===Q.length)pouet();return}
   const [dessin,q,rep,ok,exp]=Q[i];
   const e=pose('a-klaxon',`<div class="k-haut"><div><i style="width:${i/Q.length*100}%"></i></div><b><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21S3 14.500 3 8.700A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.200C21 14.500 12 21 12 21z"/></svg><span>${vies}</span></b></div><div class="k-dessin">${dessin}</div><h4>${q}</h4><div class="k-rep">${rep.map(r=>`<button>${r}</button>`).join('')}</div><div class="k-exp" role="status"></div>`);
   if(i)e.style.animation='none';
   const b=$$('.k-rep button',e);b.forEach((x,n)=>x.onclick=()=>{
    b.forEach(y=>y.disabled=true);b[ok].classList.add('bon');
    if(n===ok){bon++;note(660,.12,{vol:.12});note(990,.2,{vol:.12,quand:.1});vibre(20)}else{x.classList.add('faux');vies--;note(200,.28,{type:'triangle',vol:.18,vers:120});vibre([40,40,40])}
    $('.k-haut span',e).textContent=vies;$('.k-haut i',e).style.width=(i+1)/Q.length*100+'%';
    $('.k-exp',e).innerHTML=`<span>${typo(exp)}</span><button class="k-suite">Continuer</button>`;$('.k-suite',e).onclick=()=>{i++;pas()};$('.k-suite',e).focus({preventScroll:true})})};
  pas();
 },

 carlocator(){
  const CO=['#aeb6c2','#c9ced6','#8f99a8','#dfe3e8','#7f8a9b','#b9a78f'],lignes=[118,214,310,406],vx=202,vy=214;
  const voiture=(x,y,c,cl='')=>`<g transform="translate(${x} ${y})" class="${cl}"><rect x="-13" y="-25" width="26" height="50" rx="8" fill="${c}"/><rect x="-9.500" y="-13" width="19" height="10" rx="3" fill="#2b3447"/><rect x="-9.500" y="12" width="19" height="6" rx="2.500" fill="#2b3447"/></g>`;
  let parc='';lignes.forEach((y,j)=>{for(let i=0;i<8;i++){const x=22+i*36;parc+=`<path d="M${x-18} ${y-29}v58" stroke="#fff" stroke-width="2.500"/>`;if((x!==vx||y!==vy)&&rnd(i*5+j*17+2)<.8)parc+=voiture(x,y,CO[(i*3+j*5)%6])}parc+=`<path d="M${22+8*36-18} ${y-29}v58" stroke="#fff" stroke-width="2.500"/>`});
  const tour=()=>{
   const e=pose('a-car',`<svg viewBox="0 0 294 638" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><rect width="294" height="638" fill="#c3cad3"/><path d="M0 0h294v72H0zM0 454h294v184H0z" fill="#9cc99a"/>${parc}<path id="c-che" d="M22 262H166V262H${vx}V240" fill="none" stroke="#2a78ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 11" opacity="0"/>${voiture(vx,vy,'#e1251b','moi')}<g id="c-pin"></g><g id="c-moi" opacity="0"><circle r="15" fill="#2a78ff" opacity=".22"/><circle r="7.500" fill="#2a78ff" stroke="#fff" stroke-width="3"/></g></svg><div class="c-haut">Mon Garage</div><div class="c-bas"><small>Bluetooth connecté</small><b>La rouge</b><p>Tu viens d’arriver sur le parking. Coupe le contact et pars tranquille.</p><button>Couper le contact</button></div>`);
   const bas=$('.c-bas',e),st=$('small',bas),p=$('p',bas),b=$('button',bas),moi=$('#c-moi',e),che=$('#c-che',e);
   b.onclick=()=>{
    bas.classList.add('coupe');st.textContent='Bluetooth coupé';p.textContent=`Place enregistrée toute seule à ${heure()}. Plus tard, impossible de retrouver la voiture ?`;b.textContent='Y aller';note(880,.1,{vol:.1});note(620,.16,{vol:.1,quand:.1});vibre(30);
    $('.moi rect',e).setAttribute('fill','#8f99a8');
    $('#c-pin',e).innerHTML=`<g transform="translate(${vx} ${vy-4})"><path class="c-pin" d="M0 0c-8-14-19-22-19-37a19 19 0 0 1 38 0c0 15-11 23-19 37z" fill="#f02a31" stroke="#fff" stroke-width="2.500"/><circle cy="-37" r="7" fill="#fff"/></g>`;
    moi.setAttribute('opacity',1);moi.setAttribute('transform','translate(22 262)');
    b.onclick=()=>{b.disabled=true;p.textContent='Suis le point bleu…';che.setAttribute('opacity',1);const L0=che.getTotalLength(),d0=performance.now();let vif=true;quitte=()=>{vif=false};
     const f=n=>{if(!vif)return;const k=clamp((n-d0)/(calme.matches?1:2600)),q=che.getPointAtLength(L0*k);moi.setAttribute('transform',`translate(${q.x} ${q.y})`);if(k<1)return requestAnimationFrame(f);
      $('.moi rect',e).setAttribute('fill','#e1251b');st.textContent='Bluetooth connecté';bas.classList.remove('coupe');p.textContent='Retrouvée ! Et personne n’a tourné vingt minutes sur le parking.';b.disabled=false;b.textContent='Recommencer';b.onclick=tour;note(523,.12,{vol:.12});note(784,.2,{vol:.12,quand:.12})};requestAnimationFrame(f)}}};
  tour();
 },

 aleau(){
  const E0=[['Corps',90],['Cheveux',80],['Visage',30],['Eau froide',20]],RY=[['Express',.7],['Normal',1],['Détendu',1.4]];let sel=[1,1,1,0],ry=1;
  const mm=s=>`${Math.floor(s/60)}:${String(Math.round(s)%60).padStart(2,'0')}`;
  const menu=()=>{const e=pose('a-eau',`<h4>À l’eau !</h4><p>Qu’est-ce qu’on lave ?</p><div class="ch">${E0.map(([n],i)=>`<button data-e="${i}" aria-pressed="${!!sel[i]}">${n}</button>`).join('')}</div><p>À quel rythme ?</p><div class="ry">${RY.map(([n],i)=>`<button data-r="${i}" aria-pressed="${i===ry}">${n}</button>`).join('')}</div><p class="note" style="margin-top:22px;font-size:17px;color:inherit" role="status"></p><button class="go">C’est parti</button>`);
   const tot=()=>{const s=E0.reduce((a,[,d],i)=>a+(sel[i]?d*RY[ry][1]:0),0);$('.note',e).textContent=s?`Douche de ${mm(s)}`:'Choisis au moins une étape';$('.go',e).disabled=!s;$('.go',e).style.opacity=s?1:.4};tot();
   $$('[data-e]',e).forEach(b=>b.onclick=()=>{const i=b.dataset.e;sel[i]^=1;b.setAttribute('aria-pressed',!!sel[i]);tot()});
   $$('[data-r]',e).forEach(b=>b.onclick=()=>{ry=+b.dataset.r;$$('[data-r]',e).forEach(x=>x.setAttribute('aria-pressed',x===b));tot()});
   $('.go',e).onclick=douche};
  const douche=()=>{
   const pas=E0.filter((_,i)=>sel[i]).map(([n,d])=>[n,d*RY[ry][1]]),tot=pas.reduce((a,p)=>a+p[1],0);
   const e=pose('a-eau',`<div class="goutte"><svg viewBox="0 0 200 270" aria-hidden="true"><defs><clipPath id="cg"><path d="M100 6c46 72 88 128 88 176a88 88 0 0 1-176 0C12 134 54 78 100 6z"/></clipPath><linearGradient id="ev" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5ff0e2"/><stop offset="1" stop-color="#127782"/></linearGradient></defs><path d="M100 6c46 72 88 128 88 176a88 88 0 0 1-176 0C12 134 54 78 100 6z" fill="#0b353b"/><g clip-path="url(#cg)"><path id="vague" fill="url(#ev)"/></g><ellipse cx="54" cy="150" rx="11" ry="27" transform="rotate(18 54 150)" fill="#fff" opacity=".22"/></svg><b></b></div><p class="pas" role="status"></p><p class="note">Temps accéléré pour la démo</p><button class="go">Arrêter l’eau</button>`);
   const v=$('#vague',e),b=$('.goutte b',e),p=$('.pas',e);let s=0,av=performance.now(),vif=true,et=-1;quitte=()=>{vif=false};$('.go',e).onclick=()=>{vif=false;menu()};
   const f=n=>{if(!vif)return;s=Math.min(tot,s+(n-av)/1000*16);av=n;let r=s,i=0;while(i<pas.length-1&&r>=pas[i][1]){r-=pas[i][1];i++}
    if(i!==et){et=i;p.textContent=pas[i][0];if(i){note(740,.12,{vol:.12});note(988,.18,{vol:.12,quand:.12});vibre([50,40,50])}}
    b.textContent=mm(Math.max(0,pas[i][1]-r));const y=262-s/tot*236,w=calme.matches?0:7;let d=`M0 280V${y}`;for(let x=0;x<=200;x+=20)d+=`L${x} ${y+Math.sin(x*.045+n*.004)*w}`;v.setAttribute('d',d+'V280z');
    if(s<tot)return requestAnimationFrame(f);
    b.textContent='';p.textContent='Tout propre !';$('.note',e).textContent=`${mm(tot)} chrono, pas une minute de trop.`;const g0=$('.go',e);g0.textContent='Encore une';for(const [q,k] of[[523,0],[659,.12],[784,.24]])note(q,.2,{vol:.12,quand:k});vibre([60,50,60])};
   requestAnimationFrame(f)};
  menu();
 },

 vertige(){
  const e=pose('a-vertige','<canvas tabindex="0" aria-label="Jeu : déplace le personnage à gauche ou à droite pour éviter les blocs"></canvas><div class="v-score"><b>0 m</b><span>0 pièce</span></div><div class="v-voile"><h4>Jusqu’où oseras-tu tomber ?</h4><p>Glisse à gauche et à droite pour passer entre les blocs. Au clavier : les flèches.</p><button>Sauter</button></div>');
  const c=$('canvas',e),x=c.getContext('2d'),w=294,h=638,r=Math.min(2,devicePixelRatio||1),sc=$('.v-score b',e),sp=$('.v-score span',e),vo=$('.v-voile',e);c.width=w*r;c.height=h*r;x.scale(r,r);
  let vif=true,joue=false,m=0,pi=0,px=.5,but=.5,v=9,portes=[],av=performance.now(),ph=0,touche=0,choc=0,rec=0;try{rec=+localStorage.getItem('vertige-record')||0}catch{}
  quitte=()=>{vif=false};
  const VX=w/2,VY=h*.97,HY=190,pr=(X,Y,z)=>{const k=1/(1+z*.62);return[VX+(X-VX)*k,VY+(Y-VY)*k,k]};
  const quad=(a,b,q,d,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(q[0],q[1]);x.lineTo(d[0],d[1]);x.fill()};
  const debut=()=>{joue=true;m=0;pi=0;v=9;px=but=.5;portes=[];for(let i=0;i<7;i++)portes.push(porte(9+i*5));Object.assign(portes[0],{g:.5,l:.6});Object.assign(portes[1],{l:.5});vo.style.display='none';c.focus({preventScroll:true});note(500,.5,{vol:.08,vers:160})};
  const porte=z=>({z,g:.24+Math.random()*.52,l:Math.max(.27,.42-m*.0006),p:Math.random()<.75});
  const fin=()=>{joue=false;choc=1;const s=Math.floor(m),n=s>rec;if(n){rec=s;try{localStorage.setItem('vertige-record',s)}catch{}}note(150,.4,{type:'square',vol:.09,vers:50});vibre(120);$('h4',vo).textContent=`Aïe. ${s} m de chute`;$('p',vo).textContent=n?'Nouveau record !':`Ton record : ${rec} m`;$('button',vo).textContent='Ressauter';setTimeout(()=>{if(vif)vo.style.display=''},420)};
  $('button',vo).onclick=debut;
  c.onpointermove=q=>{const b=c.getBoundingClientRect();but=clamp((q.clientX-b.left)/b.width,.08,.92)};c.onpointerdown=c.onpointermove;
  c.onkeydown=q=>{if(q.key==='ArrowLeft'||q.key==='ArrowRight'){touche=q.key==='ArrowLeft'?-1:1;q.preventDefault();q.stopPropagation()}};c.onkeyup=()=>{touche=0};
  const homme=(X,Y,a)=>{x.save();x.translate(X,Y);x.rotate((but-px)*1.600);x.lineCap='round';x.strokeStyle='#d98f22';x.lineWidth=7;const b=calme.matches?0:Math.sin(a*9)*4;x.beginPath();x.moveTo(-5,-8);x.lineTo(-11,-28+b);x.moveTo(5,-8);x.lineTo(12,-28-b);x.stroke();x.strokeStyle='#f2b23c';x.beginPath();x.moveTo(-7,9);x.lineTo(-25,4-b);x.moveTo(7,9);x.lineTo(25,4+b);x.stroke();x.fillStyle='#f6bd4b';x.beginPath();x.roundRect(-9,-11,18,25,6);x.fill();x.fillStyle='#fbd27a';x.beginPath();x.arc(0,20,8,0,7);x.fill();x.restore()};
  const f=n=>{if(!vif)return;requestAnimationFrame(f);const dt=Math.min(.04,(n-av)/1000);av=n;if(!telVu)return;const vv=joue?v:calme.matches?0:3;ph+=vv*dt;
   if(joue){m+=v*dt*1.800;v+=dt*.27;if(touche)but=clamp(but+touche*dt*1.500,.08,.92);px+=(but-px)*(1-Math.exp(-dt*11))}
   const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#232a68');q.addColorStop(.6,'#131a4b');q.addColorStop(1,'#0c1033');x.fillStyle=q;x.fillRect(0,0,w,h);
   for(let i=0;i<9;i++){const a=VX-84+i*20,b=34+rnd(i+3)*50;x.fillStyle='#0a0d28';x.fillRect(a,VY-b,18,b+30);x.fillStyle='#e8b85a';for(let j=0;j<6;j++)if(rnd(i*7+j)<.34)x.fillRect(a+3+(j%2)*8,VY-b+6+(j>>1)*13,4,6)}
   for(const cote of[0,w]){const s=cote?-1:1;quad(pr(cote,-300,0),pr(cote,-300,16),pr(cote,h*1.080,16),pr(cote,h*1.080,0),'#0e133a');
    const o=ph%1;for(let z=15;z>=0;z--){const z0=z-o+1,cel=Math.floor(ph)+z;if(z0<.02)continue;const a=pr(cote,-300,z0),b=pr(cote,h*1.080,z0);x.strokeStyle='rgb(58 74 150 / .55)';x.lineWidth=1.200;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();
     for(let u=0;u<9;u++){if(rnd(cel*13+u*5+(cote?99:0))>.62)continue;const y0=-250+u*104,k=z0+.2,l=z0+.72;quad(pr(cote+s*1,y0,k),pr(cote+s*1,y0,l),pr(cote+s*1,y0+58,l),pr(cote+s*1,y0+58,k),rnd(cel+u*3)<.5?'#d9b264':'#8f97bd')}}}
   for(const p of portes)if(joue)p.z-=v*dt*.62;
   for(let i=portes.length-1;i>=0;i--){const p=portes[i],a=(p.g-p.l/2)*w,b=(p.g+p.l/2)*w;if(p.z>20||p.z<-.55)continue;const z=p.z,al=clamp(1.300-z/20);x.globalAlpha=z<0?clamp(1+z*2):al;
    for(const [A,B] of[[-40,a],[b,w+40]]){const T0=HY-24,U=HY+24;quad(pr(A,T0,z),pr(B,T0,z),pr(B,T0,z+.5),pr(A,T0,z+.5),'#8e2a1c');const e0=B===a?B:A;quad(pr(e0,T0,z),pr(e0,T0,z+.5),pr(e0,U,z+.5),pr(e0,U,z),'#a93422');quad(pr(A,T0,z),pr(B,T0,z),pr(B,U,z),pr(A,U,z),'#ff5a36')}
    if(p.p){const [X,Y,k]=pr(p.g*w,HY,z);x.fillStyle='#ffd257';x.beginPath();x.ellipse(X,Y,11*k*Math.abs(Math.cos(n*.005))+2*k,11*k,0,0,7);x.fill()}
    x.globalAlpha=1;
    if(joue&&z<=.04&&!p.vu){p.vu=1;if(Math.abs(px-p.g)>p.l/2-.055){fin();break}if(p.p&&Math.abs(px-p.g)<.12){p.p=false;pi++;note(1180,.1,{vol:.08});note(1570,.12,{vol:.08,quand:.07})}}}
   if(joue&&portes.length&&portes[0].z<-.55){portes.shift();portes.push(porte(portes[portes.length-1].z+Math.max(3.600,5-m*.004)))}
   homme(px*w,HY,n/1000);if(choc>0){x.fillStyle=`rgb(255 90 54 / ${choc*.6})`;x.fillRect(0,0,w,h);choc-=dt*2}
   const s=Math.floor(m)+' m';if(sc.textContent!==s)sc.textContent=s;const P0=pi+(pi>1?' pièces':' pièce');if(sp.textContent!==P0)sp.textContent=P0};
  requestAnimationFrame(f);
 },

 citation(){
  const Q=[['Qui veut voyager loin ménage sa monture.','Jean Racine',1668],['Rien ne sert de courir ; il faut partir à point.','Jean de La Fontaine',1668],['Il faut cultiver notre jardin.','Voltaire',1759],['Le cœur a ses raisons, que la raison ne connaît point.','Blaise Pascal',1670],['Patience et longueur de temps font plus que force ni que rage.','Jean de La Fontaine',1668],['Je pense, donc je suis.','René Descartes',1637],['Aux âmes bien nées, la valeur n’attend point le nombre des années.','Pierre Corneille',1637]];
  let i=0;const carte=()=>`<p>« ${Q[i][0]} »</p><hr>${Q[i][1]}<br>${Q[i][2]}`;
  const e=pose('a-citation',`<i class="bul" style="width:210px;height:210px;right:-60px;top:60px;background:linear-gradient(200deg,#ffa07e,#f0437c)"></i><i class="bul" style="width:290px;height:270px;left:-130px;bottom:-20px;background:linear-gradient(60deg,#3c1590,#a02a92 60%,#ff6a78)"></i><i class="bul" style="width:190px;height:220px;right:-80px;bottom:30px;background:linear-gradient(300deg,#7a2a9a,#ff5a86);animation-delay:-6s"></i><i class="bul" style="width:120px;height:120px;left:-40px;top:150px;background:linear-gradient(120deg,#ffb08e,#ff5f86);animation-delay:-3s"></i><div class="q-verre q-titre">Citation du jour</div><div class="q-verre q-carte" aria-live="polite">${carte()}</div><button class="q-verre">CITATION ALÉATOIRE</button>`);
  e.style.background='linear-gradient(170deg,#ff8f86,#f0487c 55%,#d22d86)';
  $('button',e).onclick=()=>{i=(i+1+Math.floor(Math.random()*(Q.length-1)))%Q.length;const k=$('.q-carte',e),n=k.cloneNode();n.innerHTML=typo(carte());k.replaceWith(n);note(880,.1,{vol:.05})};
 },

 promulgo(){
  const TX=[['Ajouter une heure au dimanche','Le dimanche passe à 25 heures. L’heure en plus est réservée à la sieste.',[331,152,57]],['Reconnaître le goûter comme repas officiel','Pause obligatoire à 16 h, à tout âge, pain au chocolat compris.',[298,201,41]],['Faire durer les vacances jusqu’à ce qu’on soit reposé','La date de retour devient une simple suggestion.',[246,249,45]]],
   CC=['#4a93ff','#ff8a3c','#8b93a5'],NO=['pour','contre','abstention'];let i=0;
  const carte=()=>{const [ti,re,vo]=TX[i],tot=vo.reduce((a,b)=>a+b),R0=70,PE=2*PI*R0;
   const e=pose('a-promulgo',`<span class="p-etq">Texte inventé pour la démo</span><h4>${ti}</h4><p class="t">${re}</p><div class="p-rond"><svg viewBox="0 0 172 172" aria-hidden="true"><circle cx="86" cy="86" r="${R0}" fill="none" stroke="#22262e" stroke-width="23"/>${CC.map((c,k)=>`<circle cx="86" cy="86" r="${R0}" fill="none" stroke="${c}" stroke-width="23" stroke-dasharray="0 ${PE}" stroke-dashoffset="${-vo.slice(0,k).reduce((a,b)=>a+b,0)/tot*PE}"/>`).join('')}</svg><b>Et toi ?</b></div><div class="p-leg">${vo.map((v,k)=>`<div style="--c:${CC[k]}"><b data-v="${v}">–</b><span>${NO[k]}</span></div>`).join('')}</div><div class="p-bas"><div class="p-vote"><button>Pour</button><button>Contre</button><button>Abstention</button></div></div>`);
   if(i)e.style.animation='none';
   $$('.p-vote button',e).forEach((b,k)=>b.onclick=()=>{vibre(20);note([660,440,550][k],.14,{vol:.1});
    $$('circle',e).slice(1).forEach((c,n)=>c.setAttribute('stroke-dasharray',`${Math.max(0,vo[n]/tot*PE-3)} ${PE}`));
    $$('.p-leg b',e).forEach(x=>x.textContent=x.dataset.v);$('.p-rond b',e).innerHTML=vo[0]>vo[1]?'Adopté':'Rejeté';
    $('.t',e).textContent=`Tu as voté comme ${vo[k]} députés imaginaires sur ${tot}.`;
    $('.p-bas',e).innerHTML='<button class="p-suite" style="width:100%">Texte suivant</button>';$('.p-suite',e).onclick=()=>{i=(i+1)%TX.length;carte()}})};
  carte();
 }
};
function ouvre(k){
 quitte?.();quitte=null;DEMO[k]();majHeure();
 $('#ecran').style.color=k==='accueil'||k!=='carlocator'?'#fff':'#14161c';
 $$('.place').forEach(p=>{const o=p.dataset.app===k;p.classList.toggle('on',o);$('.essai',p).textContent=o?'Dans le téléphone':'Essayer'});
}
$$('.place').forEach(p=>$('.essai',p).onclick=()=>{ouvre(p.dataset.app);const r=$('.tel').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+60)$('.tel').scrollIntoView({behavior:calme.matches?'auto':'smooth',block:'center'})});
$('#retour').onclick=()=>ouvre('accueil');
ouvre('accueil');

/* ===== le coffre ===== */
const OBJ=[
 ['Boxe','<path d="M22 60c-9-7-13-20-9-33C17 13 31 6 45 9c13 2 21 12 20 24 7 0 11 6 10 13-1 9-8 14-17 16l-3 8z" fill="#e1251b"/><path d="M45 9c13 2 21 12 20 24-9-1-15 3-17 10-12-5-14-25-3-34z" fill="#ff5c4c"/><path d="M23 58l33 11-5 17c-1 3-4 5-7 4L22 84c-3-1-5-4-4-7z" fill="#fff"/><path d="M20 71l33 10" stroke="#e1251b" stroke-width="4"/>'],
 ['Muscu','<path d="M30 44h40v12H30z" fill="#c7cdd8"/><path d="M30 44h40v4H30z" fill="#f4f6fa"/><rect x="16" y="24" width="15" height="52" rx="6" fill="#262a35"/><rect x="69" y="24" width="15" height="52" rx="6" fill="#262a35"/><rect x="7" y="33" width="11" height="34" rx="5" fill="#454c5f"/><rect x="82" y="33" width="11" height="34" rx="5" fill="#454c5f"/><rect x="2" y="44" width="7" height="12" rx="3" fill="#c7cdd8"/><rect x="91" y="44" width="7" height="12" rx="3" fill="#c7cdd8"/>'],
 ['Jeux vidéo','<path d="M28 28h44c13 0 20 12 23 29 2 13-3 20-10 20-8 0-11-8-18-13H33c-7 5-10 13-18 13-7 0-12-7-10-20 3-17 10-29 23-29z" fill="#f4f6fa"/><path d="M28 28h44c13 0 20 12 23 29-3-9-10-14-20-14H25c-10 0-17 5-20 14 3-17 10-29 23-29z" fill="#fff"/><path d="M27 41h7v-7h7v7h7v7h-7v7h-7v-7h-7z" fill="#262a35"/><circle cx="66" cy="50" r="4.500" fill="#e1251b"/><circle cx="75" cy="42" r="4.500" fill="#0b4ea2"/><circle cx="66" cy="35" r="4.500" fill="#f2b430"/>'],
 ['Podcasts de géopolitique','<circle cx="50" cy="55" r="27" fill="#4a93d8"/><path d="M34 41c7-3 12 1 16 0s4-8 10-8l8 6c-4 6-9 4-10 9s6 7 3 13-9 4-13 0-10-2-12-7-6-7-2-13zM62 66l10-3-7 11z" fill="#6bb45e"/><path d="M16 58V50a34 34 0 0 1 68 0v8" fill="none" stroke="#262a35" stroke-width="8"/><rect x="8" y="50" width="18" height="30" rx="8" fill="#e1251b"/><rect x="74" y="50" width="18" height="30" rx="8" fill="#e1251b"/>'],
 ['Défis de code','<path d="M50 10l38 20v42L50 92 12 72V30z" fill="#0b4ea2"/><path d="M50 10l38 20-38 20-38-20z" fill="#5a9be8"/><path d="M50 50l38-20v42L50 92z" fill="#083a7d"/><path d="M27 52l-7 7 7 15M37 57l7 14-7 0" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 50l-13 25" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>']
];
const cof=$('#coffre'),cc=$('canvas',cof),cg=cc.getContext('2d'),boite=$('#objets'),dit=$('#t-objets'),phrase=dit.textContent;
boite.innerHTML=OBJ.map(([n,s])=>`<button><svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>${n}</button>`).join('');
let hayon=1,butHayon=1,coffreVu=false,cx0=0,cy0=0,cz=1;
function peinsCoffre(){
 const w=cof.clientWidth,h=cof.clientHeight,r=Math.min(2,devicePixelRatio||1);if(cc.width!==(w*r|0)||cc.height!==(h*r|0)){cc.width=w*r;cc.height=h*r}
 const sauve=[W,uW,uG,uH,pos,klax,uX,large],k=clamp(Math.min(h/640,w/560),.62,1.250);g=cg;g.setTransform(r*k,0,0,r*k,0,0);uW=w/k;uH=h/k;uG=uH-Math.max(196,uH*.27,boite.offsetHeight/k+112);pos=0;lumiere(0);pal.haut=nuitFin;pal.mil=[74,122,184];pal.bas=[255,208,160];pal.etoiles=.5;pal.halo=330;hk=clamp(1-(t-klax)/1.500);large=w>=880;
 ciel(.35);relief(.07,60,64,melange(pal.loin,pal.bas,.42),1);relief(.16,46,30,pal.loin,1.700);plan();
 R(0,uG-6,uW,uH-uG+8,pal.sol);for(let i=0;i<12;i++){const x=rnd(i+40)*uW;if(Math.abs(x-uW*(large?.6:.5))<190)continue;g.save();g.translate(x,uG+6);rnd(i)>.5?peuplier(0,110+rnd(i+3)*50):arbre(0,80+rnd(i+6)*50);g.restore()}
 R(0,uG+34,uW,uH-uG,'#4a4e59');R(0,uG+39,uW,3.500,'#eceae2');
 cx0=uW*(large?.62:.52);cy0=uG+76;cz=large?1.620:1.250;g.save();g.translate(cx0,cy0);g.scale(cz,cz);auto(0,{ouvert:hayon,vide:true});g.restore();
 cx0=(cx0-82*cz)*k;cy0=(cy0-62*cz)*k;
 [W,uW,uG,uH,pos,klax,uX,large]=sauve;g=pin;
}
function boucleCoffre(n){if(!coffreVu)return;requestAnimationFrame(boucleCoffre);if(!enVue){const d=clamp((n-dernier)/1000,0,.05);dernier=n;if(!calme.matches)t+=d}hayon+=(butHayon-hayon)*(calme.matches?1:.14);peinsCoffre()}
const veilleC=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!coffreVu){coffreVu=true;requestAnimationFrame(boucleCoffre)}else if(!v)coffreVu=false});veilleC.observe(cof);
const range=$$('button',boite);
range.forEach((b,i)=>b.onclick=()=>{
 const a=b.getBoundingClientRect(),c=cof.getBoundingClientRect();b.style.transform=`translate(${c.left+cx0-a.left-a.width/2}px,${c.top+cy0-a.top-a.height*.458}px) scale(.3)`;b.classList.add('in');b.tabIndex=-1;note(300+i*70,.12,{vol:.12,vers:190});vibre(15);
 const reste=range.filter(x=>!x.classList.contains('in')).length;
 dit.textContent=reste?`Encore ${reste} objet${reste>1?'s':''} à ranger.`:'Tout est rangé. On peut reprendre la route.';
 if(!reste)setTimeout(()=>{butHayon=0;setTimeout(()=>{pouet();klax=t},380);setTimeout(()=>{butHayon=1;range.forEach(x=>{x.classList.remove('in');x.style.transform='';x.tabIndex=0});dit.textContent=phrase},4200)},620)});
