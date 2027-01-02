// ---------- Moteur : décor précalculé + carte de profondeur ----------
const cv=document.getElementById('c'),GO={alpha:false,antialias:false,premultipliedAlpha:true},G2=cv.getContext('webgl2',GO),gl=G2||cv.getContext('webgl',GO);
const $=id=>document.getElementById(id);
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'q');gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const H='precision highp float;';
// rect = x,y,w,h en coordonnées du décor (0..1, y vers le bas) ; cam = x,y,échelles
const VS=H+'attribute vec2 q;uniform vec4 rect,cam;varying vec2 t,s;void main(){t=q;s=rect.xy+q*rect.zw;vec2 c=(s-cam.xy)/cam.zw;gl_Position=vec4(c.x*2.-1.,1.-c.y*2.,0.,1.);}';
const DZ='uniform sampler2D dep;float prof(vec2 p){vec4 d=texture2D(dep,p);return (d.r*65280.+d.g*255.)/65535.*120.;}';
const pBG=prog(VS,H+'varying vec2 t,s;uniform sampler2D img;void main(){gl_FragColor=vec4(texture2D(img,s).rgb,1.);}');
const pSP=prog(VS,H+DZ+'varying vec2 t,s;uniform sampler2D img;uniform vec4 cel;uniform vec3 teinte,chaud;uniform float z,flip,brume,op,voile;uniform vec3 air;void main(){vec2 u=t;if(flip>.5)u.x=1.-u.x;vec4 c=texture2D(img,cel.xy+u*cel.zw,-.7);float vu=step(z-.28,prof(s));if(voile>.5){gl_FragColor=vec4(1.,.86,.52,1.)*c.a*(1.-vu)*.42;return;}c*=vu;if(c.a>.01){vec3 k=c.rgb/c.a;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,1.18);c.rgb=clamp((k-.24)*1.22+.235,0.,1.)*c.a;}c.rgb*=teinte+chaud*(.25+.9*(1.-t.x));c.rgb=mix(c.rgb,air*c.a,brume);gl_FragColor=c*op;}');
const pGL=prog(VS,H+DZ+'varying vec2 t,s;uniform vec4 col;uniform float z,mode;void main(){vec2 d=t*2.-1.;float r=length(d);if(mode>2.5){float p=exp(-r*r*4.)*(1.-smoothstep(.7,1.,r))*step(z-.9,prof(s))*col.a;gl_FragColor=vec4(col.rgb*p,p);return;}float a=mode<.5?exp(-r*r*5.)*(1.-smoothstep(.75,1.,r)):(1.-smoothstep(.25,1.,r));a*=step(z-.9,prof(s));gl_FragColor=vec4(col.rgb*a*col.a,mode>1.5?a*col.a:0.);}');
const pSN=prog(H+'attribute vec2 q;uniform float T,asp,px;uniform vec2 dc;varying float a;void main(){float i=q.x*977.+q.y*131.;float z=.35+.65*fract(i*.7131);vec2 p=vec2(fract(q.x+T*.012*z+sin(T*.6+i)*.012*z-dc.x*z*.9),fract(q.y+T*(.035+.06*z)));gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);gl_PointSize=px*(1.2+3.6*z*z);a=.25+.6*z;}',H+'varying float a;void main(){float r=length(gl_PointCoord*2.-1.);float k=a*(1.-smoothstep(.35,1.,r));gl_FragColor=vec4(vec3(.92,.94,1.)*k,k);}');
const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
const snow=gl.createBuffer(),NS=240;gl.bindBuffer(gl.ARRAY_BUFFER,snow);{const a=new Float32Array(NS*2);for(let i=0;i<NS*2;i++)a[i]=Math.random();gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW)}
gl.enableVertexAttribArray(0);gl.enable(gl.BLEND);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
const loadImg=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(new Error(u));i.src=u});
function tex(im,near,pm){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);const f=near?gl.NEAREST:gl.LINEAR,mip=pm&&G2;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const cache={},sprites={};let PT;
function loadMap(id){const m=MAPS[id];return cache[id]||(cache[id]=Promise.all([loadImg('a/'+m.img+'.webp'),loadImg('a/'+m.img+'_d.png'),fetch('a/'+m.img+'.json').then(r=>r.json())]).then(([a,b,c])=>({img:a,dep:b,cam:c})).catch(e=>{delete cache[id];throw e}))}
const fiches=fetch('a/troupe.json').then(r=>r.json());
// planches : c_ attitude, g_ gestes, b_ mendiant à genoux, m_ marche, r_ course
const fiche=(f,n)=>f[n]||f[n.slice(2)];
const sprite=n=>sprites[n]||(sprites[n]=Promise.all([loadImg('a/'+n+'.webp'),fiches]).then(([i,f])=>({t:tex(i,false,true),...fiche(f,n)})).catch(e=>{delete sprites[n];throw e}));
// ---------- état ----------
let cur=null,M=null,D=null,S={},T=0,fade=1,cible=1,busy=true,lance=false,verrou=null,CW=2,CH=1,cx=.5,cy=.5,vw=1,vh=1;
const P={dir:0,vise:0,x:0,y:0,z:0,flip:0,ph:0,go:0,h:2.45};
const proj=(x,y,z)=>{if(M.warp)[x,y,z]=M.warp(x,y,z);const V=D.cam.view,a=V[0][0]*x+V[0][1]*y+V[0][2]*z+V[0][3],b=V[1][0]*x+V[1][1]*y+V[1][2]*z+V[1][3],d=-(V[2][0]*x+V[2][1]*y+V[2][2]*z+V[2][3]),t=D.cam.tan;return{u:(a/(d*t)+1)/2,v:.5-b/(d*t),d,k:1/(d*t)}}; // k : 1 m = k de la hauteur du décor (rapport 2:1)
const inP=(p,x,y)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const haut=(z,x,y)=>{if(z.a){const[x0,y0,h0]=z.a,[x1,y1,h1]=z.b,l=(x1-x0)**2+(y1-y0)**2;return h0+(h1-h0)*clamp(((x-x0)*(x1-x0)+(y-y0)*(y1-y0))/l,0,1)}return typeof z.z==='function'?(M.img==='gruelle'?z.z(y):z.z(x)):(z.z||0)};

