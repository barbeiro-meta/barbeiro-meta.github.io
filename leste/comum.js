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
