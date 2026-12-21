{
{const L=document.getElementById("lights");if(L){const C=["#f2c76b","#d6475a","#7fa36a","#f2c76b","#86a9d1"],Y=[18,29,37,40,37,29];let p="",b="";for(let i=0;i<=24;i++){const x=i*50,y=Y[i%6];p+=(i?" ":"M")+x+" "+y;const c=C[i%5];b+=`<g class="bl" style="animation-delay:${(i%5)*0.45}s"><circle cx="${x}" cy="${y+7}" r="9" fill="${c}" opacity=".18"/><circle cx="${x}" cy="${y+7}" r="3.6" fill="${c}"/></g>`}L.innerHTML=`<g class="xl"><path d="${p}" fill="none" stroke="#3a3a40" stroke-width="1.6"/>${b}</g>`}}
const SB_URL=window.BOOM_URL||"",SB_PK=window.BOOM_KEY||"";
const link=()=>location.origin+location.pathname+"#jogar-"+(S.pin||"");
const uuid=()=>(crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)));
const TOK=(()=>{try{let v=localStorage.getItem("boom-tok");if(!v){v=uuid();localStorage.setItem("boom-tok",v)}return v}catch(e){return uuid()}})();
const MYID=(()=>{try{let v=sessionStorage.getItem("boom-id");if(!v){v=uuid();sessionStorage.setItem("boom-id",v)}return v}catch(e){return uuid()}})();
let sb=null;try{sb=window.supabase.createClient(SB_URL,SB_PK,{realtime:{params:{eventsPerSecond:10}}})}catch(e){}
function makeRoom(name){
  return new Promise((res,rej)=>{
    const ch=sb.channel(name,{config:{presence:{key:MYID}}});
    let cb=null,last=null,ready=false,done=false,hostMsg=null,hostAt=0,hlast=null,hsentAt=0,lastTrack=0,trackTimer=null;
    const emit=()=>{if(!cb)return;const st=ch.presenceState(),ps=[];for(const k in st){const arr=st[k],m=arr[arr.length-1];if(m&&m.p)ps.push({peer:k,kind:"viewer",sameTab:k===MYID,presence:m.p,updatedAt:m.t||0})}if(hostMsg&&Date.now()-hostAt<20000)ps.push({peer:"host",kind:"viewer",sameTab:false,presence:hostMsg,updatedAt:hostAt});cb({peers:ps})};
    ch.on("presence",{event:"sync"},emit);
    ch.on("broadcast",{event:"h"},m=>{if(m&&m.payload&&m.payload.r==="h"){hostMsg=m.payload;hostAt=Date.now();emit()}});
    ch.on("broadcast",{event:"hi"},()=>{if(hlast&&ready)sendHost(true)});
    let onVote=null,onAck=null;
    ch.on("broadcast",{event:"v"},m=>{if(onVote&&m&&m.payload)onVote(m.payload)});
    ch.on("broadcast",{event:"ack"},m=>{if(onAck&&m&&m.payload)onAck(m.payload)});
    const sendHost=(force)=>{if(!hlast||!ready)return;const now=Date.now();if(!force&&now-hsentAt<150)return;hsentAt=now;ch.send({type:"broadcast",event:"h",payload:hlast.p}).catch(()=>{})};
    const doTrack=()=>{trackTimer=null;if(!last||!ready)return;lastTrack=Date.now();ch.track({p:last.p,t:last.t}).catch(()=>{})};
    const api={name,ok:()=>ready,
      presence:async o=>{const j=JSON.stringify(o);if(last&&last.j===j)return;last={p:o,t:Date.now(),j};if(!ready||trackTimer)return;const wait=Math.max(0,1500-(Date.now()-lastTrack));if(wait)trackTimer=setTimeout(doTrack,wait);else doTrack()},
      host:o=>{const j=JSON.stringify(o);if(hlast&&hlast.j===j&&Date.now()-hsentAt<4000)return;hlast={p:o,j};sendHost(true)},
      onPeers:(f)=>{cb=f;emit()},
      send:(ev,p)=>{if(ready)ch.send({type:"broadcast",event:ev,payload:p}).catch(()=>{})},
      onVote:f=>{onVote=f},onAck:f=>{onAck=f},leave:async()=>{ready=false;clearTimeout(trackTimer);try{await ch.untrack()}catch(e){}try{await sb.removeChannel(ch)}catch(e){}}};
    setInterval(()=>{if(hlast&&ready)sendHost(true);if(hostMsg&&Date.now()-hostAt>20000){hostMsg=null;emit()}},3000);
    const to=setTimeout(()=>{if(!done){done=true;rej(new Error("timeout"))}},12000);
    ch.subscribe(s=>{if(s==="SUBSCRIBED"){ready=true;if(last)doTrack();if(hlast)sendHost(true);else ch.send({type:"broadcast",event:"hi",payload:{}}).catch(()=>{});if(!done){done=true;clearTimeout(to);res(api)}if(typeof render==="function")setTimeout(()=>{try{render()}catch(e){}},0)}else if(s==="CHANNEL_ERROR"||s==="TIMED_OUT"||s==="CLOSED"){ready=false}});
  });
}
const VIVOS=["Rafaela","Prata","Maria","Eike","Clarice","Dinah","Kauan"];
const FAL=["Alan","Vivi","Dimitri","Débora","Guilherme","Gabriel"];
const QV=["Quem mais tomou no cu esse ano?", "Quem teve a vida amorosa mais complicada?", "Quem mais passou vergonha?", "Quem mais gastou dinheiro com besteira?", "Quem teve o maior plot twist?", "Quem mais viveu de rolê?", "Quem mais se ausentou nos rolês?",  "Quem foi o maior emocionado desse ano?", "Quem foi o maior fofoqueiro?", "Quem tem as melhores histórias pra contar desse ano?", "Quem propõe os melhores rolês?", "Quem gera mais entretenimento pro grupo?", "Quem é o mais biscoiteiro(a)?", "Quem é o mais performático?", "Quem mais vai embora do rolê?", "Quem se esforça mais pra ir ao rolê?", "Quem tem as melhores figurinhas ou memes?", "Quem mais lê tudo no grupo e responde só mentalmente?", "Quem mais joga uma bomba no grupo e desaparece?", "Quem foi o rei ou rainha do \"já estou chegando\"?", "Quem prometeu \"nunca mais bebo\" e logo depois voltou a beber?", "Quem mais perdeu coisa no rolê?", "Quem mais topa qualquer ideia maluca sem nem pensar?", "Quem foi a maior revelação do ano no grupo?", "Quem mais sofre de FOMO quando o grupo sai sem ela?", "Quem mais diz que está off e duas horas depois aparece no rolê?", "Quem mais manda mensagem sem filtro na pior hora possível?", "Quem mais reclama que está liso mas sempre aparece na resenha?", "Quem mais sofreu trabalhando em domingo ou feriado?", "Quem mais passou raiva por causa das eleições?", "Quem mais chama o grupo pra jogar e depois some?"];
const QF=["Qual saída foi o maior livramento do ano?", "Quem hoje em dia você já não sente mais falta nos rolês?", "Quem saiu do grupo do jeito mais dramático?", "Quem era a pessoa mais moralmente duvidosa?", "Quem teve o maior arco de vilão?", "Quem mais jurava que era a vítima da história sendo claramente o problema?", "Quem tinha a voz mais irritante pra ficar ouvindo conversa fiada?", "Quem tinha os papos mais chatos no meio do rolê?", "Quem mais precisa de terapia urgente?", "Quem envelheceu pior na nossa memória?", "Quem faria você atravessar a rua se esbarrasse hoje?", "Quem não receberia um copo d'água seu nem no deserto?", "Quem mais inventava ou aumentava histórias pra sair bonito na fita?", "Quem só foi de arrasta porque escolheu andar colado com quem não devia?", "Quem tem a maior galeria de inimigos pela cidade?", "Quem ainda sabe de todas as fofocas mesmo estando no além?", "Quem a gente mais reza pra continuar morto em 2027?", "Se vocês tivessem que escolher uma pessoa pra voltar pro grupo, quem seria?"];
const TROPHY=`<svg viewBox="0 0 160 190" aria-hidden="true"><g stroke="#3b1f17" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M40 52 C10 52 10 92 46 96" fill="none" stroke-width="9"/><path d="M40 52 C10 52 10 92 46 96" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M120 52 C150 52 150 92 114 96" fill="none" stroke-width="9"/><path d="M120 52 C150 52 150 92 114 96" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M36 40 H124 C124 92 106 118 80 120 C54 118 36 92 36 40Z" fill="#ffd23f"/><path d="M52 52 C52 80 60 98 72 106" fill="none" stroke="#fff3b0" stroke-width="6"/><path d="M70 120 H90 L94 146 H66Z" fill="#f2b81e"/><rect x="46" y="146" width="68" height="22" rx="6" fill="#e2283b"/><rect x="38" y="166" width="84" height="14" rx="5" fill="#fff8ef"/><path d="M38 42 C44 10 92 -2 122 26 L130 40 Z" fill="#e2283b"/><path d="M32 46 C60 34 100 34 128 46 L126 34 C100 24 60 24 34 34Z" fill="#fff8ef"/><circle cx="136" cy="30" r="10" fill="#fff8ef"/><path d="M80 66 l5 10 11 1 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -1z" fill="#fff8ef"/></g></svg>`;
const AV=[{n:"Papai Noel",f:"papai"},{n:"Mamãe Noel",f:"mamae"},{n:"Rena",f:"rena"},{n:"Boneco de neve",f:"boneco"},{n:"Gatinho na meia",f:"gato"},{n:"Biscoito",f:"biscoito"},{n:"Gatinho na bengala",f:"gatinho"},{n:"Coelhinho",f:"coelho"},{n:"Ursinho polar",f:"urso"},{n:"Ratinho",f:"ratinho"},{n:"Duende",f:"duende"},{n:"Pinguim",f:"pinguim"},{n:"Ovelhinha",f:"ovelha"},{n:"Soldadinho",f:"soldado"},{n:"Pinguim de rosa",f:"pinguim2"},{n:"Morceguinho",f:"morcego"}];
const COLS=["#c0394f","#ecb8bb","#7f8f48","#e8c477","#86a9d1","#b49ad0"];
const avHTML=(a,c,cls="")=>{a=Number.isInteger(a)&&AV[a]?a:0;c=Number.isInteger(c)&&COLS[c]?c:0;return `<span class="av ${cls}" style="--c:${COLS[c]}"><img src="img/${AV[a].f}.png" alt="${esc(AV[a].n)}" draggable="false"></span>`};
const avFor=n=>{const x=S.avs&&S.avs[n];return x?avHTML(x.a,x.c,"sm"):""};
const APP_V=19;
setInterval(async()=>{try{const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"});const j=await r.json();if(j&&j.v>APP_V&&(isPlayer()?!(hostPeer()&&hostPeer().presence.st==="q"):["home","lobby","board","setup"].includes(S.screen)))location.reload()}catch(e){}},45000);
const KEY="boomgarins-live-v2",PKEY="boomgarins-player-v2";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduce=()=>!!window.matchMedia?.("(prefers-reduced-motion:reduce)")?.matches;

/* ---------- state ---------- */
function fresh(){return{qset:3,cfg:{vivos:VIVOS.slice(),fal:FAL.slice(),qv:QV.slice(),qf:QF.slice(),dur:30},screen:"home",cur:0,votes:{},live:{},done:{},pin:null,localMode:false}}
let S=fresh();
let P={pin:"",nick:"",joined:false,av:0,co:0,draft:""};
const isPlayer=()=>location.hash.startsWith("#jogar");
const hashPin=()=>{const m=location.hash.match(/^#jogar-(\d{4})$/);return m?m[1]:""};
let connecting=false;
let lobbyRoom=null,room=null,peers=[],deadline=0,tick=null,revealTimers=[],resetArm=false,joinErr="",joinTimer=null,pick=[],sentFor=null,lastLeft=-1;

const cats=()=>S.cfg.qv.map(q=>({q,div:"v"})).concat(S.cfg.qf.map(q=>({q,div:"f"})));
const pool=div=>div==="f"?S.cfg.fal:S.cfg.vivos;
function save(){if(DEMO)return;try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(PKEY,JSON.stringify(P))}catch(e){}}
let DEMO=null;
const allVotes=i=>DEMO&&DEMO.i===i?DEMO.v:(S.votes[i]||[]).concat(Object.values(S.live[i]||{}));
function tally(i){
  const c=cats()[i];if(!c)return[];const t=pool(c.div).map((n,k)=>({n,k,p:0,m:[0,0,0]}));
  for(const v of allVotes(i)){const k=v[0];if(t[k]){t[k].p+=1;t[k].m[0]++}}
  return t.sort((a,b)=>b.p-a.p||a.k-b.k);
}
function totals(div){
  const t=pool(div).map(n=>({n,p:0,m:[0,0,0]}));
  cats().forEach((c,i)=>{if(c.div!==div||!S.done[i])return;for(const r of tally(i)){const x=t.find(y=>y.n===r.n);if(x){x.p+=r.p;r.m.forEach((v,j)=>x.m[j]+=v)}}});
  return t.sort((a,b)=>b.p-a.p||b.m[0]-a.m[0]||a.n.localeCompare(b.n));
}
let dbPlayers=[],dbPlayersKey="",plT=null;
const players=()=>dbPlayers.map(p=>({sameTab:false,presence:{r:"p",pin:S.pin,nick:String(p.name),av:p.av|0,co:p.co|0}}));
async function pullPlayers(){
  if(!sb||!S.pin)return;
  const pin=isPlayer()?P.pin:S.pin;if(!pin)return;
  const {data,error}=await sb.from("players").select("name,av,co,joined_at").eq("pin",pin).order("joined_at");
  if(error||!Array.isArray(data))return;
  const key=JSON.stringify(data.map(d=>[d.name,d.av,d.co]));if(key===dbPlayersKey)return;
  dbPlayersKey=key;dbPlayers=data;
  if(isPlayer()){if(!P.joined)render();return}
  S.avs=S.avs||{};for(const d of data)S.avs[d.name]={a:d.av|0,c:d.co|0};save();
  if(S.screen==="lobby"&&!ov)render();else if(S.screen==="question")updateStatus();
}
function startPlayersPoll(){clearInterval(plT);pullPlayers();plT=setInterval(()=>{if(isPlayer()?(room&&!P.joined):["lobby","question","count"].includes(S.screen))pullPlayers()},2000)}
const votedNow=()=>Object.keys(S.live[S.cur]||{}).length+(S.votes[S.cur]||[]).length;

function confetti(n=140){return;
  const cf=$("cf");if(reduce())return;
  const col=document.body.classList.contains("dead")?["#e8e4da","#8d8d92","#3a3a40"]:["#8c1d30","#ecb8bb","#e8c477","#7f8f48","#fff4ea"];
  let h="";for(let i=0;i<n;i++)h+=`<i style="left:${Math.random()*100}%;background:${col[i%col.length]};clip-path:polygon(50% 0,61% 38%,100% 50%,61% 62%,50% 100%,39% 62%,0 50%,39% 38%);animation-duration:${2.2+Math.random()*2.5}s;animation-delay:${Math.random()*.8}s"></i>`;
  cf.innerHTML=h;setTimeout(()=>{cf.innerHTML=""},5600);
}
function tilesHTML(names,picked,clickable){
  return `<div class="tiles">${names.map((n,k)=>{const r=picked?picked.indexOf(k):-1;const T=clickable?"button":"div";
    return `<${T} class="tile c${k%4}${r>=0?" on":""}" ${clickable?`data-k="${k}" type="button"`:""}><span>${esc(n)}</span>${r>=0?`<span class="md">meu voto</span>`:""}</${T}>`}).join("")}</div>`;
}

/* ---------- HOST VIEWS ---------- */
function vHome(){
  const nd=Object.keys(S.done).length,total=cats().length;
  return `<div class="home center">
    <div class="trophy">${TROPHY}</div>
    <div class="eyebrow">Edição de Natal <span>&amp;</span> melhores do ano</div>
    <div class="hero">Premiação<br><i>Boomgarins.</i></div>
    <div class="roles">
      <button class="role" id="openLobby"><b>${nd?"Voltar pra sala":"Criar sala"}</b><span>Para quem vai apresentar no telão</span></button>
      <button class="role" id="asPlayer"><b>Entrar como participante</b><span>Para votar pelo celular</span></button>
    </div>
  </div>`;
}
function qrSVG(){try{if(!window.qrcode)return"";const q=qrcode(0,"M");q.addData(link());q.make();return q.createSvgTag({cellSize:6,margin:1,scalable:true})}catch(e){return""}}
function vLobby(){
  const ps=players(),pin=S.pin||"----",nd=Object.keys(S.done).length;
  const online=!!(room&&room.ok());
  return `<div class="lobby">
    <div class="card joinbox">
      <div class="big" style="font-size:clamp(28px,3.4vw,42px)">Entre pelo celular</div>
      <p class="sub" style="margin:6px 0 0">Escaneie o QR code e toque no seu nome.</p>
      <div class="pinrow" aria-label="Código da sala ${esc(pin)}">${pin.split("").map(d=>`<span>${esc(d)}</span>`).join("")}</div>
      <div class="qr">${qrSVG()||`<div style="width:180px;height:180px;display:grid;place-items:center;font-size:14px">QR indisponível</div>`}</div>
      ${online?"":`<p class="err" style="margin-top:14px">Conectando a sala… confira a internet desta tela.</p>`}
    </div>
    <div class="people">
      <h2>${ps.length?`${ps.length} ${ps.length===1?"pessoa na sala":"pessoas na sala"}`:"Esperando a galera entrar"}</h2>
      ${ps.length?`<div class="bubbles">${ps.map(p=>{const nk=p.presence.nick.slice(0,20),nw=!SEEN.has(nk);SEEN.add(nk);return `<div class="bub${nw?" new":""}">${avHTML(p.presence.av,p.presence.co,"xl")}<span>${esc(nk)}</span></div>`}).join("")}</div>`:`<p class="empty">Os nomes aparecem aqui assim que alguém entra.</p>`}
      ${S.cfg.vivos.length?`<details class="free"><summary>Alguém trocou de celular?</summary><p class="note">Toque no nome para liberar e a pessoa entrar de novo.</p><div class="chips">${S.cfg.vivos.map(n=>`<button class="chip kick" data-kick="${esc(n)}">${esc(n)}</button>`).join("")}</div></details>`:""}
      <div class="row">
        <button class="b-grn" id="start" style="font-size:18px;padding:14px 34px">${nd?"Continuar":"Começar"}</button>
      </div>
      <div class="row"><button class="ghostlink" id="newRoom">${newArm?"Toque de novo: apaga o progresso e cria outro código":"Nova sala (trocar o código)"}</button></div>
    </div>
  </div>`;
}
const SEEN=new Set();
const WREATH=n=>`<div class="wreath"><img src="img/guirlanda.webp" alt=""><b class="cnum" id="cnum">${n}</b></div>`;
function vCount(){
  return `<div class="center countbox">${WREATH(S._cnt>0?S._cnt:"")}<div class="hero ctext" id="ctext">${S._cnt>0?"Vai começar!":"Começou!"}</div></div>`;
}
let cTimer=null;
function runCount(){
  clearInterval(cTimer);S._cnt=5;
  const paint=()=>{const n=$("cnum"),t=$("ctext");if(n){n.textContent=S._cnt>0?S._cnt:"";n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop")}if(t){t.textContent=S._cnt>0?"Vai começar!":"Começou!";if(S._cnt<=0)t.classList.add("pop")}hostPresence()};
  paint();
  cTimer=setInterval(()=>{S._cnt--;paint();if(S._cnt<0){clearInterval(cTimer);cTimer=null;startCat(S._next||0)}},1000);
}
function vIntroF(){
  return `<div class="center introf"><div class="hero">Rodada dos<br>Falecidos</div>
  <p class="eyebrow">Em memória de quem deixou o grupo.</p>
  <div class="row"><button class="b-grn" id="goQ">Prosseguir</button></div></div>`;
}
function vQuestion(){
  const c=cats()[S.cur],n=votedNow(),total=Math.max(players().length,n);
  return `<div class="center">
    <div class="qhead"><div class="timer" id="timer"><b id="tnum">${S.cfg.dur}</b></div></div>
    <div class="qbox"><div class="big">${esc(c.q)}</div></div>
    ${tilesHTML(pool(c.div),null,false)}
    <p class="status" id="status">${statusText(n,total)}</p>
    <div class="bar2"><i id="sbar" style="width:${total?n/total*100:0}%"></i></div>
    <div class="row">
      ${S.localMode?`<button class="b-blue" id="voteHere">Votar neste aparelho</button>`:""}
      <button class="ghostlink" id="endNow">Encerrar votação agora</button>
    </div>
  </div>`;
}
const statusText=(n,t)=>t?`${n} de ${t} ${t===1?"pessoa votou":"pessoas votaram"}`:"Esperando os votos";
function vReveal(){
  const c=cats()[S.cur],t=tally(S.cur),nv=allVotes(S.cur).length;
  const max=Math.max(1,...t.map(x=>x.p)),last=S.cur+1>=cats().length;
  if(!nv)return `<div class="center"><div class="big">${esc(c.q)}</div><p class="sub">Ninguém votou nessa.</p><div class="row"><button class="b-blue" id="again">Abrir a votação de novo</button><button class="b-grn" id="next">${last?"Ver o grande final":"Próxima pergunta"}</button></div></div>`;
  return `<div class="center">
    <div class="big" style="font-size:clamp(26px,3.6vw,42px)">${esc(c.q)}</div>
    <p class="eyebrow" id="drum">${c.div==="f"?"Que descanse em paz.":"Resultado da votação"}</p>
    <div class="chart" id="chart">${(()=>{const pos=[];t.forEach((r,j)=>{pos[j]=r.p<=0?0:(j&&t[j-1].p===r.p?pos[j-1]:j+1)});return t.map((r,j)=>{const n=r.m[0],z=r.p<=0;return `<div class="ccol ${z?"zero":"r"+pos[j]}" style="--d:${j*.12}s"><b class="ccount">${n}<small>${n===1?"voto":"votos"}</small></b><div class="ctrack"><i class="cbar" data-w="${r.p/max*100}"></i></div>${z?`<span class="orn nopos"></span>`:`<span class="orn">${pos[j]}º</span>`}<span class="cname">${esc(r.n)}</span></div>`}).join("")})()}</div>
    <div class="row">${DEMO?`<button class="b-grn" id="endDemo">Sair do exemplo</button>`:`<button class="b-blue" id="toBoard">Placar geral</button><button class="b-grn" id="next" style="font-size:18px">${last?"Ver o grande final":"Próxima pergunta"}</button>`}</div>
  </div>`;
}
function boardHTML(div,title){
  const t=totals(div),max=Math.max(1,...t.map(x=>x.p));
  return `<div class="${div==="f"?"dead-board":""}"><h2>${title}</h2>${t.map((r,j)=>`<div class="lrow"><span>${j+1}º</span><div>${esc(r.n)}<div class="bar" style="width:${r.p/max*100}%"></div></div><b>${r.p}</b></div>`).join("")}</div>`;
}
function vBoard(){
  return `<div class="center"><div class="big">Placar geral</div><p class="sub">${Object.keys(S.done).length} de ${cats().length} categorias reveladas</p></div>
  <div class="boards">${boardHTML("v","Vivos")}${S.cfg.qf.length?boardHTML("f","Falecidos"):""}</div>
  <div class="row"><button class="b-grn" id="back">Voltar</button></div>`;
}
function finalPod(div){
  const t=totals(div).filter(r=>r.p>0).slice(0,3),sh=S._revealed||reduce()?" show":"";
  const col=(r,cls,num)=>r?`<div class="pcol${sh} ${cls}" id="f${cls}">${div==="v"?avFor(r.n):""}<div class="pname">${esc(r.n)}</div><div class="ppts">${r.p} ${r.p===1?"voto":"votos"}</div><div class="pbar">${num}</div></div>`:`<div class="pcol${sh} ${cls}" id="f${cls}"></div>`;
  return t.length?`<div class="podium">${col(t[1],"p2","2")}${col(t[0],"p1","1")}${col(t[2],"p3","3")}</div>`:`<p class="sub" style="margin:50px 0">Nenhuma categoria revelada ainda.</p>`;
}
const DIM=()=>S._revealed||reduce()?"":`<div class="dimmer" id="dim"></div>`;
function vFinal(){
  const hasF=S.cfg.qf.length>0;
  return `<div class="center finale">${DIM()}<div class="trophy ftro">${TROPHY}</div>
  <div class="hero ftitle" style="font-size:clamp(40px,6vw,76px)">Os melhores do ano</div>
  ${finalPod("v")}
  <div class="row"><button class="b-grn" id="toConsol">Prêmio de consolação</button>${hasF?`<button class="b-blue" id="toFinalF">Voltar pros falecidos</button>`:""}<button class="b-blue" id="toBoard">Ver o placar completo</button></div></div>`;
}
function vConsol(){
  const sus=!(S._revealed||reduce());
  return `<div class="center consol${sus?" withsus":""}">
    ${sus?`<div class="sus" id="sus"><div class="spot"></div><p class="s1">E tem mais um prêmio…</p><p class="s2">Um prêmio muito especial…</p><p class="s3">Para alguém que chegou no finalzinho do ano…</p></div><div class="flash"></div>`:""}
    <p class="eyebrow">E tem mais um prêmio…</p>
    <div class="hero" style="font-size:clamp(38px,5.6vw,70px)">Prêmio de consolação</div>
    <div class="medal"><span class="mshine"></span><img src="img/medalha.webp" alt="Medalha de consolação do Michael"></div>
    <div class="big mname">Michael</div>
    <p class="sub">Por ter chegado no finalzinho do ano.</p>
    <div class="row"><button class="b-blue" id="toFinal">Voltar pro pódio</button><button class="b-blue" id="toBoard">Ver o placar completo</button></div>
  </div>`;
}
const WEB=c=>`<svg class="web ${c}" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#d6d6db" stroke-width="1.2" stroke-linecap="round" opacity=".75"><path d="M0 0L200 70M0 0L170 140M0 0L120 190M0 0L60 200M0 0L200 20"/><path d="M40 14Q34 30 36 42Q24 46 14 58Q4 50 0 40"/><path d="M80 28Q70 56 72 84Q50 92 30 116Q12 98 0 80"/><path d="M122 43Q108 82 110 126Q78 140 46 172Q22 146 0 122"/><path d="M164 58Q148 108 150 166Q104 186 60 200"/><path d="M200 34Q190 50 196 70"/></g><g transform="translate(110 126)"><path d="M0 -126V-8" stroke="#d6d6db" stroke-width="1"/><ellipse cx="0" cy="0" rx="6" ry="8" fill="#0d0d10" stroke="#d6d6db" stroke-width="1.2"/><circle cx="0" cy="-9" r="4" fill="#0d0d10" stroke="#d6d6db" stroke-width="1.2"/><g stroke="#d6d6db" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M-5 -3q-8 -6 -12 0M-5 1q-9 -2 -13 6M-5 4q-7 3 -9 11M5 -3q8 -6 12 0M5 1q9 -2 13 6M5 4q7 3 9 11"/></g></g></svg>`;
function vFinalF(){
  return `<div class="center finf finale">${DIM()}${WEB("wl")} ${WEB("wr")}<div class="trophy ftro">${TROPHY}</div>
  <div class="hero ftitle" style="font-size:clamp(40px,6vw,76px)">Os falecidos do ano</div>
  ${finalPod("f")}
  <div class="row"><button class="b-grn" id="toFinal">Ver o pódio dos vivos</button><button class="b-blue" id="toBoard">Ver o placar completo</button></div></div>`;
}
function vSetup(){
  const ppl=(div,title)=>{const arr=div==="v"?S.cfg.vivos:S.cfg.fal;return `<section class="cfgbox">
    <h3>${title} <small>${arr.length}</small></h3>
    <div class="pchips">${arr.map((n,i)=>`<span class="pchip">${esc(n)}<button class="x" data-delp="${div}|${i}" aria-label="Tirar ${esc(n)}">×</button></span>`).join("")||`<p class="note">Ninguém ainda.</p>`}</div>
    <div class="addrow"><input class="txt" id="addP${div}" placeholder="Nome" maxlength="40" aria-label="Nome para adicionar em ${title}"><button class="b-grn" data-addp="${div}">Adicionar</button></div></section>`};
  const qs=(div,title)=>{const arr=div==="v"?S.cfg.qv:S.cfg.qf;return `<section class="cfgbox">
    <h3>${title} <small>${arr.length}</small></h3>
    <ol class="qlist">${arr.map((q,i)=>`<li${S.done[div==="v"?i:S.cfg.qv.length+i]?' class="donq"':""}><span>${esc(q)}</span><button class="x" data-delq="${div}|${i}" aria-label="Tirar pergunta">×</button></li>`).join("")}</ol>
    <div class="addrow"><input class="txt" id="addQ${div}" placeholder="Nova pergunta" maxlength="200" aria-label="Nova pergunta em ${title}"><button class="b-grn" data-addq="${div}">Adicionar</button></div></section>`};
  return `<div class="card cfg">
    <div class="big" style="font-size:36px;margin-top:0">Configurar</div>
    <p class="note">As mudanças valem na hora e não apagam os votos que já foram feitos. Perguntas já reveladas aparecem riscadas.</p>
    <section class="cfgbox"><h3>Tempo para votar em cada pergunta</h3><div class="addrow"><input class="txt" id="sDur" type="number" min="10" max="180" value="${S.cfg.dur}" aria-label="Segundos por pergunta"><span class="note" style="margin:0">segundos</span><button class="b-blue" id="saveDur">Salvar tempo</button></div></section>
    <div class="cfggrid">${ppl("v","Vivos")}${ppl("f","Falecidos")}</div>
    ${qs("v","Perguntas dos vivos")}
    ${qs("f","Perguntas dos falecidos")}
    <div class="row" style="justify-content:flex-start"><button class="b-blue" id="demo">Ver pódio de exemplo</button><button class="b-red" id="reset">${resetArm?"Toque de novo para apagar tudo":"Zerar votos"}</button></div></div>`;
}
function applyCfg(nc){
  const oldCats=cats(),oldPool={v:S.cfg.vivos.slice(),f:S.cfg.fal.slice()};
  S.cfg=nc;const newCats=cats(),used=new Set(),map={};
  oldCats.forEach((c,i)=>{const j=newCats.findIndex((d,jj)=>!used.has(jj)&&d.div===c.div&&d.q===c.q);if(j>=0){map[i]=j;used.add(j)}});
  const rp=(div,picks)=>picks.map(k=>pool(div).indexOf(oldPool[div][k])).filter(k=>k>=0);
  const nv={},nl={},nd={};
  for(const i in S.votes||{}){const j=map[i];if(j===undefined)continue;const d=oldCats[i].div;nv[j]=S.votes[i].map(p=>rp(d,p)).filter(p=>p.length)}
  for(const i in S.live||{}){const j=map[i];if(j===undefined)continue;const d=oldCats[i].div,o={};for(const who in S.live[i]){const p=rp(d,S.live[i][who]);if(p.length)o[who]=p}nl[j]=o}
  for(const i in S.done||{}){const j=map[i];if(j!==undefined)nd[j]=true}
  S.votes=nv;S.live=nl;S.done=nd;
  if(map[S.cur]!==undefined)S.cur=map[S.cur];else{let k=0;while(S.done[k])k++;S.cur=Math.min(k,Math.max(0,newCats.length-1))}
  save();
}
/* ---------- local vote overlay ---------- */
let ov=null,newArm=false;
function drawOv(){
  const el=$("ov");if(!ov){el.innerHTML="";return}
  const c=cats()[S.cur],names=pool(c.div),need=Math.min(1,names.length);
  el.innerHTML=ov.done?`<div class="overlay"><div class="in center"><div class="ok">Voto registrado</div><p class="sub">Passe o aparelho para a próxima pessoa.</p><div class="row"><button class="b-grn" id="ovNext">Próxima pessoa</button><button class="b-blue" id="ovClose">Voltar pro telão</button></div></div></div>`
  :`<div class="overlay"><div class="in center"><div class="big" style="font-size:clamp(24px,4vw,40px)">${esc(c.q)}</div><p class="sub">Toque em quem você vota. Toque de novo para desmarcar.</p>${tilesHTML(names,ov.pick,true)}<div class="row"><button class="b-blue" id="ovClose">Cancelar</button><button class="b-grn" id="ovOk" ${ov.pick.length===need?"":"disabled"}>Confirmar voto</button></div></div></div>`;
}
$("ov").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b||!ov)return;
  if(b.dataset.k!==undefined){const k=+b.dataset.k,p=ov.pick,i=p.indexOf(k),need=Math.min(1,pool(cats()[S.cur].div).length);if(i>=0)p.splice(i,1);else if(need===1)ov.pick=[k];else if(p.length<need)p.push(k);drawOv();return}
  if(b.id==="ovOk"){(S.votes[S.cur]=S.votes[S.cur]||[]).push(ov.pick.slice());save();ov.done=true;drawOv();updateStatus();return}
  if(b.id==="ovNext"){ov={pick:[],done:false};drawOv();return}
  if(b.id==="ovClose"){ov=null;drawOv()}
});

/* ---------- PLAYER VIEWS ---------- */
function hostPeer(){let h=null;for(const p of peers)if(p.presence&&p.presence.r==="h"&&p.presence.pin===P.pin&&(!h||p.updatedAt>h.updatedAt))h=p;return h}
function vPlayer(){
  if(!room&&!connecting)return `<div class="phone">
    <div class="mini-trophy">${TROPHY}</div>
    <div class="big">Premiação Boomgarins</div>
    <form id="joinForm" autocomplete="off">
      <input class="txt pin" id="pPin" inputmode="numeric" maxlength="4" placeholder="Código" aria-label="Código da sala" value="${esc(P.pin)}">
      <p class="err" id="jerr">${esc(joinErr)}</p>
      <button class="b-grn" type="submit" style="font-size:18px">Entrar na sala</button>
    </form>
    <p class="note">Digite o código de 4 números que aparece no telão, ou escaneie o QR code.</p>
    <div class="row"><button class="b-blue" id="toHome">Voltar ao início</button></div>
  </div>`;
  if(connecting)return `<div class="phone"><div class="mini-trophy">${TROPHY}</div><div class="ok">Entrando na sala ${esc(P.pin)}…</div></div>`;
  if(!P.joined){
    const h0=hostPeer(),hp0=h0&&h0.presence;
    if(!hp0)return `<div class="phone"><div class="ok">Procurando a sala ${esc(P.pin)}…</div><p class="sub">O telão precisa estar aberto.</p><div class="row"><button class="b-blue" id="leave">Trocar de sala</button></div></div>`;
    const taken=new Set(dbPlayers.map(d=>String(d.name)).filter(n=>!(P.was&&n===P.nick)));
    const ppl=Array.isArray(hp0.ppl)?hp0.ppl.map(String):[];
    if(P.draft&&!taken.has(P.draft))return `<div class="phone"><div class="big">Oi, ${esc(P.draft)}!</div>
      <p class="sub">Escolha seu ícone e sua cor.</p>
      <div class="avprev">${avHTML(P.av,P.co,"lg")}</div>
      <div class="avgrid">${AV.map((v,i)=>`<button class="avpick${i===P.av?" on":""}" data-av="${i}" aria-label="${esc(v.n)}" aria-pressed="${i===P.av}">${avHTML(i,P.co)}</button>`).join("")}</div>
      <div class="cogrid">${COLS.map((c,i)=>`<button class="copick${i===P.co?" on":""}" data-co="${i}" style="--c:${c}" aria-label="Cor ${i+1}" aria-pressed="${i===P.co}"></button>`).join("")}</div>
      <p class="err">${esc(joinErr)}</p>
      <div class="row"><button class="b-grn" id="enter" style="font-size:18px">Entrar como ${esc(P.draft)}</button><button class="b-blue" id="backName">Trocar nome</button></div></div>`;
    return `<div class="phone"><div class="mini-trophy">${TROPHY}</div><div class="big">Quem é você?</div>
      <p class="sub">Toque no seu nome. Seu voto continua secreto.</p>
      <div class="names">${ppl.map(n=>`<button class="tile namebtn" data-name="${esc(n)}" ${taken.has(n)?"disabled":""}><span>${esc(n)}</span>${taken.has(n)?"<small>já entrou</small>":""}</button>`).join("")}</div>
      <p class="err">${esc(joinErr)}</p>
      <div class="row"><button class="b-blue" id="leave">Trocar de sala</button></div></div>`;
  }
  const h=hostPeer(),hp=h&&h.presence;
  if(!hp)return `<div class="phone"><div class="ok">Conectando na sala ${esc(P.pin)}…</div><p class="sub">Confira se o código é o mesmo do telão.</p><div class="row"><button class="b-blue" id="leave">Trocar de sala</button></div></div>`;
  if(hp.st==="q"&&typeof hp.q==="string"&&Array.isArray(hp.n)){
    const names=hp.n.map(String),need=Math.min(1,names.length),sent=sentFor===hp.i;
    return `<div class="phone">
      <div class="qhead"><div class="timer" id="timer" style="--p:${Math.max(0,Math.min(100,(hp.left||0)/(hp.tot||1)*100))}"><b id="tnum">${hp.left??""}</b></div></div>
      <div class="big">${esc(hp.q)}</div>
      <p class="sub">${sent?(ackFor===hp.i?"Voto recebido! Dá para trocar até o tempo acabar.":(voteErr||"Enviando seu voto…")):"Toque em quem você vota."}</p>
      ${tilesHTML(names,pick,true)}
      <div class="row"><button class="b-grn" id="send" ${pick.length===need?"":"disabled"} style="font-size:18px">${sent?"Trocar voto":"Enviar voto"}</button></div>
    </div>`;
  }
  if(hp.st==="count")return `<div class="phone countbox">${WREATH(hp.cnt>0?hp.cnt:"")}<div class="big ctext">${hp.cnt>0?"Vai começar!":"Começou!"}</div></div>`;
  const msg={rev:["Olha o telão!","O pódio está saindo agora."],end:["Fim da premiação","Valeu por jogar, feliz Natal!"]}[hp.st]||[`Você está na sala, ${P.nick}`,"Olhe para o telão. A próxima pergunta aparece aqui sozinha."];
  return `<div class="phone"><div class="mini-trophy">${TROPHY}</div><div class="ok">${esc(msg[0])}</div><p class="sub">${esc(msg[1])}</p></div>`;
}

/* ---------- render ---------- */
function setDead(){
  let d=false;
  if(isPlayer()){const h=hostPeer();d=!!(P.joined&&h&&h.presence.d==="f"&&["q","rev"].includes(h.presence.st))}
  else d=S.screen==="finalF"||(["question","reveal","introF"].includes(S.screen)&&cats()[S.cur]&&cats()[S.cur].div==="f");
  document.body.classList.toggle("dead",d);
  const ms=$("mSun"),mm=$("mMoon");if(ms){ms.classList.toggle("on",!d);mm.classList.toggle("on",d);ms.setAttribute("aria-pressed",!d);mm.setAttribute("aria-pressed",d)}
}
let animUntil=0,animScr="";
function render(){
  if(!isPlayer()&&animUntil>Date.now()&&animScr===S.screen){hostPresence();return}
  animUntil=0;
  revealTimers.forEach(clearTimeout);revealTimers=[];
  setDead();
  document.querySelector("header").style.display=isPlayer()?"none":"";
  const app=$("app");
  if(isPlayer()){app.innerHTML=vPlayer();return}
  const v={home:vHome,count:vCount,consol:vConsol,lobby:vLobby,introF:vIntroF,question:vQuestion,reveal:vReveal,board:vBoard,final:vFinal,finalF:vFinalF,setup:vSetup}[S.screen]||vHome;
  app.innerHTML=v();
  if(S.screen==="question")runTimer();
  if(S.screen==="reveal")animateReveal();
  if(S.screen==="final"||S.screen==="finalF")animateFinale();
  if(S.screen==="consol"&&!S._revealed){S._revealed=true;if(!reduce()){animUntil=Date.now()+7600;animScr="consol";revealTimers.push(setTimeout(()=>confetti(200),6000))}else confetti(120)}
  if(S.screen==="count"&&!cTimer)runCount();
  hostPresence();
}
function animateReveal(){
  const bars=[...document.querySelectorAll(".cbar")];
  const fill=()=>bars.forEach(b=>b.style.height=Math.max(b.dataset.w>0?4:0,+b.dataset.w)+"%");
  if(S._revealed||reduce()){document.getElementById("chart")?.classList.add("in");fill();S._revealed=true;return}
  animUntil=Date.now()+2200;animScr=S.screen;
  requestAnimationFrame(()=>{document.getElementById("chart")?.classList.add("in");revealTimers.push(setTimeout(fill,350));revealTimers.push(setTimeout(()=>confetti(cats()[S.cur].div==="f"?40:90),1600))});
  S._revealed=true;
}
function animateFinale(){
  const ids=["fp3","fp2","fp1"];
  if(S._revealed||reduce()){ids.forEach(i=>$(i)?.classList.add("show"));$("dim")?.remove();S._revealed=true;return}
  animUntil=Date.now()+6800;animScr=S.screen;
  [3400,4700,6200].forEach((ms,k)=>revealTimers.push(setTimeout(()=>{$(ids[k])?.classList.add("show");if(k===2)confetti(S.screen==="finalF"?60:160)},ms)));
  S._revealed=true;
}
function updateStatus(){
  if(S.screen!=="question")return;
  const n=votedNow(),t=Math.max(players().length,n);
  const st=$("status");if(st)st.textContent=statusText(n,t);
  const b=$("sbar");if(b)b.style.width=(t?n/t*100:0)+"%";
  if(!S.localMode&&players().length&&n>=players().length)closeVoting();
}
function runTimer(){
  clearInterval(tick);
  if(!deadline)deadline=Date.now()+S.cfg.dur*1000;
  const step=()=>{
    const ms=Math.max(0,deadline-Date.now()),left=Math.ceil(ms/1000);
    const t=$("timer"),n=$("tnum");
    if(t){t.style.setProperty("--p",ms/(S.cfg.dur*10));t.classList.toggle("low",left<=5)}
    if(n)n.textContent=left;
    if(left!==lastLeft){lastLeft=left;hostPresence()}
    if(ms<=0){if(ov){ov=null;drawOv()}closeVoting()}
  };
  step();tick=setInterval(step,200);
}
function closeVoting(){
  if(S.screen!=="question")return;
  clearInterval(tick);deadline=0;lastLeft=-1;
  S.done[S.cur]=true;go("reveal");
}
function target(){return lobbyRoom&&room?room:null}
function hostPresence(){
  const r=target();if(!r||isPlayer())return;
  const c=cats()[S.cur];
  const st={question:"q",reveal:"rev",final:"end",finalF:"end",consol:"end",count:"count"}[S.screen]||"lobby";
  const left=deadline?Math.max(0,Math.ceil((deadline-Date.now())/1000)):null;
  r.host({r:"h",pin:S.pin,st,i:S.cur,d:c?c.div:null,q:st==="q"&&c?c.q.slice(0,300):null,n:st==="q"&&c?pool(c.div).map(x=>x.slice(0,40)):null,left:st==="q"?left:null,tot:S.cfg.dur,cnt:S.screen==="count"?S._cnt:null,ppl:S.cfg.vivos.map(x=>x.slice(0,40))});
}
function dbState(){
  if(isPlayer()||!sb||!S.pin||!S.htok)return;
  const st=S.screen==="question"?"q":S.screen;
  sb.rpc("host_set",{p_pin:S.pin,p_token:S.htok,p_state:{st,i:S.cur}}).then(()=>{},()=>{});
}
let pollT=null;
function pollVotes(){
  clearInterval(pollT);pollT=null;
  if(isPlayer()||S.screen!=="question"||!sb)return;
  const cur=S.cur;
  const pull=async()=>{
    if(S.screen!=="question"||S.cur!==cur){clearInterval(pollT);pollT=null;return}
    const {data,error}=await sb.from("votes").select("voter,picks").eq("pin",S.pin).eq("cat",cur);
    if(error||!Array.isArray(data)||S.screen!=="question"||S.cur!==cur)return;
    const n=pool(cats()[cur].div).length,m=S.live[cur]=S.live[cur]||{};let ch=false;
    for(const r of data){const k=(r.picks||[]).map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<n).slice(0,1);if(!k.length)continue;const vk=String(r.voter).slice(0,40);if(JSON.stringify(m[vk])!==JSON.stringify(k)){m[vk]=k;ch=true}}
    if(ch){save();updateStatus()}
  };
  pull();pollT=setInterval(pull,1200);
}
function go(screen){const prev=S.screen;S.screen=screen;S._revealed=false;save();window.scrollTo(0,0);if(screen==="question"||prev==="question")dbState();render();if(screen==="question")pollVotes()}
function startCat(i){
  const cs=cats();if(i>=cs.length){go(S.cfg.qf.length?"finalF":"final");return}
  S.cur=i;deadline=0;lastLeft=-1;
  if(cs[i].div==="f"&&(i===0||cs[i-1].div!=="f")&&S.screen!=="introF"){go("introF");return}
  go("question");
}

/* ---------- rooms ---------- */
async function openRoom(pin){
  if(!lobbyRoom)return null;
  try{if(room&&room.name!=="boom-"+pin){await room.leave();room=null}}catch(e){}
  if(room)return room;
  if(!isPlayer()){
    if(!S.htok)S.htok=uuid();
    for(let k=0;k<5;k++){const {error}=await sb.rpc("create_room",{p_pin:pin,p_token:S.htok});
      if(!error)break;
      if(/sala_ocupada/.test(error.message)){pin=S.pin=String(1000+Math.floor(Math.random()*9000));save();continue}
      break}
  }
  try{room=await lobbyRoom.join("boom-"+pin);room.onPeers(onPeers);room.onVote(gotVote);room.onAck(gotAck);dbPlayersKey="";dbPlayers=[];startPlayersPoll();return room}catch(e){room=null;return null}
}
function gotVote(v){
  if(isPlayer()||!v||v.pin!==S.pin||typeof v.nick!=="string"||!Array.isArray(v.k))return;
  const nick=v.nick.slice(0,40);
  if(S.screen!=="question"||v.c!==S.cur){if(room)room.send("ack",{nick,c:v.c,late:true});return}
  const n=pool(cats()[S.cur].div).length,k=v.k.filter(x=>Number.isInteger(x)&&x>=0&&x<n);
  if(k.length!==Math.min(1,n)||new Set(k).size!==k.length)return;
  const m=S.live[S.cur]=S.live[S.cur]||{};m[nick]=k;save();
  if(room)room.send("ack",{nick,c:v.c});
  updateStatus();
}
let voteRetry=null,ackFor=null,voteErr="";
function gotAck(a){
  if(!isPlayer()||!a||a.nick!==P.nick)return;
  if(sentFor===a.c){clearInterval(voteRetry);voteRetry=null;ackFor=a.late?"late":a.c;render()}
}
function onPeers(ch){
  peers=ch.peers.filter(p=>p.kind==="viewer");
  if(!isPlayer()){let ch2=false;S.avs=S.avs||{};for(const p of players()){const pr=p.presence,o=S.avs[pr.nick];if(Number.isInteger(pr.av)&&(!o||o.a!==pr.av||o.c!==pr.co)){S.avs[pr.nick]={a:pr.av,c:pr.co|0};ch2=true}}if(ch2)save()}
  if(isPlayer()){
    const h=hostPeer();
    if(h&&joinTimer){clearTimeout(joinTimer);joinTimer=null}
    if(h&&h.presence.i!==S._pi){S._pi=h.presence.i;pick=[];sentFor=null;ackFor=null;clearInterval(voteRetry);voteRetry=null}
    const key=h?h.presence.st+"|"+h.presence.i+"|"+(h.presence.st==="count"?h.presence.cnt:""):"none";
    if(!P.joined){S._pk=null;render();return}
    if(key===S._pk&&h&&h.presence.st==="q"){const n=$("tnum"),t=$("timer");if(n)n.textContent=h.presence.left??"";if(t){t.style.setProperty("--p",Math.max(0,(h.presence.left||0)/(h.presence.tot||1)*100));t.classList.toggle("low",(h.presence.left||0)<=5)}return}
    S._pk=key;
    render();return;
  }
  if(S.screen==="question"){
    const n=pool(cats()[S.cur].div).length;let changed=false;
    for(const p of players()){const pr=p.presence;if(pr.c!==S.cur||!Array.isArray(pr.k))continue;
      const k=pr.k.filter(x=>Number.isInteger(x)&&x>=0&&x<n);
      if(k.length!==Math.min(1,n)||new Set(k).size!==k.length)continue;
      const m=S.live[S.cur]=S.live[S.cur]||{},vk=pr.nick.slice(0,40);if(JSON.stringify(m[vk])!==JSON.stringify(k)){m[vk]=k;changed=true}}
    if(changed)save();
    updateStatus();return;
  }
  if(S.screen==="lobby"&&!ov)render();
}

/* ---------- events ---------- */
async function connectPlayer(pin){
  P.pin=pin;joinErr="";connecting=true;render();
  if(!lobbyRoom){connecting=false;joinErr="Sem conexão. Confira a internet e tente de novo.";render();return}
  try{if(room)await room.leave()}catch(e){}room=null;P.joined=false;
  const r=await openRoom(pin);connecting=false;
  if(!r){joinErr="Não deu para conectar. Tente de novo.";render();return}
  save();render();
  clearTimeout(joinTimer);joinTimer=setTimeout(()=>{if(!hostPeer()&&!P.joined){joinErr="Não achamos essa sala. Confira o código no telão.";if(room)room.leave().catch(()=>{});room=null;render()}},10000);
  if(P.was&&P.nick&&P.wasPin===pin)claim(P.nick,true);
}
async function claim(name,silent){
  joinErr="";
  const {error}=await sb.rpc("join_room_v2",{p_pin:P.pin,p_name:name,p_token:TOK,p_av:P.av|0,p_co:P.co|0});
  if(error){P.was=false;if(!silent)joinErr=/nome_ocupado/.test(error.message)?"Esse nome já entrou em outro celular. Peça pra liberar no telão.":/sala_nao_existe/.test(error.message)?"Essa sala não existe. Confira o código no telão.":"Não deu para entrar. Tente de novo.";save();render();return}
  P.nick=name;P.joined=true;P.was=true;P.wasPin=P.pin;save();
  P.draft="";
  render();
}
$("app").addEventListener("submit",async e=>{
  if(e.target.id!=="joinForm")return;e.preventDefault();
  const pin=$("pPin").value.replace(/\D/g,"").slice(0,4);
  if(pin.length!==4){joinErr="O código da sala tem 4 números.";render();return}
  connectPlayer(pin);
});
$("app").addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;const id=b.id;
  if(isPlayer()){
    if(b.dataset.k!==undefined){const h=hostPeer(),n=h&&Array.isArray(h.presence.n)?h.presence.n.length:0,need=Math.min(1,n),k=+b.dataset.k,i=pick.indexOf(k);if(i>=0)pick.splice(i,1);else if(need===1)pick=[k];else if(pick.length<need)pick.push(k);render();return}
    if(b.dataset.name!==undefined){P.draft=b.dataset.name;joinErr="";render();return}
    if(b.dataset.av!==undefined){P.av=+b.dataset.av;save();render();return}
    if(b.dataset.co!==undefined){P.co=+b.dataset.co;save();render();return}
    if(id==="backName"){P.draft="";render();return}
    if(id==="enter"){claim(P.draft);return}
    if(id==="send"&&room){const h=hostPeer();if(!h)return;const v={pin:P.pin,nick:P.nick,c:h.presence.i,k:pick.slice()};sentFor=v.c;ackFor=null;voteErr="";room.send("v",v);sb.rpc("cast_vote",{p_pin:P.pin,p_name:P.nick,p_token:TOK,p_cat:v.c,p_picks:v.k}).then(({error})=>{if(sentFor!==v.c)return;if(!error){clearInterval(voteRetry);voteRetry=null;ackFor=v.c;render()}else if(/votacao_fechada/.test(error.message)){voteErr="A votação dessa pergunta já fechou.";render()}else if(/nao_entrou/.test(error.message)){voteErr="Seu nome saiu da sala. Toque em Trocar de sala e entre de novo.";render()}},()=>{});clearInterval(voteRetry);let tries=0;voteRetry=setInterval(()=>{if(++tries>15||!room){clearInterval(voteRetry);voteRetry=null;return}room.send("v",v)},2000);render();return}
    if(id==="toHome"){history.replaceState(null,"",location.pathname);joinErr="";render();return}
    if(id==="leave"){P.joined=false;P.was=false;try{if(room)await room.leave()}catch(err){}room=null;save();if(hashPin())history.replaceState(null,"","#jogar");render()}
    return;
  }
  if(id==="asPlayer"){location.hash="#jogar";return}
  if(b.dataset.kick!==undefined){const n=b.dataset.kick;b.disabled=true;await sb.rpc("host_kick",{p_pin:S.pin,p_token:S.htok,p_name:n});b.textContent=n+" liberado";dbPlayersKey="";pullPlayers();return}
  if(id==="newRoom"){
    const nd=Object.keys(S.done).length;
    if(nd&&!newArm){newArm=true;render();setTimeout(()=>{newArm=false;if(S.screen==="lobby")render()},4000);return}
    newArm=false;
    if(sb&&S.htok&&S.pin)sb.rpc("host_clear",{p_pin:S.pin,p_token:S.htok,p_cat:null}).then(()=>{},()=>{});
    try{if(room)await room.leave()}catch(err){}room=null;SEEN.clear();peers=[];
    S.votes={};S.live={};S.done={};S.cur=0;S.avs={};S.htok=uuid();
    let p;do{p=String(1000+Math.floor(Math.random()*9000))}while(p===S.pin);S.pin=p;
    save();render();await openRoom(S.pin);render();return}
  if(id==="openLobby"){if(!S.pin)S.pin=String(1000+Math.floor(Math.random()*9000));save();go("lobby");if(!room)await openRoom(S.pin);render();return}
  if(id==="demo"){const n=pool("v").length;const v=[];for(let j=0;j<7;j++){const a=[...Array(n).keys()].sort(()=>Math.random()-.5);v.push(a.slice(0,Math.min(1,n)))}DEMO={i:0,v,prevCur:S.cur};S.cur=0;S.screen="reveal";S._revealed=false;window.scrollTo(0,0);render();return}
  if(id==="endDemo"){S.cur=DEMO.prevCur;DEMO=null;go("setup");return}
  if(id==="toggleLocal"){S.localMode=!S.localMode;save();render();return}
  if(id==="start"){let i=0;while(S.done[i])i++;if(i===0&&sb&&S.htok)sb.rpc("host_clear",{p_pin:S.pin,p_token:S.htok,p_cat:null}).then(()=>{},()=>{});if(i>=cats().length){startCat(i);return}S._next=i;S._cnt=5;go("count");return}
  if(id==="goQ"){go("question");return}
  if(id==="voteHere"){ov={pick:[],done:false};drawOv();return}
  if(id==="endNow"){closeVoting();return}
  if(id==="again"){delete S.done[S.cur];deadline=0;if(sb&&S.htok)sb.rpc("host_clear",{p_pin:S.pin,p_token:S.htok,p_cat:S.cur}).then(()=>{},()=>{});delete S.live[S.cur];go("question");return}
  if(id==="next"){startCat(S.cur+1);return}
  if(id==="toFinalF"){go("finalF");return}
  if(id==="toFinal"){go("final");return}
  if(id==="toConsol"){go("consol");return}
  if(id==="toBoard"){S._from=S.screen;go("board");return}
  if(id==="back"){const f=S._from&&S._from!=="board"?S._from:"lobby";S.screen=f;S._revealed=true;save();render();return}
  if(b.dataset.delp!==undefined){const [d,i]=b.dataset.delp.split("|");const nc=JSON.parse(JSON.stringify(S.cfg));(d==="v"?nc.vivos:nc.fal).splice(+i,1);applyCfg(nc);render();return}
  if(b.dataset.addp!==undefined){const d=b.dataset.addp,inp=$("addP"+d),n=(inp.value||"").trim().slice(0,40);const nc=JSON.parse(JSON.stringify(S.cfg)),arr=d==="v"?nc.vivos:nc.fal;if(!n||arr.includes(n)){inp.focus();return}arr.push(n);applyCfg(nc);render();$("addP"+d)?.focus();return}
  if(b.dataset.delq!==undefined){const [d,i]=b.dataset.delq.split("|");const nc=JSON.parse(JSON.stringify(S.cfg));(d==="v"?nc.qv:nc.qf).splice(+i,1);applyCfg(nc);render();return}
  if(b.dataset.addq!==undefined){const d=b.dataset.addq,inp=$("addQ"+d),q=(inp.value||"").trim().slice(0,200);if(!q){inp.focus();return}const nc=JSON.parse(JSON.stringify(S.cfg));(d==="v"?nc.qv:nc.qf).push(q);applyCfg(nc);render();$("addQ"+d)?.focus();return}
  if(id==="saveDur"){S.cfg.dur=Math.max(10,Math.min(180,parseInt($("sDur").value,10)||30));save();b.textContent="Tempo salvo";return}
  if(id==="reset"){if(!resetArm){resetArm=true;render();setTimeout(()=>{resetArm=false;if(S.screen==="setup")render()},4000);return}
    resetArm=false;S.votes={};S.live={};S.done={};S.cur=0;if(sb&&S.htok)sb.rpc("host_clear",{p_pin:S.pin,p_token:S.htok,p_cat:null}).then(()=>{},()=>{});go("home");return}
});

