(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>'https://wa.me/5581981094953?text='+encodeURIComponent(t);
$$('a[data-msg]').forEach(a=>{a.href=wa(a.dataset.msg);a.target='_blank';a.rel='noopener'});

/* abertura: a rolagem abre um círculo que revela a próxima cor */
const giro=$('.giro'),imgs=$$('.quadro img'),aro=$('.aro'),quadro=$('.quadro'),btns=$$('.cores button');
const solto=matchMedia('(max-height:559px),(prefers-reduced-motion:reduce)');
const clamp=v=>Math.min(1,Math.max(0,v)),ease=t=>t*t*(3-2*t);
let alvo=0,atual=0,rodando=false,ativo=0;
const marca=i=>{if(i===ativo)return;ativo=i;btns.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
function pinta(p){
  const t=[ease(clamp((p-.18)/.24)),ease(clamp((p-.58)/.24))];
  const w=quadro.clientWidth,h=quadro.clientHeight,max=Math.hypot(w/2,h*.6);
  let r=0,o=0;
  t.forEach((v,i)=>{imgs[i+1].style.clipPath=`circle(${v*max}px at 50% 57%)`;if(v>0&&v<1){r=v*max;o=Math.min(1,(1-v)*4,v*8)}});
  aro.style.width=aro.style.height=r*2+'px';aro.style.opacity=o;
  marca(t[1]>.5?2:t[0]>.5?1:0);
}
const percurso=()=>giro.offsetHeight-$('.pino').offsetHeight;
const topo=()=>giro.getBoundingClientRect().top+scrollY-$('.top').offsetHeight;
function loop(){
  atual+=(alvo-atual)*.14;
  if(Math.abs(alvo-atual)<.001){atual=alvo;rodando=false}
  pinta(atual);if(rodando)requestAnimationFrame(loop);
}
function rola(){
  if(solto.matches)return;
  alvo=clamp((scrollY-topo())/percurso());
  if(!rodando&&alvo!==atual){rodando=true;requestAnimationFrame(loop)}
}
const escolhe=i=>{imgs.forEach((im,k)=>{if(k)im.style.clipPath=`circle(${k<=i?150:0}% at 50% 57%)`});marca(i)};
btns.forEach(b=>b.addEventListener('click',()=>{
  const i=+b.dataset.i;
  if(solto.matches)escolhe(i);else scrollTo({top:topo()+[0,.5,.95][i]*percurso(),behavior:'smooth'});
}));
addEventListener('scroll',rola,{passive:true});addEventListener('resize',()=>{rola();if(!solto.matches)pinta(atual)});
rola();

/* comparador */
const cmp=$('.compara');cmp.querySelector('input').addEventListener('input',e=>cmp.style.setProperty('--x',e.target.value+'%'));

/* medidas */
const textos={lente:'Largura de cada lente: 49 mm.',ponte:'Ponte, o espaço entre as lentes sobre o nariz: 21 mm.',haste:'Comprimento da haste até atrás da orelha: 145 mm.'};
$$('.numeros button').forEach(b=>b.addEventListener('click',()=>{
  $$('.numeros button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('.leitor svg').dataset.m=b.dataset.m;$('.explica').textContent=textos[b.dataset.m];
}));

/* pedido */
$('#pedido').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,n=f.n.value.trim();
  window.open(wa(`Olá!${n?' Sou '+n+'.':''} ${f.a.value}`),'_blank','noopener');
});

/* conteúdo com data para sair */
$$('[data-until]').forEach(el=>{el.hidden=Date.now()>=Date.parse(el.dataset.until)});
})();
