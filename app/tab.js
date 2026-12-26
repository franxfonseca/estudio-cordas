// Modo Tab: a tablatura escrita, compasso a compasso, com um cursor no tempo da musica. So treino: nao vale para passar
// treino = a musica foi aberta pelo Treino do menu: sempre na tab, no quarto, e as setas andam por ela
let treino=false,soTab=false,folhaDe='',folhaTab=null,rolaTab=0,puxada=0,ultTab=0;
const naTab=()=>$('btab').classList.contains('on');
// tocou em qualquer visao que nao seja o Braco: a partida nao vale
const valePassar=c=>!pulou&&!soTab&&c.f.length===grupos.length;
const marcaTab=()=>{if(tocando&&(naTab()||$('visao').value==='tab'))soTab=true};
function modoTab(liga){$('btab').classList.toggle('on',liga);$('btab').setAttribute('aria-pressed',liga);$('jogo').classList.toggle('natab',liga);$('jogo').classList.toggle('treino',treino);puxada=0;folhaDe=''}
botao('btab',()=>modoTab(!naTab()));

// Compassos com a posicao de cada nota; trechos longos sem nota viram um compasso so, com o numero de compassos de pausa
function compassosTab(){
  const ini=(D.batidas||[]).filter(b=>b[1]).map(b=>b[0]),l=[];
  if(!ini.length)for(let t=0;t<dur;t+=2)ini.push(t);
  if(D.notas[0]?.t<ini[0]-.05)ini.unshift(Math.min(0,D.notas[0].t));
  ini.forEach((a,i)=>{const b=ini[i+1]??Math.max(dur,a+.5);if(b>0)l.push({n:i+1,a,b,notas:[]})});
  let k=0;for(const x of grupos){while(k<l.length-1&&x.t>=l[k+1].a-.04)k++;l[k]?.notas.push(x)}
  const r=[];for(const c of l){const u=r.at(-1);if(!c.notas.length&&u&&!u.notas.length&&!D.secoes.some(s=>Math.abs(s.t-c.a)<.05&&!/^Compassos/.test(s.nome))){u.b=c.b;u.pausa++}else r.push({...c,pausa:c.notas.length?0:1})}
  return r}
function montaTab(L,num){
  const cs=compassosTab();
  for(const c of cs){const g=c.notas.map(x=>x.t).slice(1).map((t,i)=>t-c.notas[i].t).sort((a,b)=>a-b),m=g[Math.floor(g.length*.15)]||c.b-c.a;
    const larg=c.notas.some(x=>x.notas.some(n=>n.f>9))?1.75:1.35;c.w=Math.max(num*(c.pausa>1?12:7),Math.min(L*.98,num*2+num*larg*(c.b-c.a)/m))}
  const linhas=[];let at=[],s=0;for(const c of cs){if(at.length&&s+c.w>L){linhas.push(at);at=[];s=0}at.push(c);s+=c.w}if(at.length)linhas.push(at);
  linhas.forEach((q,j)=>{const k=Math.min(L/q.reduce((s,c)=>s+c.w,0),j===linhas.length-1?1.5:9);let x=0;for(const c of q){c.x=x;c.w*=k;c.l=j;x+=c.w}q.fim=x});
  const de=new Map();for(const c of cs)for(const x of c.notas)de.set(x,c);
  return {linhas,cs,de}}
const xTab=(c,t,num)=>{const p=num*1.35;return c.x+p+(c.w-p-num*.35)*Math.max(0,Math.min(1,(t-c.a)/(c.b-c.a)))};

