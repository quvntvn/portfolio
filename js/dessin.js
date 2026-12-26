// Outils de dessin partagés par la page d'entrée (index.html) et la version « après l'IA » (apres-ia.html) :
// sons, pinceau, arbres, personnage, vélo et voiture.

/* ===== outils ===== */
const $=(q,e=document)=>e.querySelector(q), $$=(q,e=document)=>[...e.querySelectorAll(q)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t;
const doux=t=>t*t*t*(t*(t*6-15)+10);
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const calme=matchMedia('(prefers-reduced-motion: reduce)');
const PI=Math.PI;

/* ===== sons : seulement après un appui ===== */
let ac=null;
const audio=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{ac=null}return ac};
function note(f,d,{type='sine',vol=.2,quand=0,vers=f}={}){
 const a=audio();if(!a)return;
 const o=a.createOscillator(),v=a.createGain(),q=a.currentTime+quand;
 o.type=type;o.frequency.setValueAtTime(f,q);o.frequency.exponentialRampToValueAtTime(vers,q+d);
 v.gain.setValueAtTime(0,q);v.gain.linearRampToValueAtTime(vol,q+.012);v.gain.setValueAtTime(vol,q+d*.7);v.gain.exponentialRampToValueAtTime(.0008,q+d);
 o.connect(v).connect(a.destination);o.start(q);o.stop(q+d+.02);
}
const pouet=()=>{for(const q of[0,.2])for(const f of[415,523])note(f,q?.34:.13,{type:'sawtooth',vol:.075,quand:q})};
const dring=()=>{for(const q of[0,.1,.2,.3])for(const f of[2150,3240])note(f,.3,{vol:.05,quand:q})};
const vibre=d=>{try{navigator.vibrate?.(d)}catch{}};