function goDiv(div){
  const cs=cats();let idx=cs.findIndex((c,i)=>c.div===div&&!S.done[i]);
  if(idx<0)idx=cs.findIndex(c=>c.div===div);
  if(idx<0)return;
  S.screen="";startCat(idx);
  if(div==="f"&&S.screen!=="introF")go("introF");
}
$("mSun").onclick=()=>goDiv("v");
$("mMoon").onclick=()=>goDiv("f");
$("hHome").onclick=()=>go("home");
$("hBoard").onclick=()=>{S._from=S.screen==="board"?S._from:S.screen;go("board")};
$("hSetup").onclick=()=>go("setup");
$("app").addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target.id)return;const m=e.target.id.match(/^add([PQ])([vf])$/);if(!m)return;e.preventDefault();document.querySelector(`[data-add${m[1].toLowerCase()}="${m[2]}"]`)?.click()});
addEventListener("hashchange",()=>{if(isPlayer()&&hashPin()&&hashPin()!==P.pin)connectPlayer(hashPin());else render()});

/* ---------- boot ---------- */
function boot(){
  try{const st=JSON.parse(localStorage.getItem(KEY)||"null");if(st&&st.cfg){S=Object.assign(fresh(),st);S.cfg=Object.assign(fresh().cfg,st.cfg)}}catch(e){}
  let _qs=2;try{const st0=JSON.parse(localStorage.getItem(KEY)||"null");if(st0&&st0.cfg)_qs=st0.qset|0}catch(e){}
  if(_qs===2){
    const ix=S.cfg.qv.indexOf("Quem mais arrumou confusão?");
    if(ix>=0){
      S.cfg.qv.splice(ix,1);
      const sh=o=>{const n={};for(const k in o){const i=+k;if(i===ix)continue;n[i>ix?i-1:i]=o[k]}return n};
      S.votes=sh(S.votes||{});S.live=sh(S.live||{});S.done=sh(S.done||{});
      if(S.cur>ix)S.cur--;else if(S.cur===ix&&!["home","lobby","setup","board"].includes(S.screen))S.screen="lobby";
    }
    S.qset=3;_qs=3;save();
  }
  if(_qs!==3){S.cfg.qv=QV.slice();S.cfg.qf=QF.slice();S.votes={};S.live={};S.done={};S.cur=0;S.qset=3;if(!["home","lobby","setup"].includes(S.screen))S.screen="lobby";save()}
  try{const p=JSON.parse(localStorage.getItem(PKEY)||"null");if(p)P=Object.assign(P,p,{joined:false})}catch(e){}
  if(S.screen==="question"||S.screen==="count"){S.screen="lobby"}
  S.localMode=false;
  if(!S.pin)S.pin=String(1000+Math.floor(Math.random()*9000));
  S._revealed=S.screen==="reveal";
  lobbyRoom=sb?{join:makeRoom}:null;
  render();
  if(isPlayer()){const hp=hashPin();if(hp)connectPlayer(hp);else if(P.was&&P.wasPin)connectPlayer(P.wasPin)}
  else if(S.screen!=="home")openRoom(S.pin).then(()=>render());

}
boot();
}