// so linhas inteiras: a altura se ajusta para nenhuma sair cortada embaixo
function areaTab(W,H,NC){const y0=banda?H*.43:Math.max(110,H*.15),y1=H-34,q=NC-1+3.2,cabe=Math.max(1,Math.round((y1-y0)/(q*Math.max(16,Math.min(25,H*.0235))))),alt=(y1-y0)/cabe,e=Math.min(26,alt/q);return {e,num:e*.92,x0:W*.03+34,L:W*.94-34-90,y0,y1,alt,NC,cabe}}
function desenhaTab(t,W,H){
  const NC=D.cordas.length,A=areaTab(W,H,NC),{e,num,x0,L,y0,y1,alt,cabe}=A,id=[musica.pasta,parte.id,W,H,NC].join();
  if(id!==folhaDe||!folhaTab||folhaTab.D!==D){folhaTab=montaTab(L,num);folhaTab.D=D;folhaDe=id;rolaTab=-1}
  const F=folhaTab,ms=performance.now(),at=F.cs.findLast(c=>c.a<=t+.001)||F.cs[0];if(!at)return;
  // a linha que esta tocando fica no alto e as proximas embaixo; parado, a roda do mouse folheia
  const max=Math.max(0,F.linhas.length-cabe);if(tocando)puxada=0;
  const alvo=Math.max(0,Math.min(max,at.l+puxada));puxada=Math.max(-at.l,Math.min(Math.max(0,max-at.l),puxada));
  rolaTab=rolaTab<0||parado.matches?alvo:rolaTab+(alvo-rolaTab)*(1-Math.exp(-Math.min(100,ms-ultTab)/90));ultTab=ms;F.A=A;
  const topo=j=>y0+e*2.3+(j-rolaTab)*alt,yC=(j,c)=>topo(j)+c*e; // mizona em cima, como no Braco
  g.save();g.beginPath();g.rect(0,y0,W,y1-y0);g.clip();g.textBaseline='middle';
  F.linhas.forEach((q,j)=>{const y=topo(j);if(y>y1+e||y+alt<y0)return;const b=y+(NC-1)*e,luz=j===at.l?1:.8;
    if(j===at.l){g.fillStyle='#ffffff12';g.fillRect(x0+at.x,y-e*.6,at.w,(NC-1)*e+e*1.2)}
    for(let c=0;c<NC;c++){g.globalAlpha=.62*luz;g.fillStyle=corDe(c);g.fillRect(x0,yC(j,c)-.75,q.fim,1.5);g.globalAlpha=luz;g.font=`600 ${num*.8}px "Segoe UI"`;g.textAlign='right';g.fillText(TOM[D.cordas[c]%12],x0-10,yC(j,c))}
    g.globalAlpha=1;g.fillStyle='#8d8d8d';g.fillRect(x0,y,1.5,(NC-1)*e);
    for(const c of q){const X=x0+c.x;g.fillStyle='#8d8d8d';g.fillRect(X+c.w-1,y,1.5,(NC-1)*e);g.font=`400 ${num*.62}px "Segoe UI"`;g.textAlign='left';g.fillText(c.n,X+3,y-e*.85);
      const s=D.secoes.find(s=>s.t>=c.a-.06&&s.t<c.b-.06&&!/^Compassos/.test(s.nome));if(s){g.fillStyle='#fff';g.font=`600 ${num*.74}px "Segoe UI"`;g.fillText(s.nome,X+3+num*1.5,y-e*.9,Math.max(num*4,c.w-num*1.6))}
      if(c.pausa){g.fillStyle='#c4c4c4';g.font=`600 ${num*.8}px "Segoe UI"`;g.textAlign='center';const m=y+(NC-1)*e/2,T=c.pausa>1?c.pausa+' compassos de pausa':'pausa',w=g.measureText(T).width+16;g.fillStyle='#050505';g.fillRect(X+c.w/2-w/2,m-num*.7,w,num*1.4);g.fillStyle='#c4c4c4';g.fillText(T,X+c.w/2,m)}
      for(const g0 of c.notas)grupoTab(c,g0,j,F,A,yC,t)}
  });
  if(at){const X=x0+xTab(at,t,num),y=topo(at.l);g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=10;g.fillRect(X-1.5,y-e*.7,3,(NC-1)*e+e*1.4);g.shadowBlur=0}
  g.restore();
  g.fillStyle='#b9b9b9';g.font=`400 ${Math.max(14,H*.017)}px "Segoe UI"`;g.textAlign='left';g.textBaseline='middle';g.fillText(treino?'Espaço: tocar e pausar.  ← →: compasso.  ↑ ↓: linha.  Clique num compasso para ir até ele.':'Modo Tab, só para treinar. Para passar a música, toque no Braço.',x0,H-17)}