/* ===== pinceau : toutes les formes passent par la lumière du moment ===== */
let g, amb=[1,1,1], nuit=0, hk=0, t=0, sol='#86b06a', enVoiture=false;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const css=(c,a=1)=>`rgb(${c[0]|0} ${c[1]|0} ${c[2]|0} / ${a})`;
const melange=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
const cache=new Map();
let filtre=null; // si défini, remplace la palette (la page d'entrée s'en sert pour le rendu en caractères)
const T=(h,a=1)=>{if(filtre)return filtre(h,a);const k=h+a;let v=cache.get(k);if(!v){const c=hex(h);v=css(c.map((x,i)=>x*amb[i]),a);cache.set(k,v)}return v};
const F=(c,a)=>{g.fillStyle=T(c,a)};
const R=(x,y,w,h,c,r)=>{F(c);if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}else g.fillRect(x,y,w,h)};
const E=(x,y,rx,ry,c,a)=>{F(c,a);g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const C=(x,y,r,c,a)=>E(x,y,r,r,c,a);
const P=(c,...p)=>{F(c);g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()};
const L=(c,w,...p)=>{g.strokeStyle=T(c);g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const texte=(s,x,y,z,c,al='center')=>{F(c);g.font=`800 ${z}px Overpass,Arial,sans-serif`;g.textAlign=al;g.fillText(s,x,y)};
const lueur=(x,y,r,c,a)=>{if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,css(c,a));q.addColorStop(1,css(c,0));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const brut=(c,a)=>{g.fillStyle=css(hex(c),a)};
let ombG=0, ombD=1; // le soleil tourne : l'ombre passe d'un côté à l'autre
const ombre=(x,y,w,h,k=.3)=>{if(ombD>0){F('#141c40',.16*ombD);g.fillRect(x+w*(1-k),y,w*k,h)}if(ombG>0){F('#141c40',.16*ombG);g.fillRect(x,y,w*k,h)}};
const fen=(x,y,nx,ny,w,h,gx,gy,s,c='#3f5878')=>{for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
 const X=x+i*gx,Y=y+j*gy;R(X,Y,w,h,c);
 F('#cfe6f2',.35*(1-nuit));g.fillRect(X,Y,w*.45,h);
 if(nuit>0&&rnd(s+i*7.3+j*13.7)<.46+.5*hk){brut('#ffd98a',clamp(nuit*2));g.fillRect(X,Y,w,h)}}};
const vitre=(x,y,w,h,c='#9cc4d8')=>{R(x,y,w,h,c);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();F('#ffffff',.26);for(let i=x-h*.4;i<x+w;i+=96){g.beginPath();g.moveTo(i+h*.5,y);g.lineTo(i+h*.5+26,y);g.lineTo(i+26,y+h);g.lineTo(i,y+h);g.fill()}g.restore();if(nuit>0){brut('#ffdf9c',clamp(nuit*1.6)*.8);g.fillRect(x,y,w,h)}};

/* ===== nature ===== */
const arbre=(x,h,s=0,c=['#4c8f4e','#67ab56'])=>{const v=calme.matches?0:Math.sin(t*1.1+x*.05)*h*.012;
 R(x-h*.035,-h*.42,h*.07,h*.43,'#6d4c38');E(x+v,-h*.64,h*.29,h*.35,c[0]);E(x-h*.17+v,-h*.5,h*.2,h*.21,c[0]);E(x+h*.18+v,-h*.52,h*.19,h*.2,c[0]);
 const d=ombG>.5?1:-1;E(x+d*h*.08+v*1.4,-h*.72,h*.17,h*.2,c[1]);if(s)E(x+v,-h*.88,h*.2,h*.1,'#ffffff')};
const peuplier=(x,h,c=['#3f8450','#5ea35c'])=>{R(x-2.5,-14,5,14,'#6d4c38');E(x,-h*.52,h*.12,h*.5,c[0]);E(x-h*.035,-h*.56,h*.055,h*.38,c[1])};
const sapin=(x,h,s=0)=>{R(x-2.5,-12,5,12,'#5d4334');for(let i=0;i<3;i++){const y=-10-i*h*.27,w=h*(.27-i*.06);P('#2f6b4d',x-w,y,x,y-h*.42,x+w,y);if(s)P('#f7fbff',x-w*.52,y-h*.2,x,y-h*.42,x+w*.52,y-h*.2,x+w*.2,y-h*.16,x,y-h*.22,x-w*.24,y-h*.15)}};
const buisson=(x,r,c='#4c8f4e')=>{F(c);g.beginPath();g.arc(x,0,r,PI,0);g.arc(x+r*.9,0,r*.7,PI,0);g.arc(x-r*.9,0,r*.62,PI,0);g.fill()};
const gens=(x,c,o={})=>{const s=-Math.abs(Math.sin(hk*10+x))*6*hk;g.save();g.translate(x,s+(o.y||0));g.scale(o.k||1,o.k||1);
 R(-4,-11,3.4,11,o.bas||'#2c3550');R(.6,-11,3.4,11,o.bas||'#2c3550');R(-5.500,-24,11,15,c,4.500);
 L(c,3.4,5,-21,9,-21+mix(9,-8,hk));L(c,3.4,-5,-21,-8,-13);C(0,-29,5.300,o.peau||'#e9b48c');
 F(o.chev||'#3b2b23');g.beginPath();g.arc(0,-30,5.500,PI*.95,PI*2.05);g.fill();
 if(o.para){L('#d9dde6',1.500,8,-14,8,-46);F(o.para);g.beginPath();g.arc(8,-42,19,PI,0);g.fill();F('#ffffff',.22);g.beginPath();g.ellipse(8,-42,7,19,0,PI,0);g.fill()}
 g.restore()};
const nuage=(x,y,k,c,a)=>{g.fillStyle=css(c,a);g.beginPath();g.arc(x-42*k,y-19*k,19*k,PI/2,5.1);g.arc(x-10*k,y-29*k,30*k,3.3,5.9);g.arc(x+29*k,y-20*k,23*k,4.1,6.05);g.arc(x+55*k,y-13*k,13*k,4.75,PI/2);g.closePath();g.fill()};

/* ===== le personnage et ses véhicules ===== */
// Quentin de profil : mâchoire carrée, taper qui repousse, dessus emmêlé
const Q={
 peau:new Path2D('M9.4-9.5C10.4-7.400 10.600-5.600 10.300-3.900C10.200-3.200 10.600-2.500 11-1.700L13.700 2.900C14.200 3.800 13.700 4.600 12.800 4.700L11.300 4.900C11.500 5.700 12 6.200 11.900 6.800C11.800 7.200 11.400 7.500 11 7.700C11.600 8 11.800 8.500 11.500 9.100C11.200 9.700 11.400 10.200 11.800 11C12.300 12.400 12.200 14 11.200 15C10.200 15.900 8 15.900 6 15.600L-2.900 14.100C-4.300 13.800-4.900 12.900-5 11.600L-5.200 6L-10 6.500C-12.600-1-12-10-6-14.500C0-18.500 7.500-15.500 9.400-9.500Z'),
 jaw:new Path2D('M-5.100 7L-5 11.600C-4.900 12.900-4.300 13.800-2.900 14.100L6 15.600C8 15.900 10.200 15.900 11.200 15C11.900 14.300 12.200 13.300 12.100 12.300C10.600 13.900 8.200 14.100 6 13.700L-1.700 12.300C-3 12-3.800 11.200-3.900 9.800Z'),
 cote:new Path2D('M9-9C7-8.600 5.600-7.600 5.100-6.200C4.700-4.800 4.100-3.800 3.700-2.600L3.200 2.200C2.600 3 1.500 3 1 2.200L.5-2C-.3-4.600-4.700-4.800-5.500-1.700C-6 .4-5.400 3-5.200 5.200C-5.500 7.600-6.400 9.400-8 11C-10.200 8.400-12.500 1-12.200-5C-12-9.800-9.400-13.800-6-15.200L7-15Z'),
 dessus:new Path2D('M-12.500-7.400C-13.900-10.600-13.200-14-10.800-15.900C-11.300-16.700-12-17.200-12.900-17.400C-11-18.300-9.200-18.200-7.900-17.500C-6.300-19.900-3.100-21.500.2-21.300C-.3-22.200-1-22.800-1.900-23.100C1.400-23.700 4.400-23 6.300-21.300C9.600-21.700 12.800-20 14.200-17.400C15-17.300 15.800-17.500 16.500-18C16.700-15.300 16.100-12.500 14.300-10.300C14.500-9 14.200-7.700 13.500-6.600C12.500-8.200 11.200-9.100 9.700-9.300C9.500-8 8.600-6.900 7.300-6.300C7.100-7.800 6.100-8.800 4.700-9.100C2.100-7.900-1-8-3.600-9.200C-6.400-8.200-9.500-7.500-12.500-7.400Z'),
 meches:[new Path2D('M-9.800-10.200C-8.600-14.800-4.200-18.200 1.300-18.600C-2.100-16.500-4.300-13.600-5-10.400C-6.500-9.900-8.200-9.800-9.800-10.200Z'),new Path2D('M-1.900-10.400C-1.100-15 2.900-19 8.400-19.300C5.300-17.100 3.700-14.100 3.500-10.800C1.800-10.100-.2-10-1.900-10.400Z'),new Path2D('M6.200-10.400C6.200-14.200 9-17.300 13.500-17.200C12-15 11.500-12.700 12-10C10.200-10.900 8.100-11 6.200-10.400Z')]
};
function tete(x,y,k=1){
 g.save();g.translate(x,y);g.scale(k,k);
 F('#efb78e');g.fill(Q.peau);F('#b67a50',.5);g.fill(Q.jaw);
 const q=g.createLinearGradient(0,-10,0,10.500);q.addColorStop(0,T('#745838'));q.addColorStop(.3,T('#7d6040'));q.addColorStop(.62,T('#8a6a47',.62));q.addColorStop(1,T('#8a6a47',0));g.fillStyle=q;g.fill(Q.cote);
 E(-2.400,1,2.700,3.900,'#e6a67b');E(-2.200,1.200,1.400,2.400,'#c98760');
 F('#8c6c44');g.fill(Q.dessus);F('#a98a5a');for(const m of Q.meches)g.fill(m);
 const fil=(c,w,...l)=>{g.strokeStyle=T(c);g.lineWidth=w;g.lineCap='round';for(const [a,b,c1,d,e,f] of l){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c1,d,e,f);g.stroke()}};
 fil('#c6a876',.75,[-7.800,-11.500,-6.500,-15,-2.500,-17],[.3,-11.500,1.300,-15.500,5.300,-18],[8,-11.500,8.300,-14.500,11.200,-16.200],[-4,-20,0,-18.500,4.500,-20.400]);
 fil('#6d5234',.6,[-11,-12.400,-8.500,-15.400,-5.200,-15.800],[-6,-18.400,-3.500,-13.800,.6,-14.800],[2.500,-20.600,2.600,-16,7.200,-14.600],[9.400,-19.600,7.800,-15.200,12.900,-12.600]);
 fil('#8c6c44',.75,[4,-22,5,-24.500,7.800,-25.200],[10.500,-19.800,12.600,-22,12.200,-23.600],[-6.500,-19,-8.500,-20.200,-9,-22],[14.500,-14,17,-14,18,-12.500]);
 g.strokeStyle=T('#6f5334');g.lineWidth=1.700;g.beginPath();g.moveTo(5.300,-4.300);g.quadraticCurveTo(7.500,-5.800,9.800,-4.700);g.stroke();
 E(8,-1.700,1.800,1.350,'#ffffff');E(8.700,-1.700,1.050,1.300,'#2c2a33');
 g.strokeStyle=T('#94503f');g.lineWidth=1.050;g.beginPath();g.moveTo(11.100,7.800);g.quadraticCurveTo(8.800,9.300,6.900,7.200);g.stroke();
 g.restore()}
