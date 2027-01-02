// ---------- Aider les habitants : objets perdus, trous de mémoire, portraits gagnés, rencontres ----------
const quete=n=>AIDES[n]&&!V.aide[n]&&V.tim?AIDES[n]:null;
// ce qui flotte au-dessus des têtes : « ! » quelqu'un a besoin d'aide, « ? » il attend une réponse que l'on a, ou il sait quelque chose
function marque(n){for(const k in AIDES)if(AIDES[k].ami===n&&V.q[k]===1&&quete(k))return'?';const a=quete(n);if(!a)return'';if(a.o?V.sac[a.o]:V.q[n]===2)return'?';return V.q[n]?'':'!'}
const aide_=()=>{const l=Object.keys(SAUVES).filter(n=>ET(SAUVES[n])<V.et);for(const n in V.aide)if(!l.includes(n))l.push(n);return l};
const PORTRAITS=[...Object.keys(SAUVES),...Object.keys(AIDES)];
// une conversation ordinaire : l'histoire avance d'une ligne à chaque rencontre, puis il se souvient de nous
async function bavarde(n){const m=MOTS[n],a=AMES[n],l=m&&(m[V.et>1&&!V.matin?1:0]||m[0]),k=V.mem[n]||0,h=a?a[2]:[];
  if(V.matin&&k>=h.length)return dit([n,a&&k%2?a[3]:l?l[0]:'Joyeux Noël, Mr Scrooge !'],[S_,'Joyeux Noël à vous. Et que Dieu nous bénisse, tous, sans oublier personne.']);
  const L=[];if(!k&&l)L.push([n,l[0]]);if(k<h.length)L.push([n,h[k]]);else if(a)L.push([n,(k-h.length)%2&&l?l[0]:a[3]]);else if(!L.length)L.push([n,'Joyeux Noël, Mr Scrooge.']);V.mem[n]=k+1;await dit(...L);sauve()}
async function parler(o){if(PAUSE)return;PAUSE=1;o.stop=1;const n=o.n,f=(E_().parle||{})[n],ici=!E_().map||E_().map===cur;try{if(f&&ici)await f();else if(!await secours(n)){const k=n==='nellie'&&cur==='taverne'?'nellie_taverne':n;if(VENTE[k]){const c=await boutique(n,k);if(c==='mots')await mots_(n)}else await mots_(n)}}catch(e){console.error(e)}
  o.stop=0;if(V.chap){const c=V.chap;V.chap=0;PAUSE=1;await titre_(c)}PAUSE=0;rafraichit()}
// s'il attend toujours notre aide, il nous le rappelle une fois sur deux
async function mots_(n){const a=quete(n);if(a&&V.q[n]){V.rap=(V.rap||0)+1;if(V.rap%2)return dit([n,a.rap])}return bavarde(n)}
async function secours(n){for(const k in AIDES){const a=AIDES[k];if(a.ami===n&&V.q[k]===1&&quete(k)){await dit(...a.indice);V.q[k]=2;sauve();return true}}
  const a=quete(n);if(!a)return false;
  if(a.o&&V.sac[a.o]){if(!V.q[n])await dit(a.dit[0],[S_,'Ne cherchez plus. Je crois que nous avons ce qu’il vous faut.']);prend(a.o);await dit(...a.ok);await gagne(n,a);return true}
  if(!V.q[n]){await dit(...a.dit);V.q[n]=1;sauve();return true}
  if(a.choix&&V.q[n]===2){const r=await devine(a);if(r===null)return true;if(r!==a.bon){await dit([n,a.non]);return true}await dit(...a.ok);await gagne(n,a);return true}
  return false}
