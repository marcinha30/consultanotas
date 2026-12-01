/* Consultas individuais, diretamente no navegador. Sem tokens ou servidor local. */
const FiscalAPI = (() => {
  'use strict';
  const cache = new Map(), attempts = [];
  const coverage = new Set('BA GO MG PB PR PE RS SC SP SE'.split(' '));
  const normalize = s => String(s ?? '').replace(/[.\-/\s]/g,'').toUpperCase();
  function valid(c) {
    if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(c) || new Set(c).size===1) return false;
    let b=c.slice(0,12);
    for (const weights of [[5,4,3,2,9,8,7,6,5,4,3,2],[6,5,4,3,2,9,8,7,6,5,4,3,2]]) {
      const r=weights.reduce((sum,w,i)=>sum+(b.charCodeAt(i)-48)*w,0)%11;
      b+=r<2?'0':String(11-r);
    }
    return b===c;
  }
  function parseWS(j,c) {
    const e=j.estabelecimento||{}, st=e.estado||{}, city=e.cidade||{}, act=e.atividade_principal||{}, sim=j.simples||{};
    if(!j.razao_social||normalize(e.cnpj)!==c) throw Error('Resposta incompatível');
    const inscricoes=(Array.isArray(e.inscricoes_estaduais)?e.inscricoes_estaduais:[]).filter(i=>i?.inscricao_estadual&&i?.estado?.sigla).map(i=>({inscricaoEstadual:String(i.inscricao_estadual),uf:i.estado.sigla,situacao:i.ativo===true?'ATIVA':i.ativo===false?'INATIVA':'NAO_INFORMADA',fonte:'CNPJ.ws • base periódica',atualizadoEm:i.atualizado_em}));
    return {cnpj:c,razaoSocial:j.razao_social,nomeFantasia:e.nome_fantasia,uf:st.sigla,municipio:city.nome,abertura:e.data_inicio_atividade,tipo:e.tipo,cnae:act.id,atividade:act.descricao,simples:sim.simples,mei:sim.mei,federal:{situacao:e.situacao_cadastral||'NAO_INFORMADA',fonte:'CNPJ.ws • base periódica',atualizadoEm:e.atualizado_em},inscricoes};
  }
  function parseBR(j,c) {
    if(!j.razao_social||normalize(j.cnpj)!==c) throw Error('Resposta incompatível');
    return {cnpj:c,razaoSocial:j.razao_social,nomeFantasia:j.nome_fantasia,uf:j.uf,municipio:j.municipio,abertura:j.data_inicio_atividade,tipo:j.descricao_identificador_matriz_filial,cnae:j.cnae_fiscal,atividade:j.cnae_fiscal_descricao,simples:j.opcao_pelo_simples,mei:j.opcao_pelo_mei,federal:{situacao:j.descricao_situacao_cadastral||'NAO_INFORMADA',fonte:'BrasilAPI • base periódica',atualizadoEm:null},inscricoes:[]};
  }
  async function get(url) {
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
    try {
      const response=await fetch(url,{method:'GET',headers:{Accept:'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      return {status:response.status,data:response.ok?await response.json():null};
    } catch {return {status:503,data:null};} finally {clearTimeout(timer);}
  }
  async function lookup(c) {
    if(!valid(c)) throw Error('CNPJ inválido.');
    const now=Date.now(), hit=cache.get(c);
    if(hit&&now-hit.time<300000) return {...hit.data,cache:true};
    while(attempts.length&&now-attempts[0]>=61000) attempts.shift();
    let ws={status:429}, br={status:503}, data, wsOK=false;
    if(attempts.length<3){ attempts.push(now); ws=await get('https://publica.cnpj.ws/cnpj/'+encodeURIComponent(c)); }
    if(ws.status===200){try{data=parseWS(ws.data,c);wsOK=true;}catch{}}
    if(!data){br=await get('https://brasilapi.com.br/api/cnpj/v1/'+encodeURIComponent(c));if(br.status===200){try{data=parseBR(br.data,c);}catch{}}}
    if(!data) {
      if(ws.status===404&&br.status===404) throw Error('CNPJ não localizado nas fontes consultadas.');
      if(ws.status===429||br.status===429) throw Error('Limite de consultas atingido. Aguarde um minuto e tente novamente.');
      throw Error('Não foi possível consultar as fontes agora. Tente novamente mais tarde.');
    }
    const avisos=[];
    if(!wsOK) avisos.push('Fonte de inscrições estaduais indisponível ou limitada; dados federais obtidos pela BrasilAPI.');
    if(!coverage.has(data.uf)&&!data.inscricoes.some(r=>r.uf===data.uf)) avisos.push('A fonte pública de inscrições não declara cobertura para esta UF.');
    if(!data.inscricoes.some(r=>r.uf===data.uf)) avisos.push('Nenhuma inscrição confirmada na UF de origem. Ausência de dados não significa inscrição inativa ou isenta.');
    data.inscricoes.sort((a,b)=>Number(a.uf!==data.uf)-Number(b.uf!==data.uf)||a.uf.localeCompare(b.uf)||a.inscricaoEstadual.localeCompare(b.inscricaoEstadual));
    Object.assign(data,{avisos,consultadoEm:new Date().toISOString(),cache:false});
    if(cache.size>=100) cache.delete(cache.keys().next().value);
    cache.set(c,{time:Date.now(),data});
    return data;
  }
  return {valid,lookup};
})();