// le cou part des trapèzes et passe derrière la mâchoire
const cou=(...p)=>{const q=g.createLinearGradient(p[0]-3,0,p[10]+1,0);q.addColorStop(0,T('#efb78e'));q.addColorStop(.42,T('#efb78e'));q.addColorStop(.7,T('#d79a70'));q.addColorStop(1,T('#b5734a'));g.fillStyle=q;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.lineTo(p[6],p[7]);g.quadraticCurveTo(p[8],p[9],p[10],p[11]);g.fill()};
const chaine=(z,...p)=>{for(const [c,w,d] of[['#b98325',3.200,[]],['#f7d777',2,[1.900,1.300]]]){g.strokeStyle=T(c);g.lineWidth=w*z;g.lineCap='butt';g.setLineDash(d.map(v=>v*z));g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()}g.setLineDash([])};
let flou=0;
const roue=(x,y,r,a,velo)=>{
 if(velo){g.strokeStyle=T('#181b25');g.lineWidth=5;g.beginPath();g.arc(x,y,r-2.500,0,7);g.stroke();g.strokeStyle=T('#e6e9f0',.75);g.lineWidth=1.100;g.beginPath();for(let i=0;i<7;i++){const q=a+i*PI/3.5;g.moveTo(x,y);g.lineTo(x+Math.cos(q)*(r-5),y+Math.sin(q)*(r-5))}g.stroke();C(x,y,3.500,'#39404f');return}
 C(x,y,r,'#171a22');C(x,y,r*.66,'#c7cdd8');C(x,y,r*.52,'#2b303d');if(flou>0)C(x,y,r*.6,'#aab1bf',flou*.8);if(flou<1)for(let i=0;i<5;i++){const q=a+i*PI*.4;L('#dfe3eb',r*.17*(1-flou*.7),x,y,x+Math.cos(q)*r*.56,y+Math.sin(q)*r*.56)}C(x,y,r*.16,'#8d95a5')};