let G=[];const choix=(f,...l)=>l.find(n=>f[n]||(n[0]==='c'&&f[n.slice(2)]));
function solPnj(x,y,z0){if(M.haut)return M.haut(y);let b=null;for(const q of M.zones)if(inP(q.p,x,y)){const h=haut(q,x,y);if(b===null||Math.abs(h-z0)<Math.abs(b-z0))b=h}return b===null?z0:b}
const peuple=(m,f)=>m.gens.map((g,i)=>{const o={...g,i,d:0,ph:i*.37,att:0,ec:0,cz:g.z||0,k:1,sg:1,vu:1,tr:0};
  o.fixe=o.p?choix(f,o.p+'_'+o.n,'g_'+o.n,'c_'+o.n):choix(f,'g_'+o.n,'c_'+o.n);
  if(o.e){o.pas=choix(f,(o.r?'r_':'m_')+o.n,'m_'+o.n);o.att=.1+Math.random()*2}if(o.t){o.pas=choix(f,(o.r?'r_':'m_')+o.n,'m_'+o.n);const a=Math.random();o.x=o.t[0][0]+(o.t[1][0]-o.t[0][0])*a;o.y=o.t[0][1]+(o.t[1][1]-o.t[0][1])*a;if(o.c&&o.r&&o.n==='pip'||o.b){o.x=o.t[0][0];o.y=o.t[0][1]}
    if(o.r&&o.c){o.x=o.t[0][0];o.y=o.t[0][1];o.att=3.2+i%2*.05;o.vu=0}if(o.dep!==undefined){o.x=o.t[0][0];o.y=o.t[0][1];o.att=o.dep;o.vu=o.dep?0:1}}return o});
// promenade libre : un but au hasard si la voie est dégagée, une pause, puis un autre ; les poursuivants visent leur proie
function but(o){if(o.suit!==undefined){const m=G[o.suit];if(m&&libre(o.x,o.y,o.cz,m.x,m.y)){o.bx=m.x-(m.x-o.x)*.12;o.by=m.y-(m.y-o.y)*.12;return Math.hypot(o.bx-o.x,o.by-o.y)>.9}}
  for(let i=0;i<14;i++){const[x,y]=hasard(),l=Math.hypot(x-o.x,y-o.y);if(l>(i<9?4:1.2)&&l<17&&libre(o.x,o.y,o.cz,x,y)){o.bx=x;o.by=y;return true}}return false}
function vivre(o,dt){if(o.stop){o.go=0;return}if(o.e){o.go=0;if(o.att>0){o.att-=dt;if(o.att<=0&&!but(o))o.att=.5;return}const dx=o.bx-o.x,dy=o.by-o.y,l=Math.hypot(dx,dy),pas=o.v*dt;if(l<=pas+.03){o.att=.05+o.s*(.5+Math.random());return}
    o.x+=dx/l*pas;o.y+=dy/l*pas;const h=sol(o.x,o.y,o.cz,-.1);if(h!==null)o.cz+=(h-o.cz)*Math.min(1,dt*12);avance(o,dx,dy,l,dt);if(o.suit!==undefined&&(o.rv=(o.rv||0)+dt)>.5){o.rv=0;but(o)}return}
  if(!o.t)return;o.go=0;if(o.att>0){o.att-=dt;return}o.vu=1;const q=o.t[o.k],dx=q[0]-o.x,dy=q[1]-o.y,l=Math.hypot(dx,dy),pas=o.v*dt;
  if(l<=pas+.02){o.x=q[0];o.y=q[1];if(o.b)o.k=(o.k+1)%o.t.length;else{const n=o.k+o.sg;if(n<0||n>=o.t.length){o.sg=-o.sg;o.k+=o.sg;o.att=o.r&&o.c?o.s:o.s*(.7+Math.random()*.7);if(o.c)o.vu=0}else o.k=n}return}
  o.x+=dx/l*pas;o.y+=dy/l*pas;avance(o,dx,dy,l,dt)}
