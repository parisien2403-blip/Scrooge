// ---------- Jouer à la manette : marcher, parler, menus, énigmes, plan et cinématiques ----------
// A : agir / valider · B : fermer / revenir · X : montrer le chemin · Y : sac · Select : plan · Start : sac, ou passer une scène
// L1 R1 : onglets du sac · L2 R2 : loupe du plan · stick droit : faire défiler un texte ou déplacer le plan
const MAN={x:0,y:0};window.MAN=MAN;
(()=>{const corps=document.body,NOM={xbox:['A','B','X','Y','LB','RB'],ps:['✕','○','□','△','L1','R1'],nin:['B','A','Y','X','L','R']};
 let avant=[],vise=null,vx=0,vy=0,couche='',rep=0,sens='',finDial=0,appui=0,famille='',der=0,verrou_=null;
 // les pastilles qui rappellent quelle touche fait quoi (visibles seulement quand la manette sert)
 for(const[id,n]of[['act',0],['etoile',2],['sac',3],['plan',-1],['passer',-2],['boite',0]]){const k=document.createElement('kbd');k.className='touche';k.dataset.t=n;k.setAttribute('aria-hidden','true');$(id).append(k)}
 const habille=id=>{const f=/054c|playstation|dualshock|dualsense|^wireless controller/i.test(id)?'ps':/057e|nintendo|joy-?con|pro controller/i.test(id)?'nin':'xbox';if(f===famille)return;famille=f;document.querySelectorAll('.touche').forEach(k=>{const t=+k.dataset.t;k.textContent=t>=0?NOM[f][t]:t===-1?'⧉':'☰'});const s=document.documentElement.style;s.setProperty('--mB',`"${NOM[f][1]}"`);s.setProperty('--mL',`"${NOM[f][4]}"`);s.setProperty('--mR',`"${NOM[f][5]}"`)};
 const montre=oui=>{if(corps.classList.contains('manette')===oui)return;corps.classList.toggle('manette',oui);if(!oui)lache();eveil()};
 // l'écran ne doit pas s'éteindre pendant qu'on joue sans le toucher
 async function eveil(){try{if(corps.classList.contains('manette')&&!document.hidden){if(!verrou_||verrou_.released)verrou_=await navigator.wakeLock.request('screen')}else if(verrou_){verrou_.release();verrou_=null}}catch(e){}}
 document.addEventListener('visibilitychange',eveil);
 addEventListener('pointerdown',()=>montre(false),true);
 addEventListener('gamepaddisconnected',()=>{MAN.x=MAN.y=0;if(!lit())montre(false)});
 // certains téléphones doublent les boutons par des touches de clavier : on ignore le doublon
 addEventListener('keydown',e=>{if(e.isTrusted&&(avant.some(x=>x)||performance.now()-appui<180)){e.stopImmediatePropagation();e.preventDefault()}},true);
 const mort=v=>Math.abs(v)<.2?0:(v-Math.sign(v)*.2)/.8;
 function lit(){let o=null;for(const g of navigator.getGamepads?navigator.getGamepads():[]){if(!g||!g.connected||g.buttons.length<8)continue;o=o||{b:[],a:[0,0,0,0],id:g.id};g.buttons.forEach((b,i)=>{if(b.pressed||b.value>.45){o.b[i]=1;o.id=g.id}});for(let i=0;i<4;i++){const v=mort(g.axes[i]||0);if(Math.abs(v)>Math.abs(o.a[i]))o.a[i]=v}
   if(g.mapping!=='standard'&&g.axes.length>9){const h=g.axes[9];[[-1,12],[-.714,12,15],[-.428,15],[-.143,15,13],[.143,13],[.428,13,14],[.714,14],[1,14,12]].forEach(([v,...q])=>{if(Math.abs(h-v)<.07)q.forEach(i=>o.b[i]=1)})}}return o}
 // --- ce qui est à l'écran, du plus proche au plus lointain
 const ouvert=(id,c='on')=>$(id).classList.contains(c);
 function ou(){if($('err').classList.contains('on'))return'err';if(document.getElementById('maison')&&!document.querySelector('#maison.fini'))return'maison';if(ouvert('choix'))return'choix';if(ouvert('voy'))return'voy';if(ouvert('pan'))return CARTE?'carte':document.querySelector('#pan .volet')?'volet':'pan';if(!ouvert('titre','parti'))return'titre';if($('chap').onclick)return'chap';if(suivant||ouvert('dial'))return'dial';if(film_.classList.contains('on'))return'film';return lance?'jeu':''}
 const racine=c=>c==='volet'?document.querySelector('#pan .volet'):$(c);
 const liste=c=>[...racine(c).querySelectorAll('button,[role=slider]')].filter(e=>!e.disabled&&e.offsetWidth&&!e.matches('.x,.clef,.fermer,.creux'));
 const centre=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r]};
 const lache=()=>{if(vise)vise.classList.remove('vise');vise=null};
 function pointe(e,doux){if(vise===e)return;lache();vise=e;if(!e)return;e.classList.add('vise');e.scrollIntoView({block:'nearest',inline:'nearest'});[vx,vy]=centre(e);if(!doux&&typeof BRUITS!=='undefined')son_.note(880,.06,.02)}
 function accroche(c){const l=liste(c);if(c!==couche){couche=c;lache();return pointe(l.find(e=>e.matches('.case.sel,.or,.liste'))||(c==='pan'&&$('pan').querySelector('.jeu button:not(:disabled):not(.creux)'))||l.find(e=>e.matches('.la'))||l[0]||null,1)}
  if(vise&&l.includes(vise))return;let b=null,bd=1e9;for(const e of l){const[x,y]=centre(e),d=Math.hypot(x-vx,y-vy);if(d<bd){bd=d;b=e}}lache();pointe(b,1)}
 function va_vers(c,dx,dy){if(!vise)return;if(vise.getAttribute('role')==='slider'&&dx){vise.dispatchEvent(new KeyboardEvent('keydown',{key:dx>0?'ArrowRight':'ArrowLeft'}));return}
  // options : on descend simplement la page, réglage après réglage
  const op=c==='pan'&&$('pan').querySelector('.curseur');if(op&&dy){const l=[...(VAL&&VAL.titre?[]:[$('pan').querySelector('.onglet.la')]),...liste(c).filter(e=>!e.matches('.onglet'))],i=vise.matches('.onglet')?(VAL&&VAL.titre?-1:0):l.indexOf(vise),e=l[i+dy];if(e)pointe(e);return}
  const[x,y,r]=centre(vise);let b=null,bd=1e9;for(const e of liste(c)){if(e===vise)continue;const[a,o,q]=centre(e),av=dx?(a-x)*dx:(o-y)*dy;if(av<4)continue;
    // écart de côté : nul si les deux boutons se chevauchent sur l'autre axe
    const co=dx?Math.max(0,q.top-r.bottom,r.top-q.bottom):Math.max(0,q.left-r.right,r.left-q.right),fin=dx?Math.abs(o-y):Math.abs(a-x);const bord=dx?(dx>0?q.left-r.right:r.left-q.right):(dy>0?q.top-r.bottom:r.top-q.bottom);if(bord<-Math.min(dx?r.width:r.height,dx?q.width:q.height)*.5)continue;const d=Math.max(0,bord)+co*2.4+fin*.25;if(d<bd){bd=d;b=e}}if(b)pointe(b)}
 function lieuVers(dx,dy){const de=CARTE.vers||cur,[x,y]=LIEUX[de];let b=null,bd=1e9;for(const n in LIEUX){if(n===de)continue;const a=LIEUX[n][0]-x,o=LIEUX[n][1]-y,av=a*dx+o*dy,co=Math.abs(a*dy)+Math.abs(o*dx);if(av<30||co>av*2.2)continue;const d=av+co*1.6;if(d<bd){bd=d;b=n}}if(b){son_.note(1046,.3,.04);carte_(b);if(CARTE.z>1.05)zoome(CARTE.z,0,0,LIEUX[b])}}
 function recule(c){const q=s=>{const e=$('pan').querySelector(s);if(e)e.click()};if(c==='voy')ferme();else if(c==='carte')fermeCarte();else if(c==='volet')$('pan').querySelector('.volet').remove();else if(c==='pan')q('.x,.clef')}
 function onglet(s){const l=[...$('pan').querySelectorAll('.onglet')];if(!l.length)return;const i=l.findIndex(e=>e.classList.contains('la')),e=l[(i+s+l.length)%l.length];couche='';e.click()}
 const passe=()=>{const f=suivant;suivant=null;f&&f()};
 function presse(i,c){
  if(c==='err'){if(i===0)cv.dispatchEvent(new PointerEvent('pointerdown'));return}
  if(c==='maison'){if(i===0||i===1||i===9){const m=document.getElementById('maison');m.click();setTimeout(()=>{const v=m.querySelector('video');if(m.isConnected&&v.paused)window.finMaison&&finMaison()},700)}return}
  if(c==='chap'){if(i===0||i===1||i===9)$('chap').onclick();return}
  if(c==='dial'){if(i===0){if(suivant){passe();finDial=performance.now()}}return}
  if(c==='film'){if(i===0)finPlan&&finPlan();else if(i===9)$('passer').click();return}
  if(c==='jeu'){if(busy||PAUSE)return;if(i===0){if(porte&&performance.now()-finDial>450)agir()}else if(i===2)guide();else if(i===3||i===9)sacoche();else if(i===8)carte_();return}
  if(c==='carte'){if(i===1||i===8)fermeCarte();else if(i===0)$('pan').querySelector('.loupe').click();return}
  if(i===0){if(vise){[vx,vy]=centre(vise);const e=vise;if(e.getAttribute('role')!=='slider')e.click()}}
  else if(i===1)recule(c);else if((i===3||i===9)&&c==='pan'&&VAL)fermeValise();else if((i===4||i===5)&&c==='pan')onglet(i===5?1:-1)}
 function defile(c,dy,dt){let e=vise;while(e&&e.id!=='pan'&&!(e.scrollHeight>e.clientHeight+6&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;if(!e||e.id==='pan')e=[...$('pan').querySelectorAll('*')].find(q=>q.scrollHeight>q.clientHeight+6&&/auto|scroll/.test(getComputedStyle(q).overflowY));if(e)e.scrollTop+=dy*dt*620}
 (function tour(t){requestAnimationFrame(tour);const dt=Math.min(.05,(t-der)/1000||0);der=t;const g=lit();if(!g){MAN.x=MAN.y=0;avant=[];return}
  const neuf=[];for(let i=0;i<17;i++)if(g.b[i]&&!avant[i])neuf.push(i);avant=g.b;if(neuf.length)appui=performance.now();if(neuf.length||Math.hypot(...g.a)>.3){habille(g.id);montre(true)}if(!corps.classList.contains('manette'))return;
  if(neuf.length){son_.ok();if(lance&&son.paused&&!document.hidden)joue()}
  const c=ou(),sx=(g.b[15]?1:0)-(g.b[14]?1:0),sy=(g.b[13]?1:0)-(g.b[12]?1:0),x=sx||g.a[0],y=sy||g.a[1];
  const marche=c==='jeu'||c==='dial';MAN.x=marche?x:0;MAN.y=marche?-y:0;
  const menu=c==='choix'||c==='voy'||c==='pan'||c==='volet'||c==='titre';if(menu)accroche(c);else{if(vise)lache();couche=c}
  if(menu||c==='carte'){const k=Math.hypot(x,y)<.5?'':Math.abs(x)>Math.abs(y)?(x>0?'d':'g'):(y>0?'b':'h');let bouge=0;if(k!==sens){sens=k;rep=t+360;bouge=k}else if(k&&t>rep){rep=t+125;bouge=1}if(bouge){const dx=k==='d'?1:k==='g'?-1:0,dy=k==='b'?1:k==='h'?-1:0;if(c==='carte')lieuVers(dx,dy);else va_vers(c,dx,dy)}
   if(c==='carte'){const z=(g.b[7]||g.b[5]?1:0)-(g.b[6]||g.b[4]?1:0);if(z)zoome(CARTE.z*Math.exp(z*dt*1.5),innerWidth/2,innerHeight/2);if(g.a[2]||g.a[3]){CARTE.x-=g.a[2]*dt*900;CARTE.y-=g.a[3]*dt*900;place_()}}else if(g.a[3]&&c==='pan')defile(c,g.a[3],dt)}else sens='';
  if(neuf.length)presse(neuf[0],c)})(0);
})();
