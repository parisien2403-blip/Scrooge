// ---------- La vie de Londres : les habitants font leurs courses et passent d'un quartier à l'autre ----------
// Chacun suit sa tournée, même quand on ne le regarde pas : à chaque instant, il est à un seul endroit.
// Les commerçants restent à leur étal. Ceux qui attendent notre aide ne bougent pas : on doit pouvoir les retrouver.
const TOURNEE={notaire:'cornhill bourse mayfair',laitiere:'cornhill ruelle cour',couturiere:'cornhill tamise sept',facteur:'mayfair bourse cornhill ruelle cour',gouvernante:'mayfair bourse cornhill marche',cuisiniere:'marche cornhill bourse mayfair',tobias:'marche cornhill',bigtom:'tamise cornhill marche',sudds:'ruelle cornhill tamise',ben:'ruelle cornhill bourse camden',emily:'cornhill ruelle cour',jem:'cour ruelle cornhill bourse camden',quill:'cour ruelle taverne',humphrey:'bourse mayfair',sharp:'bourse cornhill',billy:'bourse cornhill marche',pembroke:'mayfair bourse',pym:'camden bourse',mrsbaxter:'camden bourse cornhill marche',bert:'tamise cornhill ruelle taverne',hawke:'tamise sept',nan:'joe sept marche',reed:'sept cimetiere',hudson:'mayfair bourse',ashcombe:'mayfair bourse cornhill',rose:'mayfair bourse',james:'mayfair bourse cornhill marche',
 arthur:'cornhill bourse',thomas:'ruelle cour',charles:'camden bourse',beatrice:'mayfair bourse cornhill',garrick:'bourse mayfair',fitzroy:'mayfair bourse',coldwell:'bourse cornhill',omalley:'tamise sept marche',agatha:'cimetiere sept tamise',pip:'camden bourse',timothy:'marche cornhill'};
for(const n in TOURNEE)TOURNEE[n]=TOURNEE[n].split(' ');
// les endroits où l'on s'arrête : vitrines, étals, bancs, réverbères
const HALTES={cornhill:[[-5.6,1.6],[-2.9,5.4],[-2.2,9.5],[2.0,7.6],[3.0,3.0],[6.2,.7],[-1.6,13.5],[.8,17],[1.7,.6],[-2.2,-.6]],
 marche:[[-5.4,.5],[-3.6,.9],[-2.3,3.8],[2.2,4.0],[2.0,6.8],[-1.8,8.6],[-1.5,11.5],[1.7,9.6],[5.6,.6],[3.8,.9],[1.2,14.5],[-1,18]],
 ruelle:[[-5.6,1.6],[-3.6,2.6],[3.4,2.2],[-1.6,8.6],[1.6,8.6],[1.6,14.4],[-1.6,14.4],[7.2,.4],[-7.4,.5],[1.6,.9]],
 cour:[[-6.8,6.4],[-3.6,1.2],[4.4,.4],[5.2,5.4],[-2.4,7.4],[3.9,5.6],[7.8,5.6],[8.3,9.6]],
 bourse:[[3.4,12.8],[-3.4,10.6],[2.6,6.4],[6.2,8.8],[-9.4,9],[-11.2,13.5],[2.6,2.6],[-4.6,13.4],[6.2,1.2],[-1.8,4.4]],
 camden:[[-4.2,3.2],[2.2,5.2],[3.2,7.4],[-2.2,8.6],[1.8,11.5],[-1.6,15],[.6,18.5],[-3,1.4],[-7.2,.3]],
 tamise:[[-9.6,-.4],[-6,-.4],[-3.2,.5],[-.6,.4],[2.4,-.2],[5.2,-2.8],[9.6,-2.2],[-3.6,-2.6]],
 sept:[[-5,.4],[-2,2.4],[1.8,3.2],[4.2,2.8],[-1.8,9.8],[1.4,9.8],[1.2,15],[-1.4,17],[7,.4],[3.4,6.4]],
 cimetiere:[[2.6,2.4],[2.2,5.6],[1.8,9.2],[3.8,10.4],[-.6,5.6],[-4.4,6.4],[8.6,1.8]],
 mayfair:[[5.2,7.6],[-5.2,7.4],[-5.4,14.5],[5.4,13.5],[0,18.5],[2.6,4.6],[-6.8,4.4],[6.8,2],[1.6,2]],
 taverne:[[3.2,.9],[1.1,.8],[-2.3,2.8],[-2.6,3.8]],joe:[[1.9,.3],[2,2.6],[.6,.4]]};