// membre galbé : une largeur à chaque bout, un muscle au milieu
const membre=(x1,y1,w1,x2,y2,w2,b,c)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a),mx=mix(x1,x2,.42),my=mix(y1,y2,.42),m=(w1+w2)/4+2*b;F(c);g.beginPath();g.moveTo(x1+nx*w1/2,y1+ny*w1/2);g.quadraticCurveTo(mx+nx*m,my+ny*m,x2+nx*w2/2,y2+ny*w2/2);g.arc(x2,y2,w2/2,a+PI/2,a-PI/2,true);g.quadraticCurveTo(mx-nx*m,my-ny*m,x1-nx*w1/2,y1-ny*w1/2);g.arc(x1,y1,w1/2,a-PI/2,a+PI/2,true);g.fill()};
const trait=(c,w,a,b,c1,d,e,f)=>{g.strokeStyle=T(c);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c1,d,e,f);g.stroke()};
function jambe(hx,hy,px,py,c){const l=31,m=33,dx=px-hx,dy=py-hy,d=Math.min(Math.hypot(dx,dy),l+m-1),a=Math.atan2(dy,dx),b=Math.acos((l*l+d*d-m*m)/(2*l*d));
 const kx=hx+Math.cos(a-b)*l,ky=hy+Math.sin(a-b)*l;membre(hx,hy,16,kx,ky,11.500,1,c);membre(kx,ky,11.500,px,py-5,7.500,1.300,c);R(px-7,py-6,19,7,'#f5f6f8',3.500);R(px-7,py-1.200,19,2.200,'#c5c9d2',1)}