// --- le trou de mémoire : on répond en montrant un dessin
function devine(a){return new Promise(r=>{const c=panneau(a.q,'memoire'),x=document.querySelector('#pan .x');const fin=v=>{c.ferme();r(v)};x.onclick=()=>fin(null);c.append(el('p','note',a.note));const g=el('div','dessins');a.choix.forEach(o=>{const b=el('button','case'),i=new Image;i.src='a/o_'+o+'.webp';i.alt='';b.append(i,el('b','',COURT[o]||OBJ[o].n));b.onclick=()=>fin(o);g.append(b)});c.append(g)})}
// --- le merci : pièces chez les riches, à manger chez les autres, et toujours un portrait
async function gagne(n,a){V.aide[n]=1;if(a.gain.p){V.or+=a.gain.p;son_.piece()}else V.sac[a.gain.o]=(V.sac[a.gain.o]||0)+1;rafraichit();sauve();
  await new Promise(r=>{const c=panneau('Un portrait de plus !','gagne'),i=new Image;i.src=portrait(n);i.alt='';const t=el('div','txt'),q=el('div','don'),j=new Image;t.append(el('h3','',LES[n]),el('p','',MERCI[n]));if(a.gain.p)q.append(el('b','','+ '+prix(a.gain.p)));else{j.src='a/o_'+a.gain.o+'.webp';j.alt='';q.append(j,el('b','',OBJ[a.gain.o].n))}
    t.append(q,el('small','','Portraits : '+aide_().length+' sur '+PORTRAITS.length));const b=el('button','or','Continuer'),z=el('div','bts');z.append(b);t.append(z);c.append(i,t);[784,988,1175,1568].forEach((f,k)=>son_.note(f,.9,.09,k*.12));const f=()=>{c.ferme();r()};b.onclick=f;document.querySelector('#pan .x').onclick=f})}
// --- les objets perdus, posés par terre
let SOL_=[];const OBT={};
function poseObjets(){SOL_=[];if(!V.tim)return;for(const n in AIDES){const a=AIDES[n];if(!a.o||a.m!==cur||V.aide[n]||V.sac[a.o])continue;const[x,y,z]=pres(a.x,a.y,palier(a.x,a.y)),s={o:a.o,n,x,y,z};SOL_.push(s);
  if(OBT[a.o])S['o_'+a.o]=OBT[a.o];else loadImg('a/o_'+a.o+'.webp').then(i=>{OBT[a.o]=S['o_'+a.o]={t:tex(i,false,true),W:i.width,H:i.height,w:i.width,h:i.height,c:1,m:i.width/.66,e:1,x:i.width/2,y:i.height*.93,o:.36}}).catch(()=>{})}}
async function ramasse(s){PAUSE=1;son_.note(1175,.5,.09);son_.note(1568,.7,.08,.12);
  await new Promise(r=>{const c=panneau('Trouvé !','trouve'),b=el('button','or','Ramasser');fiche_(c,s.o,[b]);const f=()=>{c.ferme();r()};b.onclick=f;document.querySelector('#pan .x').onclick=f});
  SOL_=SOL_.filter(q=>q!==s);donne(s.o,'Ramassé');sauve();const sait=V.q[s.n];await dit([T_,sait?'C’est ça ! On le rapporte ?':'Quelqu’un doit être en train de le chercher. On demande autour de nous ?']);PAUSE=0}
// --- étiquettes dessinées au-dessus des têtes
const ETIQ={};function etiq(c){if(ETIQ[c])return ETIQ[c];const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d'),r=g.createRadialGradient(54,46,6,64,64,54);r.addColorStop(0,'#ffe9a8');r.addColorStop(.6,c==='!'?'#eeb23c':'#9fc4e6');r.addColorStop(1,c==='!'?'#b87417':'#4d7ba8');g.fillStyle=r;g.strokeStyle='#22160c';g.lineWidth=7;g.beginPath();g.arc(64,56,46,0,7);g.fill();g.stroke();g.fillStyle=c==='!'?'#e0a030':'#7aa6cf';g.beginPath();g.moveTo(50,98);g.lineTo(78,98);g.lineTo(64,122);g.closePath();g.fill();g.stroke();
  g.fillStyle='#22160c';g.font='700 76px "Noto Serif Variable",Georgia,serif';g.textAlign='center';g.fillText(c,64,83);return ETIQ[c]={t:tex(k,false,true)}}