// s'écarte devant Scrooge, tourne par crans, cadence le pas
function avance(o,dx,dy,l,dt){o.go=1;const px=P.x-o.x,py=P.y-o.y,av=(px*dx+py*dy)/l,la=(px*-dy+py*dx)/l;const but=Math.abs(P.z-(o.cz||0))<1&&av>-.5&&av<1.9&&Math.abs(la)<.75?(la>0?-1:1)*(.78-Math.abs(la)):0;o.ec+=(but-o.ec)*Math.min(1,dt*4);o.nx=-dy/l;o.ny=dx/l;
  const v=Math.round(Math.atan2(dx,-dy)/(Math.PI/4))&7;o.tr+=dt;const e=((v-o.d+12)&7)-4;if(e&&o.tr>.07){o.d=(o.d+Math.sign(e)+8)&7;o.tr=0}
  o.ph+=dt*(o.r?.75+.42*o.v:.42+.62*o.v)}
let bloc=null,sens=1;
function sol(x,y,z0,mg=.18){let best=null;for(const z of M.zones)if(inP(z.p,x,y)){const h=haut(z,x,y);if(Math.abs(h-z0)>=.55||(best!==null&&h<=best))continue;if(!z.e&&M.murs&&M.murs.some(w=>Math.abs(w.z-h)<1&&inP(w.p,x,y)))continue;best=h}if(best===null)return null;for(const o of M.obs||[])if((o[3]===undefined||Math.abs(o[3]-best)<1)&&Math.hypot(x-o[0],(y-o[1])*1.15)<o[2]+mg){bloc=o;return null}return best}
// chemin dégagé en ligne droite, trottoirs et marches compris
function libre(x0,y0,z0,x1,y1){const l=Math.hypot(x1-x0,y1-y0),n=Math.ceil(l/.3);let z=z0;for(let i=1;i<=n;i++){const h=sol(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,z,.3);if(h===null)return false;z=h}return true}
function pres(x,y,z=0){for(let d=0;d<5;d+=.25)for(let a=0;a<6.28;a+=d?.5/d:7){const u=x+Math.cos(a)*d,v=y+Math.sin(a)*d,h=sol(u,v,z,.3);if(h!==null)return[u,v,h]}return[x,y,z]}
const hasard=()=>{for(let i=0;i<60;i++){const x=-15+Math.random()*30,y=-5.5+Math.random()*25,h=sol(x,y,0,.35);if(h!==null&&h<1)return[x,y,h]}return pres(0,0)};
async function entre(id,x,y,de,cast){busy=true;$('load').classList.add('on');
  try{const d=await loadMap(id),m=MAPS[id];if(d.cam.zones&&!m.pret){m.pret=1;m.zones=d.cam.zones;m.murs=d.cam.murs;m.obs=d.cam.obs.slice();m.exits=[];m.portes=[];for(const k in d.cam.pass){const[a,b,z,q]=d.cam.pass[k],e={at:[a,b],z,r:Math.max(1,q*.85),to:k,cote:a<-9?'g':a>9?'d':b<0?'b':'h'};(MAPS[k].neige?m.exits:m.portes).push(e)}if(m.cab)for(const t of[-2.7,-1.35,0,1.35,2.7])m.obs.push([m.cab[0]+t,m.cab[1],.5,0])}const f=await fiches,gens=peuple(cast?{gens:cast}:{gens:presents(id,m.gens)},f),noms=new Set(['c_scrooge']);for(const o of gens){noms.add(o.fixe);if(o.pas)noms.add(o.pas)}if(m.cab)noms.add('k_caleche');if(V.tim){noms.add('g_timmy');noms.add('m_timmy')}const N={};await Promise.all([...noms].filter(Boolean).map(n=>sprite(n).then(s=>N[n]=s).catch(()=>{})));
    for(const n in sprites)if(!noms.has(n)){const s=S[n];delete sprites[n];if(s)gl.deleteTexture(s.t)}S=N;
    if(D){gl.deleteTexture(D.tI);gl.deleteTexture(D.tD)}if(typeof BRUITS!=='undefined')BRUITS.lieu(id,d.img);D={cam:d.cam,tI:tex(d.img),tD:tex(d.dep,true)};M=m;G=gens;cur=id;const ar=de&&[...(m.exits||[]),...(m.portes||[])].find(q=>q.to===de);if(x===undefined||x===null){if(ar&&m.murs){const u=m.exits.includes(ar)?[-ar.at[0],8-ar.at[1]]:[0,0],l=Math.hypot(...u)||1;[x,y]=pres(ar.at[0]+u[0]/l*(ar.r+.5),ar.at[1]+u[1]/l*(ar.r+.5),ar.z||0)}else[x,y]=m.start}P.x=x;P.y=y;P.z=ar&&ar.z||0;if(m.cab&&!m.pretc){m.pretc=1;m.obs=(m.obs||[]).concat([-2.7,-1.35,0,1.35,2.7].map(t=>[m.cab[0]+t,m.cab[1],.5,0]))}
    {const h=sol(x,y,P.z);if(h!==null)P.z=h;else if(m.murs)[P.x,P.y,P.z]=pres(x,y,P.z);else for(const z of m.zones)if(inP(z.p,x,y)){P.z=haut(z,x,y);break}}for(const o of G){if(o.e)[o.x,o.y,o.cz]=hasard();else if(!o.t&&m.murs&&!o.op)[o.x,o.y,o.cz]=pres(o.x,o.y)}
    cx=-1;verrou={x:P.x,y:P.y};$('lieu').textContent=m.title;$('lieu').classList.remove('on');void $('lieu').offsetWidth;$('lieu').classList.add('on');
    [...(m.exits||[]),...(m.portes||[])].forEach(e=>loadMap(e.to).catch(()=>{}))
  }catch(e){$('err').textContent='Le décor ne se charge pas. Vérifiez la connexion puis touchez l’écran.';$('err').classList.add('on');cv.addEventListener('pointerdown',()=>{$('err').classList.remove('on');entre(id,x,y)},{once:true});return}
  $('load').classList.remove('on');busy=false;cible=0;TIM=null;PISTE=null;if(!cast){await joindre();rafraichit();if(lance&&!CINEMA)sauve()}}