function velo(a,signe=0){
 E(0,2,72,6,'#10131f',.32);const c=a*.42,bx=-3,by=-30,q=14;
 jambe(-16,-84,bx-Math.cos(c)*q,by-Math.sin(c)*q,'#2f4270');
 roue(-43,-30,30,a,1);roue(43,-30,30,a,1);
 L('#a3170f',5,-43,-30,-17,-74);L('#e1251b',5.500,bx,by,-43,-30);L('#e1251b',6,bx,by,-18,-78);L('#e1251b',6.500,-15,-68,29,-74);L('#e1251b',6.500,bx,by,30,-70);L('#39404f',5,28,-80,43,-30);
 L('#181b25',5,24,-88,36,-90);R(-29,-84,24,6,'#181b25',3);C(bx,by,9,'#39404f');C(bx,by,4,'#c7cdd8');
 jambe(-16,-84,bx+Math.cos(c)*q,by+Math.sin(c)*q,'#3f5690');
 // bras du fond : sur le guidon, ou levé devant pour saluer
 if(signe>.03){const m=Math.sin(t*22)*5;membre(8,-119,11,35,-126,8.500,1.500,'#efb78e');membre(35,-126,9,43+m,-150,5.800,1,'#efb78e');C(44+m,-155,5.600,'#efb78e');membre(8,-119,14,20,-122,12.500,.4,'#1c2338')}
 else{membre(9,-119,10,25,-103,8,.9,'#cf946a');membre(25,-103,8.500,35,-92,5.600,.9,'#cf946a');C(36,-91,4.800,'#cf946a');membre(9,-120,13,17,-111,11.500,.3,'#10131f')}
 cou(0,-147,-5,-137,-14,-127,13,-123,15,-131,17,-136);
 // buste en V : dos large, pectoraux, taille fine
 F('#171b2c');g.beginPath();g.moveTo(-26,-82);g.bezierCurveTo(-28,-93,-29,-110,-19,-122);g.bezierCurveTo(-14,-127,-9,-130.500,-5,-131);g.quadraticCurveTo(4,-121.500,14.500,-127.500);g.bezierCurveTo(21,-125.500,26,-118,23.500,-109.500);g.bezierCurveTo(21,-102,9,-99.500,3.500,-94);g.bezierCurveTo(-.5,-90,-2.500,-86,-4,-82);g.closePath();g.fill();
 F('#2a3350');g.beginPath();g.moveTo(-26,-84);g.bezierCurveTo(-28,-94,-29,-110,-19,-122);g.bezierCurveTo(-15,-126,-11,-129,-8,-130.300);g.bezierCurveTo(-22,-116,-24.500,-101,-22,-84);g.fill();
 trait('#2f3958',1.700,21.500,-107,16,-101.500,9,-102.500);
 chaine(1,-6,-131.500,3.500,-119,15.500,-129);
 tete(11.500,-149,1.060);
 // bras de devant : manche courte, biceps, triceps, avant-bras
 membre(0,-116,13,14.500,-97.500,9.500,1.700,'#efb78e');membre(14.500,-97.500,10,30,-91.500,6.200,1.400,'#efb78e');
 trait('#d3966b',1.250,2.500,-104,5.500,-98,11,-95.500);trait('#fbd6b6',1.500,10.500,-109,15,-107,15.800,-102);trait('#d3966b',1,18,-93,23,-90.500,27,-90);
 membre(-1.500,-117.500,18.500,6,-108,16,.9,'#262f4a');trait('#1a2138',1.200,-.8,-102.800,7,-102,13.200,-112);trait('#36416a',1.600,-6,-123,1,-126.500,7,-121.500);
 C(32.500,-90.500,5.400,'#efb78e')}