// --- Ignorance et Misère, croisés en chemin
async function croise(){const c=CROISE.find(c=>c.map===cur&&c.et===E_().id&&!V.vu[c.id]);if(!c)return;const ou=cur;for(let i=0;i<60&&(busy||PAUSE||route||!lance);i++)await dors(200);await dors(900);if(cur!==ou||busy||PAUSE||route||CINEMA||c.et!==E_().id||V.vu[c.id])return;
  const N=await Promise.all(c.qui.flatMap(n=>['g_'+n,'r_'+n]).map(n=>sprite(n).then(s=>S[n]=s)));if(!N||cur!==ou||PAUSE)return;
  // une place bien visible, à quelques pas
  let q=null;for(const d of[3.1,2.6,3.6,2.1]){for(const a of[40,140,20,160,65,115,0,180]){const x=P.x+Math.cos(a*Math.PI/180)*d,y=P.y+Math.sin(a*Math.PI/180)*d;if(Math.abs(proj(x,y,P.z).u-cx)<vw*.42&&libre(P.x,P.y,P.z,x,y)&&sol(x+.6,y,P.z)!==null){q=[x,y];break}}if(q)break}if(!q)return;
  PAUSE=1;V.vu[c.id]=1;son_.rire();const E=c.qui.map((n,i)=>({n,fixe:'g_'+n,pas:'r_'+n,x:q[0]+i*.62,y:q[1]-i*.12,cz:P.z,f:q[0]>P.x?1:0,i:90+i,d:0,ph:0,att:0,ec:0,k:1,sg:1,vu:1,tr:0,op:.999,peur:1}));G.push(...E);P.vise=q[0]>P.x?2:6;await dors(700);await dit(...c.l);
  let b=null,bd=0;for(let a=0;a<24;a++)for(const d of[6,5,4,3]){const x=q[0]+Math.cos(a*.2618)*d,y=q[1]+Math.sin(a*.2618)*d;if(Math.hypot(x-P.x,y-P.y)>2.6&&libre(q[0],q[1],P.z,x,y)){if(d>bd){bd=d;b=[x,y]}break}}b=b||[q[0]+1,q[1]+2];
  E.forEach((o,i)=>{o.t=[[o.x,o.y],b];o.v=3.5;o.s=99;o.r=1;o.att=i*.15});son_.rire();PAUSE=0;for(let i=0;i<16;i++){await dors(90);if(cur!==ou)return;if(i>4)E.forEach(o=>o.op=Math.max(.02,1-(i-4)/11))}E.forEach(o=>o.vu=0);sauve()}
// --- l'album des portraits
function album_(pose,L){const g=el('div','pages'),f=el('div','fiche album');if(L){pose(g,275,412,1180,695);pose(f,1490,412,900,695)}else{pose(g,285,612,1214,640);pose(f,285,1270,1040,590)}
  const A=aide_();g.append(el('p','compte',A.length?'Portraits gagnés : '+A.length+' sur '+PORTRAITS.length:'Aide les habitants, et tu gagneras leur portrait.'));const gr=el('div','grille album');g.append(gr);V.alb=A.length;
  const montre=n=>{[...gr.children].forEach(b=>b.classList.toggle('sel',b.dataset.n===n));f.innerHTML='';const ok=A.includes(n),i=new Image,t=el('div','txt');i.src=portrait(n);i.alt='';if(!ok)i.className='ombre';if(ok){t.append(el('h3','',LES[n]),el('small','',(AMES[n]||[,''])[1]),el('p','',MERCI[n]));((AMES[n]||[])[2]||[]).slice(0,V.mem[n]||0).forEach(x=>t.append(el('p','hist','« '+x+' »')))}else t.append(el('h3','','Inconnu'),el('p','',AIDES[n]?'Quelque part dans Londres, quelqu’un a besoin d’aide. Cherche un point d’exclamation au-dessus d’une tête.':'L’histoire te mènera jusqu’à lui.'));f.append(i,t);f.scrollTop=0};
  [...PORTRAITS.filter(n=>A.includes(n)),...PORTRAITS.filter(n=>!A.includes(n))].forEach(n=>{const ok=A.includes(n),b=el('button','case'+(ok?'':' inconnu')),i=new Image;b.dataset.n=n;i.src='a/t_'+n+'.webp';i.alt='';i.loading='lazy';b.append(i,el('b','',ok?LES[n].split(',')[0]:'?'));b.setAttribute('aria-label',ok?LES[n]:'Portrait à gagner');b.onclick=()=>montre(n);gr.append(b)});montre(gr.children[0].dataset.n)}