// ---------- la calèche ----------
let route=null;const ARRETS=['cornhill','bourse','mayfair','camden','tamise'],NOMS={cornhill:'Cornhill, le comptoir',bourse:'La Bourse',mayfair:'Mayfair',camden:'Camden Town',tamise:'Les quais de la Tamise'};
function ouvre(){const v=$('voy'),d=v.querySelector('div'),bt=(t,f,c)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;if(c)b.className=c;d.append(b)};d.innerHTML='';for(const a of ARRETS)if(a!==cur)bt(NOMS[a],()=>{ferme();route={ph:'part',t:0,to:a};busy=true;loadMap(a).catch(()=>{})});bt('Rester ici',ferme,'non');v.classList.add('on')}
const ferme=()=>$('voy').classList.remove('on');
function voyage(dt){if(!route)return;if(route.ph==='part'&&!route.son){route.son=1;BRUITS.un('cheval',.45,-.3);BRUITS.joue('sabots',.75,0,.86,0,.35)}route.t+=dt;if(route.ph==='part'&&route.t>2.1)cible=1;if(route.ph==='part'&&route.t>2.7){const to=route.to;route={ph:'attend',t:0};entre(to,MAPS[to].cab[0]+.6,MAPS[to].cab[1]-1.2).then(()=>{route={ph:'vient',t:0};busy=true})}else if(route.ph==='vient'&&!route.son&&(route.son=1,BRUITS.joue('sabots',.6,0,.82),0)){}else if(route.ph==='vient'&&route.t>3.1){route=null;busy=false}}
const decal=()=>!route?0:route.ph==='part'?-(Math.max(0,route.t-.35)**2)*1.9:route.ph==='vient'?7*(1-Math.min(1,route.t/2.7))**2:30;
function va(e){if(busy)return;busy=true;cible=1;setTimeout(()=>entre(e.to,e.in?e.in[0]:null,e.in?e.in[1]:null,cur),420)}
// ---------- commandes ----------
const K={},J={on:0,id:0,x:0,y:0,dx:0,dy:0};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K[k]=1;if((k==='enter'||k===' '||k==='e')&&porte)agir();if(k.startsWith('arrow')||k===' ')e.preventDefault()});addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
const stick=$('stick'),knob=$('knob');
cv.addEventListener('pointerdown',e=>{if(J.on||!lance)return;J.on=1;J.id=e.pointerId;J.x=e.clientX;J.y=e.clientY;J.dx=J.dy=0;cv.setPointerCapture(e.pointerId);stick.style.transform=`translate(${J.x}px,${J.y}px)`;knob.style.transform='';stick.classList.add('on')});
cv.addEventListener('pointermove',e=>{if(!J.on||e.pointerId!==J.id)return;J.dx=e.clientX-J.x;J.dy=e.clientY-J.y;const l=Math.hypot(J.dx,J.dy),k=l>46?46/l:1;knob.style.transform=`translate(${J.dx*k}px,${J.dy*k}px)`});
const fin=e=>{if(e.pointerId===J.id){J.on=0;J.dx=J.dy=0;stick.classList.remove('on')}};cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
let porte=null;$('act').addEventListener('click',()=>porte&&agir());const agir=()=>{if(PAUSE||busy||!porte)return;if(porte.pnj)return parler(porte.pnj);if(porte.cab)return ouvre();const e=E_();if(e.porte===porte.to&&e.map===cur&&e.ouvre){PAUSE=1;return e.ouvre().then(()=>{PAUSE=0;if(CINEMA)CINEMA=null})}son_.porte();va(porte)};
function commande(dt){let x=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a||K.q?1:0),y=(K.arrowup||K.w||K.z?1:0)-(K.arrowdown||K.s?1:0);if(J.on){const l=Math.hypot(J.dx,J.dy);if(l>7){const k=Math.min(1,l/44)/l;x=J.dx*k;y=-J.dy*k}}if(window.MAN&&(MAN.x||MAN.y)){x=MAN.x;y=MAN.y}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
  P.go=!busy&&!PAUSE&&!route&&lance&&l>.12?Math.min(1,l):0;if(!P.go)return;const v=2.9*dt;let nx=x*v,ny=y*v*1.35;
  const essai=(a,b)=>{const h=sol(P.x+a,P.y+b,P.z);if(h===null)return false;P.x+=a;P.y+=b;P.z+=(h-P.z)*Math.min(1,dt*14);P.z=Math.abs(h-P.z)<.01?h:P.z;return true};
  // coincé dans un angle : il s'arrête au lieu de trembler d'un côté à l'autre
  const dit_=x*(P.cx||0)+y*(P.cy||0)>.96*Math.hypot(x,y),ax=P.x,ay=P.y,az=P.z;bloc=null;if(essai(nx,ny)){P.co=0;P.sx=P.sy=0}else if(P.co&&dit_){P.go=0;return}else{P.co=0;const pas=Math.hypot(nx,ny),tour=(a,f)=>essai((nx*Math.cos(a)-ny*Math.sin(a))*f,(nx*Math.sin(a)+ny*Math.cos(a))*f);let ok=false;
    if(bloc){const ox=P.x-bloc[0],oy=(P.y-bloc[1])*1.15,ol=Math.hypot(ox,oy)||1,cr=ox*ny-oy*nx;if(Math.abs(cr)>pas*ol*.06)sens=cr>0?1:-1;const tg=k=>essai((-oy*k+ox*.12)/ol*pas,(ox*k+oy*.12)/ol*pas);ok=tg(sens);if(!ok){sens=-sens;ok=tg(sens)}}
    if(!ok)for(const a of[.35,.7,1.05,1.3]){if(tour(a*sens,Math.cos(a)+.12)){ok=true;break}if(tour(-a*sens,Math.cos(a)+.12)){sens=-sens;ok=true;break}}
    const gx=P.x-ax,gy=P.y-ay,n_=Math.hypot(x,y)||1;if(dit_&&gx*(P.sx||0)+gy*(P.sy||0)<0||!ok){P.x=ax;P.y=ay;P.z=az;P.co=1;P.sx=P.sy=0;P.go=0}else{P.sx=gx;P.sy=gy}P.cx=x/n_;P.cy=y/n_}
  P.vise=Math.round(Math.atan2(x,-y)/(Math.PI/4))&7;P.ph+=dt*(.7+1.05*P.go)}
