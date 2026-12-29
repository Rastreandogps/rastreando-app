/* CARTÃO DE ANO-NOVO 2027 (28-29/12/2026, pedido do dono). Arquivo à parte de propósito: se falhar, o app segue igual.
   - ETAPA DE TESTE: CLIENTES=false -> só o administrador vê, toda vez que abre o app.
   - Quando o dono liberar: CLIENTES=true -> cada cliente vê UMA vez por aparelho e login, de 31/12 às 20h até o fim de 01/01 (horário do Rio).
   - Nunca aparece: na tela de entrada, com a digital/Face ID pedindo, com outra janela aberta ou para quem está com o acesso suspenso.
   - Depois de 02/01/2027 não aparece para ninguém. */
(function(){ try{
  var CLIENTES=false, INI=Date.parse('2026-12-31T20:00:00-03:00'), FIM=Date.parse('2027-01-02T00:00:00-03:00');
  if(Date.now()>=FIM) return;
  var t0=Date.now(), feito=false, raf=0;
  function chave(){ return 'rg_anonovo27_'+String(lsGet('rg_email')||'').trim().toLowerCase() }
  function visto(){ try{ return localStorage.getItem(chave())==='1' }catch(e){ return false } }
  function pode(){
    if(document.hidden || !auth || Date.now()>=FIM) return false;
    if(document.querySelector('#login.show,#bioLock.show,.modal.show,.pcav.show')) return false;
    if(ehAdmin && !VER.on) return Date.now()-t0>2500;
    if(!CLIENTES || VER.on || Date.now()<INI || visto()) return false;
    if(bloqueioNivel==='bloqueado') return false;
    return Date.now()-t0>9000; /* tempo de saber se o acesso está suspenso */
  }
  function fogos(cv,k){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var x=cv.getContext('2d'), d=Math.min(2,window.devicePixelRatio||1), W=innerWidth, H=innerHeight, P=[], CO=['#f0c75e','#ffffff','#8fc0ff'], ini=performance.now(), prox=0;
    cv.width=W*d; cv.height=H*d; x.setTransform(d,0,0,d,0,0); var r=k.getBoundingClientRect();
    function boom(){ var cx=r.left+r.width*(.12+Math.random()*.76), cy=Math.max(24,r.top+r.height*(-.06+Math.random()*.22)), c=CO[Math.floor(Math.random()*3)];
      for(var i=0;i<40;i++){ var a=i/40*6.283, s=.9+Math.random()*1.5; P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:c}) } }
    (function f(t){ var q=t-ini; if(q<4200&&q>=prox){ boom(); prox=q+420 }
      x.clearRect(0,0,W,H);
      P.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.vy+=.016; p.vx*=.985; p.l-=.016; if(p.l>0){ x.globalAlpha=p.l; x.fillStyle=p.c; x.beginPath(); x.arc(p.x,p.y,1.8,0,6.3); x.fill() } });
      x.globalAlpha=1; P=P.filter(function(p){ return p.l>0 });
      if(q<4200||P.length) raf=requestAnimationFrame(f) })(ini);
  }
  function abrir(){
    var st=document.createElement('style');
    st.textContent='#anv{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1900;background:rgba(6,11,28,.66);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .3s}#anv.on{opacity:1}'+
      '#anv .anc{width:100%;max-width:370px;max-height:100%;overflow:auto;box-sizing:border-box;border-radius:22px;background:#010f37 url(icv/ano-novo-2027.webp) top/100% auto no-repeat;border:1px solid rgba(240,199,94,.55);box-shadow:0 18px 50px rgba(0,0,0,.45);padding:calc(min(100vw - 36px,370px)*.56) 22px 20px;text-align:center;color:#fff}'+
      '#anv small{display:block;font-size:clamp(20px,6.2vw,24px);font-weight:600;line-height:1.2;color:#f0c75e;letter-spacing:.02em}#anv h2{margin:0 0 6px;font-size:clamp(44px,14vw,56px);line-height:1.05;font-weight:800;color:#fff}'+
      '#anv p{margin:0 auto;max-width:300px;font-size:16px;line-height:1.45;color:#e3e9f8;text-wrap:balance}#anv button{margin-top:16px;width:100%;min-height:48px;border:0;border-radius:13px;background:#f0c75e;color:#2b1d00;font-family:inherit;font-weight:700;font-size:17px;cursor:pointer}'+
      '#anv canvas{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none}';
    var v=document.createElement('div'); v.id='anv';
    v.innerHTML='<div class="anc" role="dialog" aria-modal="true" aria-label="Feliz Ano Novo 2027"><small>Feliz Ano Novo</small><h2>2027</h2><p>Obrigado por confiar na Rastreando GPS. Que seja um ano de paz e de bons caminhos.</p><button type="button">Obrigado!</button></div><canvas aria-hidden="true"></canvas>';
    function fechar(){ cancelAnimationFrame(raf); document.removeEventListener('keydown',tecla); if(!(ehAdmin&&!VER.on)) try{ localStorage.setItem(chave(),'1') }catch(e){} v.classList.remove('on'); setTimeout(function(){ v.remove(); st.remove() },320) }
    function tecla(e){ if(e.key==='Escape') fechar() }
    v.querySelector('button').onclick=fechar; document.addEventListener('keydown',tecla);
    document.head.appendChild(st); document.body.appendChild(v);
    requestAnimationFrame(function(){ v.classList.add('on'); fogos(v.querySelector('canvas'),v.querySelector('.anc')) });
  }
  var img=null, iv=setInterval(function(){ try{
    if(feito) return clearInterval(iv);
    if(Date.now()>=FIM) return clearInterval(iv);
    if(!pode()) return;
    if(!img){ img=new Image(); img.onerror=function(){ clearInterval(iv) }; img.src='icv/ano-novo-2027.webp'; return } /* sem a arte, não abre */
    if(!img.complete || !img.naturalWidth) return;
    feito=true; clearInterval(iv); abrir();
  }catch(e){ clearInterval(iv) } },700);
}catch(e){} })();
