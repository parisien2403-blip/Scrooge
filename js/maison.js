// ---------- Ouverture : paysage, plein écran, et le logo de La Maison Bouks avant la page de garde ----------
// Android : plein écran puis verrouillage en paysage. iPhone : pas de verrouillage possible, l'écran « Tourne ton téléphone » prend le relais.
async function plein(){try{const d=document.documentElement;if(matchMedia('(pointer:coarse)').matches&&!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(e){}try{await screen.orientation.lock('landscape')}catch(e){}}
(()=>{const m=document.getElementById('maison'),v=m.querySelector('video'),p=m.querySelector('p'),t=document.getElementById('tourne'),droit=matchMedia('(max-aspect-ratio:9/10)');let fini=false,lu=false,garde=0;
  const fin=()=>{if(fini)return;fini=true;clearTimeout(garde);try{sessionStorage.setItem('maison-vue','1')}catch(e){}m.classList.add('fini');setTimeout(()=>{v.pause();m.remove()},750)};
  window.finMaison=fin;
  const lance_=()=>{if(fini||lu||droit.matches)return;v.play().then(()=>{lu=true;p.hidden=true},()=>{p.hidden=false})};
  let vue=false;try{vue=sessionStorage.getItem('maison-vue')}catch(e){}if(vue){fini=true;m.remove()}
  v.addEventListener('ended',()=>setTimeout(fin,350));v.addEventListener('error',fin);v.addEventListener('playing',()=>{clearTimeout(garde);garde=setTimeout(fin,14000)});
  m.addEventListener('click',()=>{plein();if(lu)fin();else lance_()});
  t.addEventListener('click',()=>plein().then(lance_));droit.addEventListener('change',()=>{if(droit.matches){if(lu&&!fini)v.pause()}else if(lu&&!fini)v.play().catch(()=>{});else lance_()});
  document.getElementById('titre').addEventListener('click',e=>{if(e.target.closest('button'))plein()});lance_()})();