// Scrooge pivote par crans de 45° vers la direction voulue
function tourne(dt){P.tr=(P.tr||0)+dt;const e=((P.vise-P.dir+12)&7)-4;if(e&&P.tr>.05){P.dir=(P.dir+Math.sign(e)+8)&7;P.tr=0}}
function tick(dt){T+=dt;fade+=(cible-fade)*Math.min(1,dt*9);if(!M)return;commande(dt);tourne(dt);for(const o of G)vivre(o,dt);BRUITS.tic(dt);if(P.go&&!CINEMA){const k=Math.floor(P.ph*2);if(k!==P.pk){P.pk=k;BRUITS.pas(P.x,P.y,P.z,1,!M.haut&&Math.abs(P.z-(P.zk??P.z))>.03);P.zk=P.z}}if(TIM&&TIM.go&&!CINEMA){const k=Math.floor(TIM.ph*2);if(k!==TIM.pk){TIM.pk=k;BRUITS.pas(TIM.x,TIM.y,TIM.cz,.34,!M.haut&&Math.abs(TIM.cz-(TIM.zk??TIM.cz))>.03);TIM.zk=TIM.cz}}if(!CINEMA)suit(dt);voyage(dt);if(PISTE&&(PISTE.t+=dt)>11)PISTE=null;
  if(verrou&&Math.hypot(P.x-verrou.x,P.y-verrou.y)>.9)verrou=null;
  if(!busy&&!PAUSE&&!verrou&&P.go)for(const e of M.exits||[])if(Math.hypot(P.x-e.at[0],P.y-e.at[1])<e.r){va(e);break}
  porte=null;if(!busy)for(const p of M.portes||[])if(Math.hypot(P.x-p.at[0],P.y-p.at[1])<1.25&&Math.abs(P.z-(p.z||0))<1)porte=p;if(!porte&&!busy&&M.cab&&Math.abs(P.x-M.cab[0])<3.6&&Math.abs(P.y-M.cab[1])<1.9)porte={cab:1};if(!busy&&!PAUSE&&!route){let b=1.75,q=null;for(const o of G){if(!o.fixe||!o.vu||o.r||o.op>.99&&o.op<1||(o.op&&!LES[o.n]))continue;if(Math.abs((o.cz||0)-P.z)>1)continue;const voulu=(E_().cible?E_().cible():E_().pnj)===o.n,d=Math.hypot(o.x-P.x,(o.y-P.y)*.9)*(voulu?.72:1);if(d<b){b=d;q=o}}if(q&&(!porte||porte.cab&&b<1.3||Math.hypot(P.x-porte.at?.[0],P.y-porte.at?.[1])>b))porte={pnj:q}}if(PAUSE)porte=null;$('act').classList.toggle('mots',!!(porte&&porte.pnj));$('act').classList.toggle('fiacre',!!(porte&&porte.cab));$('act').classList.toggle('on',!!porte);
  // cadrage : le décor couvre l'écran, légèrement rapproché, et suit Scrooge
  let zoom=M.zoom||1.16,pc=null;if(CINEMA){CINEMA.t+=dt;if(CINEMA.c){const k=Math.min(1,CINEMA.t/CINEMA.d),q=k*k*(3-2*k),[a,b]=CINEMA.c,m=i=>a[i]+(b[i]-a[i])*q;zoom=m(3);pc=proj(m(0),m(1),m(2));pc.v+=.06}}const A=cv.width/cv.height;vh=1/zoom;vw=vh*A/2;if(vw>1/zoom){vw=1/zoom;vh=vw*2/A}const p=pc||proj(P.x,P.y,P.z+1.1),tx=clamp(p.u,vw/2,1-vw/2),ty=clamp(p.v-.06,vh/2,1-vh/2);if(cx<0||pc){cx=tx;cy=ty}cx+=(tx-cx)*Math.min(1,dt*4);cy+=(ty-cy)*Math.min(1,dt*4)}