function auto(a,o={}){
 const u=o.ouvert||0;E(0,2,106,8,'#10131f',.36);
 R(-95,-27,191,13,'#222633',6);
 const caisse=()=>{g.beginPath();g.moveTo(-97,-20);g.lineTo(-99,-42);g.quadraticCurveTo(-99,-53,-92,-57);g.quadraticCurveTo(-84,-83,-60,-86);g.lineTo(0,-88);g.quadraticCurveTo(14,-88,25,-79);g.lineTo(51,-58);g.quadraticCurveTo(84,-55,94,-46);g.quadraticCurveTo(101,-39,100,-20);g.closePath()};
 let q=g.createLinearGradient(0,-88,0,-20);q.addColorStop(0,T('#ff5f4e'));q.addColorStop(.42,T('#e8301f'));q.addColorStop(.47,T('#d6241a'));q.addColorStop(1,T('#a5160f'));
 caisse();g.fillStyle=q;g.fill();
 F('#ffffff',.3);g.beginPath();g.moveTo(-90,-55);g.lineTo(52,-56);g.quadraticCurveTo(82,-53,92,-45);g.quadraticCurveTo(70,-51,50,-52.500);g.lineTo(-91,-52);g.fill();
 // vitres et conducteur
 q=g.createLinearGradient(0,-84,0,-56);q.addColorStop(0,T('#27354f'));q.addColorStop(1,T('#6f95b5'));
 const av=()=>{g.beginPath();g.moveTo(-19,-57.500);g.lineTo(-19,-82);g.lineTo(-1,-82.500);g.quadraticCurveTo(11,-82.500,20,-75.500);g.lineTo(42,-57.500);g.closePath()};
 g.fillStyle=q;g.beginPath();g.moveTo(-84,-57.500);g.quadraticCurveTo(-78,-79,-60,-80.500);g.lineTo(-26,-82);g.lineTo(-26,-57.500);g.closePath();g.fill();av();g.fill();
 F('#ffffff',.13);g.beginPath();g.moveTo(9,-82);g.lineTo(18,-77);g.lineTo(-3,-57.500);g.lineTo(-14,-57.500);g.fill();
 if(!o.vide){g.save();av();g.clip();cou(-7.500,-68,-8,-63,-12,-60.500,2,-59,1,-62,1.500,-64);F('#171b2c');g.beginPath();g.moveTo(-24,-52);g.bezierCurveTo(-22,-59,-16,-61.500,-9.500,-62.500);g.quadraticCurveTo(-4,-58,2.500,-61.500);g.quadraticCurveTo(11,-59.500,12,-52);g.fill();chaine(.55,-9.800,-62.300,-4,-57,3,-61.500);tete(-1.500,-69.500,.57);L('#10131f',2.600,21,-54,25.500,-66);membre(6,-54,7.500,20,-59.500,4.200,.7,'#efb78e');membre(-9,-54,12,1,-54,10,.5,'#262f4a');C(21.500,-60,3.300,'#efb78e');g.restore()}
 F('#ffffff',.17);g.beginPath();g.moveTo(-50,-81);g.lineTo(-38,-81.500);g.lineTo(-58,-57.500);g.lineTo(-71,-57.500);g.fill();
 if(o.signe>.03){const m=Math.sin(t*22)*4;membre(8,-58,8,19,-79,6.500,1,'#efb78e');membre(19,-79,6.800,24+m,-99,4.600,.8,'#efb78e');C(24.500+m,-103,4.300,'#efb78e');membre(8,-58,10,13,-68,9,.3,'#262f4a')}
 L('#8c120c',1.300,-22.500,-57,-22.500,-27);L('#8c120c',1.300,44,-57,41,-28);L('#8c120c',1.300,-76,-55,-70,-40);R(-38,-50,11,3,'#8c120c',1.500);R(24,-50,11,3,'#8c120c',1.500);R(33,-65,11,8,'#d6241a',3.500);
 // coffre ouvert
 if(u>0){P('#171a26',-98,-46,-92,-58,-84,-73,-67,-85,-62,-85,-66,-46);
  const an=mix(2.18,3.42,u),X=-64,Y=-86,ex=X+Math.cos(an)*52,ey=Y+Math.sin(an)*52;L('#d6241a',9,X,Y,ex,ey);L('#6f95b5',4,X+Math.cos(an)*9,Y+Math.sin(an)*9,X+Math.cos(an)*31,Y+Math.sin(an)*31)}
 R(-96,-27,195,9,'#2b303f',4);for(const x of[-60,60]){F('#12151e');g.beginPath();g.arc(x,-18,23,PI,0);g.fill()}
 roue(-60,-18,18,a);roue(60,-18,18,a);
 P('#ffffff',83,-47,95,-43,99,-34,88,-37);P('#ff8672',-99,-49,-91,-51,-90,-38,-99,-36);
 if(nuit>.1){brut('#fff2c4',nuit);g.beginPath();g.moveTo(83,-47);g.lineTo(95,-43);g.lineTo(99,-34);g.lineTo(88,-37);g.fill();brut('#ff4433',nuit);g.fillRect(-99,-48,8,11);
  if(!o.vide){q=g.createLinearGradient(96,0,450,0);q.addColorStop(0,`rgb(255 240 190 / ${.46*nuit})`);q.addColorStop(1,'rgb(255 240 190 / 0)');g.fillStyle=q;g.beginPath();g.moveTo(96,-43);g.lineTo(450,-104);g.lineTo(450,18);g.quadraticCurveTo(230,14,98,-34);g.fill();
   g.save();g.translate(238,0);g.scale(1,.1);lueur(0,0,170,[255,236,180],.5*nuit);g.restore()}}
}
const petite=(x,c,k=.5,d=1)=>{g.save();g.translate(x,0);g.scale(k*d,k);F(c);g.beginPath();g.moveTo(-97,-16);g.lineTo(-98,-48);g.quadraticCurveTo(-84,-83,-60,-86);g.lineTo(4,-87);g.lineTo(50,-58);g.quadraticCurveTo(100,-54,100,-16);g.fill();P('#33455f',-82,-57,-62,-80,2,-81,38,-57);R(-25,-82,6,26,c);C(-58,-17,18,'#171a22');C(60,-17,18,'#171a22');C(-58,-17,9,'#c7cdd8');C(60,-17,9,'#c7cdd8');g.restore()};