function grupoTab(c,x,j,F,A,yC,t){
  const {e,num,x0}=A,X=x0+xTab(c,x.t,num),ns=x.notas,ok=x.r==='ok',errou=x.r==='x';
  // notas juntas: o mesmo envoltorio transparente da pista
  if(ns.length>1){const ys=ns.map(n=>yC(j,n.c)),a=Math.min(...ys)-num*.62,b=Math.max(...ys)+num*.62,w=num*(ns.some(n=>n.f>9)?1.6:1.3);g.beginPath();g.roundRect(X-w/2,a,w,b-a,num*.6);g.fillStyle=errou?'#77777730':'#ffffff26';g.fill();g.strokeStyle=errou?'#777':'#ffffff80';g.lineWidth=1;g.stroke()}
  for(const n of ns){const Y=yC(j,n.c),cor=errou?'#8a8a8a':corDe(n.c),T=n.x?'X':String(n.f),w=num*(T.length>1?1.3:.95),h=num*1.02;
    // nota longa: um traco ate onde ela dura
    if(n.d-n.t>.4){const fim=x0+Math.min(c.x+c.w-3,xTab(c,n.d,num));if(fim>X+w){g.globalAlpha=.55;g.fillStyle=cor;g.fillRect(X+w/2,Y-num*.13,fim-X-w/2,num*.26);g.globalAlpha=1}}
    // slide, hammer e pull-off, quando a nota de origem esta na mesma linha
    const de=n.o&&F.de.get(n.o.g);if(de&&de.l===j&&n.l){const Xo=x0+xTab(de,n.o.t,num)+num*.5,Xf=X-num*.5;g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();
      if(n.l==='s'||n.l==='S'){const s=n.f>n.o.f?1:-1;g.moveTo(Xo,Y+s*num*.32);g.lineTo(Xf,Y-s*num*.32);g.stroke()}
      else{const y=Y-num*.55;g.moveTo(Xo-num*.3,y);g.quadraticCurveTo((Xo+Xf)/2,y-num*.6,Xf+num*.3,y);g.stroke();g.fillStyle='#fff';g.font=`600 ${num*.55}px "Segoe UI"`;g.textAlign='center';g.fillText(n.l.toUpperCase(),(Xo+Xf)/2,y-num*.62)}}
    g.beginPath();g.roundRect(X-w/2,Y-h/2,w,h,h*.42);g.fillStyle=ok?corDe(n.c,VIVA):'#050505';g.fill();
    g.fillStyle=ok?'#000':errou?'#8a8a8a':t>x.t+.12?'#cfcfcf':'#fff';g.font=`700 ${num}px Bahnschrift,"Segoe UI"`;g.textAlign='center';g.fillText(T,X,Y+num*.05)}}

// Treino: anda de compasso em compasso ou de linha em linha, tocando ou parado. No meio do compasso, voltar primeiro vai ao comeco dele
function anda(d,linha){
  const cs=folhaTab?.D===D&&folhaTab?.cs;if(!treino||!cs||$('play').disabled)return;
  const b=agora(),i=Math.max(0,cs.findLastIndex(c=>c.a<=b+.03));let c;
  if(linha)c=cs.find(c=>c.l===Math.max(0,Math.min(folhaTab.linhas.length-1,cs[i].l+d)));
  else c=cs[Math.max(0,Math.min(cs.length-1,i+(d<0&&b-cs[i].a>(tocando?.7:.05)?0:d)))];
  puxada=0;pula(Math.max(0,c.a))}
botao('tras',()=>anda(-1));botao('frente',()=>anda(1));$('pos').addEventListener('pointerup',()=>$('pos').blur());

// Clique num compasso: a musica vai para ele. Roda do mouse: folheia com a musica parada
$('c').addEventListener('click',ev=>{if(!naTab()||!folhaTab?.A||$('play').disabled)return;const {x0,y0,y1,e,alt,L}=folhaTab.A,j=Math.floor((ev.clientY-y0-e*.8)/alt+rolaTab),x=ev.clientX-x0;if(ev.clientY<y0||ev.clientY>y1||x<-10||x>L+10)return;
  const c=folhaTab.linhas[j]?.find(c=>x<c.x+c.w);if(c){puxada=0;pula(Math.max(0,c.a))}});
addEventListener('wheel',ev=>{if(!$('jogo').hidden&&naTab()&&!tocando&&!ev.target.closest('.painel'))puxada+=Math.sign(ev.deltaY)},{passive:true});