function use(p){gl.useProgram(p.p);return p.u}
function R(u,x,y,w,h){gl.uniform4f(u.rect,x,y,w,h);gl.uniform4f(u.cam,cx-vw/2,cy-vh/2,vw,vh);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
const lum=(x,y)=>{let s=0;for(const l of D.cam.lights||[]){const d=(l[0]-x)**2+(l[1]-y)**2;s+=l[3]/(1+d*.55)}return Math.min(1,s)};
function dessine(){gl.viewport(0,0,cv.width,cv.height);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  let u=use(pBG);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,D.tI);gl.uniform1i(u.img,0);R(u,0,0,1,1);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,D.tD);
  // poussière légère qui flotte aux passages : rues voisines et portes
  u=use(pGL);gl.uniform1i(u.dep,1);gl.blendFunc(gl.ONE,gl.ONE);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.mode,3);const tache=(x,y,z,rx,ry,c)=>{const p=proj(x,y,z);gl.uniform4f(u.col,...c);gl.uniform1f(u.z,p.d-.9);R(u,p.u-p.k*rx*.5,p.v-p.k*ry,p.k*rx,p.k*ry*2)};
  if(!CINEMA)for(const e of [...(M.exits||[]),...(M.portes||[])]){const z=e.z||(M.haut?M.haut(e.at[1]):solPnj(...e.at,0)),g=(M.exits||[]).includes(e)?1.25:.8,s0=e.at[0]*7.3+e.at[1]*3.1;tache(e.at[0],e.at[1],z+.05,g*2.3,g*.5,[.80,.70,.50,.42+.08*Math.sin(T*1.3+s0)]);
    for(let i=0;i<9;i++){const t=(((T*.26+i/9+s0)%1)+1)%1,a=i*2.4+T*.55+t*1.5,q=g*(.25+.65*t);tache(e.at[0]+Math.cos(a)*q,e.at[1]+Math.sin(a)*q*.7,z+.08+t,.45+.75*t,.30+.45*t,[.88,.79,.60,(i%3?.28:.38)*Math.sin(Math.PI*t)])}
    for(let i=0;i<22;i++){const t=(((T*(.13+.05*(i%3))+i*.37+s0)%1)+1)%1,a=i*1.9+T*(.5+.2*(i%2)),q=g*(.2+.8*((i*.61)%1));tache(e.at[0]+Math.cos(a)*q,e.at[1]+Math.sin(a)*q*.7,z+.05+t*1.7,.055,.055,[1,.90,.58,1*Math.sin(Math.PI*t)])}}
  // poussière d'or qui court jusqu'à la prochaine étape
  if(PISTE&&!CINEMA){const l=PISTE.l,t=PISTE.t,tete=t*26,fin_=clamp((11-t)/2,0,1);for(let i=0;i<l.length;i++){if(i>tete)break;const[x,y,z]=l[i],on=clamp((tete-i)/5,0,1)*fin_*clamp(i/4,0,1);if(!on)continue;const a=i*2.4+t*.9,v=.55+.45*Math.sin(t*5-i*.42);if(i%3===0)tache(x,y,z+.07,.95,.24,[1,.72,.26,.42*on*(.6+.4*v)]);tache(x+Math.cos(a)*.16,y+Math.sin(a)*.12,z+.10+.16*(1+Math.sin(i*1.7+t*2)),.13,.13,[1,.90,.55,on*v]);if(i%2)tache(x+Math.cos(a*1.7)*.26,y,z+.12+((t*.5+i*.37)%1)*.7,.08,.08,[1,.95,.72,on*(1-((t*.5+i*.37)%1))])}if(tete<l.length){const[x,y,z]=l[Math.floor(tete)];tache(x,y,z+.35,.9,.55,[1,.86,.46,.75])}}
  // personnages triés du fond vers l'avant
  const L=[];for(const o of G){if(!o.vu||!(o.fixe||o.go&&o.pas))continue;const go=o.go&&o.pas,x=o.x+(o.nx||0)*o.ec,y=o.y+(o.ny||0)*o.ec;if(o.z===undefined){if(o.t)o.cz=solPnj(x,y,o.cz)}L.push({n:go?o.pas:o.fixe,x,y,z:o.cz,f:go?o.d>4:o.f,go,o})}
  if(TIM&&!route&&!CINEMA){const go=TIM.go;L.push({n:go?'m_timmy':'g_timmy',x:TIM.x,y:TIM.y+.03,z:M.haut?M.haut(TIM.y):TIM.cz,f:go?TIM.d>4:0,go,o:TIM})}if(!route&&!CINEMA)L.push({n:'c_scrooge',x:P.x,y:P.y,z:M.haut?M.haut(P.y):P.z,f:0});if(M.cab)L.push({n:'k_caleche',x:M.cab[0]+decal(),y:M.cab[1],z:M.haut?M.haut(M.cab[1]):0,f:0,k:route&&(route.ph==='part'&&route.t>.35||route.ph==='vient'&&route.t<2.6)?1+Math.floor(T*9)%8:0});for(const o of L){o.p=proj(o.x,o.y,o.z)}L.sort((a,b)=>b.p.d-a.p.d);
  for(const o of L){const s=S[o.n];if(!s)continue;const p=o.p,l=lum(o.x,o.y);
    const e=p.k/s.m*s.e,hh=e*s.h,ww=e*s.w/2; // e : hauteur de décor par pixel d'image
    u=use(pGL);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(u.col,0,0,0,o.o&&o.o.op?.2:.62);gl.uniform1f(u.z,p.d-.5);gl.uniform1f(u.mode,2);const sw=p.k*s.o*s.e*.5;gl.uniform1i(u.dep,1);R(u,p.u-sw,p.v-p.k*.125,sw*2,p.k*.215);
    u=use(pSP);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.uniform1i(u.img,0);gl.uniform1i(u.dep,1);
    let col,lig=0;const g=o.o,op=g&&g.op||1;if(o.go){col=(g.d>4?8-g.d:g.d)*6+Math.floor(g.ph*6)%6}else if(g&&o.n==='c_scrooge'){lig=o.f?6:1;o.f=0;col=(T%4.3<.13)?10:8+(Math.sin(T*1.5)>0?1:0)}else if(g){const c=((T+g.i*1.63)%(3.4+g.i%3*.7))<.13;col=o.n[0]==='c'?(c?4:Math.floor((T*.34+g.i*.37)*4)%4):c?6:Math.floor(T*2.6+g.i*1.7)%6}else{lig=P.dir;col=P.go?Math.floor(P.ph*8)%8:(T%4.1<.13&&(P.dir<3||P.dir>5))?10:8+(Math.sin(T*1.5)>0?1:0)}
    if(o.k!==undefined){lig=0;col=o.k}const q=lig*11+col;gl.uniform4f(u.cel,(q%s.c*s.w+.5)/s.W,(Math.floor(q/s.c)*s.h+.5)/s.H,(s.w-1)/s.W,(s.h-1)/s.H);
    const inte=!M.neige,b=inte?.90:.86;if(op<1)gl.uniform3f(u.teinte,.86,1.0,1.16);else gl.uniform3f(u.teinte,b+.20*l,b+.15*l,b+(inte?.06:.14)+.02*l);gl.uniform1f(u.op,op<1?op+.07*Math.sin(T*1.7):1);gl.uniform3f(u.chaud,.24*l,.12*l,.01*l);gl.uniform1f(u.z,p.d);gl.uniform1f(u.flip,o.f);gl.uniform1f(u.brume,M.neige?clamp((p.d-22)*.013,0,.5):0);gl.uniform3f(u.air,.19,.19,.27);gl.uniform1f(u.voile,0);R(u,p.u-e*s.x/2*(o.f?-1:1)-(o.f?ww:0),p.v-e*s.y,ww,hh);if(o.n==='c_scrooge'&&!CINEMA){gl.uniform1f(u.voile,1);R(u,p.u-e*s.x/2*(o.f?-1:1)-(o.f?ww:0),p.v-e*s.y,ww,hh)}}
  // flammes qui vacillent
  u=use(pGL);gl.uniform1i(u.dep,1);gl.blendFunc(gl.ONE,gl.ONE);gl.uniform1f(u.mode,0);(D.cam.lights||[]).forEach((l,i)=>{const p=M.warp?(()=>{const w=M.warp;M.warp=null;const r=proj(l[0],l[1],l[2]);M.warp=w;return r})():proj(l[0],l[1],l[2]);if(p.d<.5)return;const f=.5+.26*Math.sin(T*2.3+i*1.9)+.16*Math.sin(T*5.1+i*3.1)+.08*Math.sin(T*11+i*5.3),r=p.k*(.55+l[3]*.75);gl.uniform4f(u.col,1,.47,.13,(.03+.075*f)*Math.min(1.2,l[3]));gl.uniform1f(u.z,p.d-.6);R(u,p.u-r/2,p.v-r,r,r*2)});
  if(M.neige){u=use(pSN);gl.bindBuffer(gl.ARRAY_BUFFER,snow);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.T,T);gl.uniform2f(u.dc,cx,cy);gl.uniform1f(u.px,cv.height/620);gl.drawArrays(gl.POINTS,0,NS)}
  $('noir').style.opacity=fade<.01?0:fade}