const hache=n=>{let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%99991;return h};
// peut-il partir ? pas s'il attend notre aide, s'il sait quelque chose d'utile, ou si l'histoire a besoin de lui
function voyage_(n){if(!TOURNEE[n]||V.matin&&MAPS.cratchit.gens.some(g=>g.n===n))return false;const e=E_();if((e.parle||{})[n]||e.pnj===n)return false;if(AIDES[n]&&!V.aide[n])return false;for(const k in AIDES)if(AIDES[k].ami===n&&!V.aide[k])return false;if(n==='arthur'&&V.et===ET('dons'))return false;return true}
// la tournée en aller-retour : où est-il, et d'où vient-il ?
function etapeDe(n,d=0){const l=TOURNEE[n],h=hache(n),D=70+h%45,c=l.length>1?2*l.length-2:1,k=(Math.floor(((V.h||0)+h%(D*c))/D)+d+c)%c;return l[k<l.length?k:c-k]}
const halte=(id,pris)=>{const l=HALTES[id].filter(q=>!pris.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<1)),q=(l.length?l:HALTES[id]);return q[Math.random()*q.length|0]};
// ceux qui sont ici en ce moment remplacent leur place fixe
function vivants(id,a){const r=a.filter(g=>!voyage_(g.n)),pris=r.filter(g=>!g.t).map(g=>[g.x,g.y]);for(const n in TOURNEE)if(voyage_(n)&&etapeDe(n)===id&&!r.some(g=>g.n===n)){const q=halte(id,pris);pris.push(q);r.push({n,x:q[0],y:q[1],vie:1,v:.8+hache(n)%30/100,att0:Math.random()*5})}return r}
{const p0=presents;presents=(id,l)=>HALTES[id]?vivants(id,p0(id,l)):p0(id,l)}
// --- un trajet qui contourne les murs et les obstacles
function trajet_(o,bx,by){const p=.45,f=[[0,0,o.cz,-1]],vu=new Set(['0,0']);let best=0,bd=1e9;for(let k=0;k<f.length&&k<3600;k++){const[i,j,z]=f[k],x=o.x+i*p,y=o.y+j*p,d=Math.hypot(x-bx,y-by);if(d<bd){bd=d;best=k}if(d<.5)break;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const c=(i+a)+','+(j+b);if(vu.has(c))continue;const h=sol(x+a*p,y+b*p,z,.16);if(h===null)continue;vu.add(c);f.push([i+a,j+b,h,k])}}
  const l=[];for(let k=best;k>0;k=f[k][3])l.unshift([o.x+f[k][0]*p,o.y+f[k][1]*p,f[k][2]]);
  // on tend le fil : moins de zigzags
  const r=[];let a=[o.x,o.y,o.cz],i=0;while(i<l.length){let j=Math.min(l.length-1,i+14);while(j>i&&!libre(a[0],a[1],a[2],l[j][0],l[j][1]))j--;r.push(l[j]);a=l[j];i=j+1}return{l:r,reste:bd}}
let quota=0;
function vieDe(o,dt){if(o.stop){o.go=0;return}o.fo=o.fini?Math.max(0,(o.fo??1)-dt*1.8):Math.min(1,(o.fo??1)+dt*1.8);if(o.fini){if(!o.fo)o.vu=0;if(!o.l.length){o.go=0;return}}
  if(o.l&&o.l.length){const q=o.l[0],dx=q[0]-o.x,dy=q[1]-o.y,l=Math.hypot(dx,dy),pas=o.v*dt;if(l<=pas+.02){o.x=q[0];o.y=q[1];o.l.shift();if(!o.l.length){o.go=0;if(o.part)o.fini=1;else o.att=4+Math.random()*9}}else{o.x+=dx/l*pas;o.y+=dy/l*pas;avance(o,dx,dy,l,dt)}{const h=sol(o.x,o.y,o.cz,-.1);if(h!==null)o.cz=h}if(o.part&&o.l.length===1&&Math.hypot(o.l[0][0]-o.x,o.l[0][1]-o.y)<.9)o.fini=1;return}
  o.go=0;if(o.att===undefined)o.att=o.att0||0;if((o.att-=dt)>0||quota)return;quota=1;if(o.part){o.fini=1;o.l=[];return}const q=halte(cur,G.filter(g=>g!==o).map(g=>g.l&&g.l.length?g.l[g.l.length-1]:[g.x,g.y]).filter(g=>g&&g[0]!==undefined));o.l=trajet_(o,q[0],q[1]).l;if(!o.l.length)o.att=3}
{const v0=vivre;vivre=(o,dt)=>o.vie?vieDe(o,dt):v0(o,dt)}
// --- les départs et les arrivées, sous nos yeux
let horloge=0;const ARRIVE=new Set();
function londres(dt){quota=0;if(!lance||CINEMA||PAUSE||busy||route)return;V.h=(V.h||0)+dt;if((horloge+=dt)<.5)return;horloge=0;if(!HALTES[cur])return;
  for(const n in TOURNEE){if(!voyage_(n))continue;const la=etapeDe(n),o=G.find(g=>g.n===n&&g.vu);if(o){if(o.vie&&la!==cur&&!o.part){const r=route_(cur,la),e=r&&voisins(cur).find(q=>q.to===r[1]);if(e){o.part=1;o.l=trajet_(o,...e.at).l;if(!o.l.length)o.fini=1;return}}continue}
    if(la!==cur||ARRIVE.has(n))continue;let de=etapeDe(n,-1);if(de===cur)continue;const r=route_(de,cur),e=voisins(cur).find(q=>q.to===r[r.length-2]);if(!e||Math.hypot(e.at[0]-P.x,e.at[1]-P.y)<1.4)continue;ARRIVE.add(n);const ici=cur;Promise.all(['g_'+n,'m_'+n].map(k=>sprite(k).then(s=>[k,s]))).then(l=>{ARRIVE.delete(n);if(cur!==ici||busy||G.some(g=>g.n===n&&g.vu))return;l.forEach(([k,s])=>S[k]=s);const[x,y,z]=pres(...e.at,e.z||palier(...e.at));G.push({n,vie:1,fixe:'g_'+n,pas:'m_'+n,x,y,cz:z,i:G.length+hache(n)%9,d:0,ph:0,att:0,ec:0,k:1,sg:1,vu:1,tr:0,fo:0,v:.8+hache(n)%30/100})}).catch(()=>ARRIVE.delete(n));return}}
