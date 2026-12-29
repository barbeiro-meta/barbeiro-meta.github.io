// Endereço e chave pública do banco (a segurança fica nas funções do banco)
const URL_BD='https://pptikdqyifyzbrsjkntd.supabase.co',CHAVE='sb_publishable_sxFkTb_uWSgzjSkIp51fag_o2pGxMpE';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TES='<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>',PRE='<svg viewBox="0 0 24 24"><path d="M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7S7 7 7 4.500 12 3 12 7zm0 0s5 0 5-2.500S12 3 12 7z"/></svg>';
// Desenha o cartão; "antes" é o total anterior, para animar o carimbo novo
function cartao(c,antes){let h='';for(let i=1;i<=c.total;i++)h+=`<i class="${i<=c.carimbos?'y':''} ${i==c.total?'g':''} ${antes!=null&&i>antes&&i<=c.carimbos?'new':''}">${i==c.total?PRE:TES}</i>`;
 const f=c.total-c.carimbos;
 return `<div class="card"><div class="ch"><div><span>Cliente</span><b>${esc(c.nome)}</b></div><div class="n">${c.carimbos}/${c.total}</div></div><div class="st">${h}</div><div class="pr">${f<=0?`<b>Cartão completo!</b> Prêmio: ${esc(c.premio)}`:`${f==1?'Falta <b>1 carimbo</b>':`Faltam <b>${f} carimbos</b>`} para ganhar <b>${esc(c.premio)}</b>`}</div></div>`}
// Chama uma função do banco
const rpc=async(n,b)=>{const r=await fetch(URL_BD+'/rest/v1/rpc/'+n,{method:'POST',headers:{apikey:CHAVE,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw 0;const t=await r.text();return t?JSON.parse(t):null};

// Confetes coloridos estourando na tela quando o cartão completa ("pai" = janela aberta, para ficar na frente dela)
function confete(pai=document.body){tocaConfete();const v=document.createElement('canvas'),x=v.getContext('2d'),d=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;
 v.className='confete';v.setAttribute('aria-hidden','true');v.style.cssText='position:fixed;left:0;top:0;width:100vw;height:'+H+'px;pointer-events:none;z-index:99';v.width=W*d;v.height=H*d;x.scale(d,d);pai.append(v);
 const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cor=['#FF3B5C','#FFC107','#22C55E','#2D8CFF','#A855F7','#FF7A00','#FF5FC4','#12D6C5'],P=[],R=(a,b)=>a+Math.random()*(b-a);
 const estoura=(px,py,n,a0,a1,f,t)=>{for(let i=0;i<n;i++){const a=R(a0,a1),s=R(.35,1)*f;P.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t,w:R(7,12),h:R(5,16),g:R(0,6),vg:R(-9,9),b:R(0,6),c:cor[i%8],r:i%4==0})}};
 const F=Math.sqrt(H)*46;
 if(calmo)for(let i=0;i<90;i++)P.push({x:R(0,W),y:R(0,H*.75),vx:0,vy:0,t:0,w:R(7,12),h:R(5,16),g:R(0,6),vg:0,b:1.5,c:cor[i%8],r:i%4==0});
 else{estoura(W/2,H*.35,90,0,6.283,F*.6,0);estoura(0,H*.8,60,-1.45,-.75,F*1.25,0);estoura(W,H*.8,60,-2.4,-1.7,F*1.25,0);estoura(W*.25,H*.25,45,0,6.283,F*.5,0);estoura(W*.75,H*.25,45,0,6.283,F*.5,0)}
 const fim=calmo?2.5:4.8;let ini=0,ult=0;
 const q=ms=>{if(!ini)ini=ult=ms;const T=(ms-ini)/1000,dt=Math.min((ms-ult)/1000,.04);ult=ms;x.clearRect(0,0,W,H);
  if(T>fim||!v.isConnected)return v.remove();x.globalAlpha=Math.min(1,(fim-T)/.9);
  for(const p of P){if(T<p.t)continue;if(!calmo){const k=Math.exp(-2.1*dt);p.vx*=k;p.vy=p.vy*k+620*dt;p.x+=(p.vx+Math.sin(T*3+p.b)*22)*dt;p.y+=p.vy*dt;p.g+=p.vg*dt;p.b+=7*dt}
   x.save();x.translate(p.x,p.y);x.rotate(p.g);x.scale(1,calmo?1:Math.cos(p.b));x.fillStyle=p.c;if(p.r){x.beginPath();x.arc(0,0,p.w/2,0,7);x.fill()}else x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
  requestAnimationFrame(q)};requestAnimationFrame(q)}
// Som dos confetes: o celular só libera áudio depois do primeiro toque na tela
let som=null,somBuf=null,devendo=0;const somURL=new URL('confete.mp3',document.currentScript.src).href;
const liberaSom=()=>{try{if(!som){som=new(window.AudioContext||window.webkitAudioContext)();fetch(somURL).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>som.decodeAudioData(b,d=>{somBuf=d;if(Date.now()<devendo)tocaConfete()},()=>{})).catch(()=>{})}if(som.state!='running')som.resume().then(()=>{if(Date.now()<devendo)tocaConfete()}).catch(()=>{})}catch(e){}};
['touchend','click'].forEach(t=>addEventListener(t,liberaSom,{capture:true,passive:true}));
function tocaConfete(){if(!som||!somBuf||som.state!='running'){if(Date.now()>devendo)devendo=Date.now()+4500;return} // sem toque ainda: toca se a pessoa tocar na tela durante os confetes
 devendo=0;try{if(navigator.audioSession){navigator.audioSession.type='playback';setTimeout(()=>navigator.audioSession.type='auto',3000)}}catch(e){} // iPhone no silencioso

 const n=som.createBufferSource();n.buffer=somBuf;n.connect(som.destination);n.start(); // um estouro só
 tocaConfete.vezes=(tocaConfete.vezes||0)+1}

// Foto da barbearia escolhida pelo dono; sem ela, fica a logo original. A última fica guardada no celular para abrir rápido
const imgLogo=document.querySelector('.logo'),LOGO0=imgLogo.src;
imgLogo.addEventListener('load',()=>{const p=imgLogo.naturalWidth/imgLogo.naturalHeight;imgLogo.classList.toggle('redonda',imgLogo.src!==LOGO0&&p>.8&&p<1.25)});
function poeLogo(l){const s=l||LOGO0;if(imgLogo.src!==s){imgLogo.src=s;imgLogo.alt=l?'Foto da barbearia':'Leste Barbearia'}try{l?localStorage.fidLogo=l:localStorage.removeItem('fidLogo')}catch(e){}}
try{if(localStorage.fidLogo)poeLogo(localStorage.fidLogo)}catch(e){}
const carregaLogo=async b=>{try{const l=await rpc('fid_logo',b);poeLogo(l);return l}catch(e){return null}};
// Diminui a foto antes de enviar
async function reduzFoto(f){const u=URL.createObjectURL(f),i=new Image();try{i.src=u;await i.decode();
 for(const m of[480,360,240]){const k=Math.min(1,m/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas'),x=c.getContext('2d');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));
  x.drawImage(i,0,0,c.width,c.height);if(/png|webp|svg/.test(f.type)){const p=c.toDataURL('image/png');if(p.length<390000)return p}
  x.globalCompositeOperation='destination-over';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);const j=c.toDataURL('image/jpeg',.86);if(j.length<390000)return j}
 throw 0}finally{URL.revokeObjectURL(u)}}