let finesse=0,lent=0,nl=0;// image automatique : baisse d'un cran si l'appareil peine
function taille(){const Q=REG.q==='haute'?[3,1440]:REG.q==='legere'?[1.5,600]:[2,[1080,820,620][finesse]],d=Math.min(devicePixelRatio||1,Q[0]),h=Math.min(innerHeight*d,Q[1]),k=h/innerHeight;cv.width=Math.max(2,Math.round(innerWidth*k));cv.height=Math.max(2,Math.round(h));if(M)cx=-1}
addEventListener('resize',taille);taille();let av=0;function boucle(t){const dt=Math.min(.05,(t-av)/1000||0);av=t;if(lance&&!PAUSE&&!busy&&!CINEMA&&M&&D&&REG.q==='auto'&&finesse<2){lent+=dt;if(++nl>=120){if(lent/nl>.036){finesse++;taille()}lent=nl=0}}tick(dt);if(M&&D)dessine();requestAnimationFrame(boucle)}requestAnimationFrame(boucle);
// musique des promenades, en boucle ; se tait quand on quitte l'écran
const son=new Audio('son/minuit.mp3');son.loop=true;son.preload='auto';noteReg();const joue=()=>{if(lance&&!document.hidden)son.play().catch(()=>addEventListener('pointerdown',joue,{once:true}))};
document.addEventListener('visibilitychange',()=>document.hidden?son.pause():joue());
async function jouer(neuf){if(lance)return;lance=true;son_.ok();joue();const g=!neuf&&memo.lit();$('titre').classList.add('parti');document.body.classList.add('enjeu');
  if(g&&g.v){Object.assign(V,g.v);rafraichit();await entre(MAPS[g.m]?g.m:'comptoir',g.x,g.y);titreLieu();return}
  await CINE.ouverture();await entre('comptoir',2.2,-.3);PAUSE=1;rafraichit();await titre_(1);PAUSE=0;titreLieu();sauve();setTimeout(()=>{if(V.et===0&&!PAUSE)guide()},1800)}
