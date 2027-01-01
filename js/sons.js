// ---------- Les bruits de Londres : ambiances par lieu, pas selon le sol, argent, portes, calèche (enregistrements libres, voir README) ----------
const BRUITS=(()=>{const B={},EN={},NB={neige:8,bois:8,marches:6,pave:8,tapis:5,corbeau:3,mouette:3,rire:4,toux:4,grince:4,volee:2,papier:2,piece:2,chien:2,chaine:2,croque:2,porte:2};let G=null,A=null,T=[],der={},duck=1,fond=null;
 // b : fonds continus [nom, volume] ; i : bruits de passage [nom, de, à (secondes), volume, lointain ?]
 const AMB={
  cornhill:{b:[['vent',.34],['foule',.26]],i:[['sabots',22,50,.16,1],['glas',45,80,.20,1],['chien',30,70,.10,1],['rire',35,80,.10,1],['toux',50,110,.10,1]]},
  marche:{b:[['foule',.95],['couverts',.16],['vent',.14]],i:[['rire',9,22,.20],['piece',7,18,.16],['toux',25,60,.12],['chien',25,60,.14,1],['glas',60,100,.16,1],['cheval',40,90,.13,1]]},
  ruelle:{b:[['vent',.40],['bise',.16]],i:[['chat',30,70,.14,1],['grince',18,45,.14],['toux',40,90,.10,1],['glas',60,110,.14,1]]},
  cour:{b:[['bise',.44],['vent',.26]],i:[['corbeau',18,45,.18,1],['grince',16,38,.16],['glas',50,90,.22,1]]},
  bourse:{b:[['vent',.34],['foule',.34]],i:[['sabots',16,36,.22,1],['cheval',25,60,.16,1],['volee',60,110,.13,1],['toux',50,110,.10,1]]},
  camden:{b:[['vent',.40],['bise',.10]],i:[['rire',14,34,.17,1],['chien',20,50,.16,1],['glas',45,90,.18,1]]},
  mayfair:{b:[['vent',.34],['foule',.12]],i:[['sabots',18,40,.20,1],['volee',45,90,.15,1],['cheval',35,80,.14,1]]},
  sept:{b:[['bise',.30],['foule',.20],['vent',.16]],i:[['toux',9,22,.24],['bebe',28,65,.13,1],['chien',18,42,.18,1],['grince',20,45,.13],['rire',45,90,.10,1]]},
  tamise:{b:[['eau',.80],['vent',.30]],i:[['mouette',9,22,.20,1],['grince',10,26,.18],['glas',50,90,.15,1],['chaine',28,60,.10,1]]},
  cimetiere:{b:[['bise',.62],['choeur',.13]],i:[['corbeau',8,22,.26,1],['glas',26,50,.26,1],['grince',20,45,.13]]},
  comptoir:{b:[['horloge',.55],['feu',.34],['vent',.07]],i:[['papier',14,34,.12],['grince',26,60,.10],['sabots',35,80,.06,1]],sol:'bois'},
  hall:{b:[['horloge',.60],['bise',.20],['feu',.20]],i:[['grince',11,28,.17],['glas',50,90,.10,1]],sol:'pave',haut:'bois'},
  cratchit:{b:[['feu',.75],['couverts',.16]],i:[['rire',16,40,.15],['toux',45,100,.07],['grince',30,70,.08]],sol:'bois'},
  taverne:{b:[['taverne',.95],['feu',.32],['couverts',.28]],i:[['rire',7,18,.28],['piece',14,34,.13],['toux',24,60,.14],['verre',12,30,.14]],sol:'bois'},
  fred:{b:[['feu',.50],['horloge',.26]],i:[['rire',24,60,.12],['sabots',45,90,.06,1]],sol:'bois',haut:'tapis'},
  fezziwig:{b:[['feu',.45],['bise',.16]],i:[['grince',14,34,.16]],sol:'bois'},
  joe:{b:[['feu',.30],['horloge',.34],['bise',.12]],i:[['chaine',16,38,.12],['grince',14,34,.15],['toux',22,50,.18],['piece',20,48,.11]],sol:'bois'}};
 const charge=n=>B[n]||(B[n]=fetch('son/b/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((ok,non)=>son_.ok().decodeAudioData(a,ok,non))).catch(()=>{delete B[n];return null}));
 const hasard=n=>{const k=NB[n];if(!k)return n+(['glas','sabots','cheval','chat','bebe','toc'].includes(n)?SEUL[n]??'1':'');let i;do i=1+(Math.random()*k|0);while(k>1&&i===der[n]);der[n]=i;return n+i},SEUL={sabots:''};
 const o={AMB,niveau:0,
  joue(n,v=.5,pan=0,r=1,loin=0,apres=0){const c=son_.ok();if(!c||!REG.ef||document.hidden)return;charge(n).then(b=>{if(!b)return;const s=c.createBufferSource(),g=c.createGain();let q=g;s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);if(loin){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1900;g.connect(f);q=f}if(c.createStereoPanner&&pan){const p=c.createStereoPanner();p.pan.value=Math.max(-.9,Math.min(.9,pan));q.connect(p);q=p}q.connect(son_.m);s.start(c.currentTime+apres);o.dernier=n})},
  un(n,v,pan,r,loin,apres){o.joue(n==='verre'?'bois_verre1':hasard(n),v,pan,r,loin,apres)},
  // on change de lieu : les fonds se fondent l'un dans l'autre
  lieu(id,img){A=AMB[id]||{b:[],i:[]};T=(A.i||[]).map(q=>q[1]*.3+Math.random()*(q[2]-q[1])*.6);fond=null;if(img&&!A.sol)try{const c=document.createElement('canvas');c.width=384;c.height=192;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,384,192);fond=x.getImageData(0,0,384,192).data}catch(e){}
   const c=son_.ok();if(!c)return;if(!G){G=c.createGain();G.gain.value=1;G.connect(son_.m)}const v=Object.fromEntries(A.b);
   for(const k in EN)if(!v[k]){const e=EN[k];delete EN[k];e.mort=1;if(e.g){e.g.gain.setTargetAtTime(0,c.currentTime,.5);setTimeout(()=>{try{e.s.stop()}catch(_){}},2800)}}
   for(const k in v){let e=EN[k];if(e){e.v=v[k];if(e.g)e.g.gain.setTargetAtTime(v[k],c.currentTime,.6);continue}e=EN[k]={v:v[k]};charge(k).then(b=>{if(!b||e.mort)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;s.loopStart=.5;s.loopEnd=.5+Math.round((b.duration-1)*10)/10;if(s.loopEnd>b.duration)s.loopEnd=b.duration-.02;g.gain.value=0;s.connect(g);g.connect(G);s.start(0,.5+Math.random()*(s.loopEnd-1));g.gain.setTargetAtTime(e.v,c.currentTime,.8);e.s=s;e.g=g})}},
  sol(x,y,z){if(!A)return'bois';if(A.sol)return z>1&&A.haut?A.haut:A.sol;if(!fond)return'neige';const p=proj(x,y,z),i=Math.round(p.u*383),j=Math.round(p.v*191);if(i<1||j<1||i>382||j>190)return'neige';let l=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=((j+a)*384+i+b)*4;l+=fond[k]+fond[k+1]+fond[k+2]}return l/27>104?'neige':'pave'},
  pas(x,y,z,v=1,monte=0){const s=monte?'marches':o.sol(x,y,z),p=proj(x,y,z);o.solDer=s;const g={neige:.40,bois:.34,marches:.24,pave:.26,tapis:.20}[s]*v*(.85+Math.random()*.3);o.un(s,g,(p.u-.5)*.7,.94+Math.random()*.12)},
  tic(dt){if(!A||!lance)return;const d=document.getElementById('dial').classList.contains('on')||CINEMA?.55:1;if(G&&d!==duck){duck=d;G.gain.setTargetAtTime(d,son_.c.currentTime,.35)}if(document.hidden||CINEMA)return;(A.i||[]).forEach((q,i)=>{if((T[i]-=dt)<0){T[i]=q[1]+Math.random()*(q[2]-q[1]);if(q[3])o.un(q[0],q[3]*(.75+Math.random()*.5)*d,(Math.random()-.5)*1.5,.95+Math.random()*.1,q[4])}})}};
 o.etat=()=>({fonds:Object.keys(EN).filter(k=>EN[k].g),charges:Object.keys(B).length});
 document.addEventListener('visibilitychange',()=>{const c=son_.c;if(c)document.hidden?c.suspend():c.resume()});return o})();