const titreLieu=()=>{const l=$('lieu');l.classList.remove('on');void l.offsetWidth;l.classList.add('on')};
$('jouer').addEventListener('click',()=>{const g=memo.lit();if(g&&g.v.et>0&&![1,2,3,4].some(k=>(memo.lit(k)||{}).t>=g.t))menuTitre('neuve');else jouer(true)});$('sauves').addEventListener('click',()=>menuTitre('sauv'));$('reglages').addEventListener('click',()=>menuTitre('options'));$('suite').addEventListener('click',()=>jouer(false));$('sac').addEventListener('click',sacoche);$('etoile').addEventListener('click',guide);$('dial').addEventListener('pointerdown',()=>{const f=suivant;suivant=null;f&&f()});addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&suivant){const f=suivant;suivant=null;f()}});
function suites(){$('sauves').hidden=![1,2,3,4].some(k=>memo.lit(k))}suites();
{const g=memo.lit();if(g&&g.v&&g.v.et>=0){$('suite').hidden=false;$('suite').querySelector('small').textContent=CH_[ETAPES[Math.min(g.v.et,ETAPES.length-1)].ch][0]+' · '+(MAPS[g.m]||{title:''}).title}}
const debut=d=>{entre('cornhill',...MAPS.cornhill.start).then(async()=>{$('jouer').disabled=false;fetch('son/intro.mp4').catch(()=>{});$('suite').disabled=$('sauves').disabled=$('reglages').disabled=false;if(d&&d.l&&d.v){Object.assign(V,d.v);lance=true;$('titre').classList.add('parti');document.body.classList.add('enjeu');await entre(d.map,d.x,d.y);rafraichit()}})};
window.claude?.hot?.snapshot?.(()=>({map:cur,x:P.x,y:P.y,l:lance&&!CINEMA,v:V}));window.claude?.hot?.ready?window.claude.hot.ready(debut):debut(window.claude?.hot?.data);
