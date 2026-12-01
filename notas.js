(() => {
"use strict";
const estados = {
        "11": { nome:"Rondônia", uf:"RO", logo:"https://upload.wikimedia.org/wikipedia/commons/f/fa/Bandeira_de_Rond%C3%B4nia.svg" },
        "12": { nome:"Acre", uf:"AC", logo:"https://upload.wikimedia.org/wikipedia/commons/4/4c/Bandeira_do_Acre.svg" },
        "13": { nome:"Amazonas", uf:"AM", logo:"https://upload.wikimedia.org/wikipedia/commons/6/6b/Bandeira_do_Amazonas.svg" },
        "14": { nome:"Roraima", uf:"RR", logo:"https://upload.wikimedia.org/wikipedia/commons/9/98/Bandeira_de_Roraima.svg" },
        "15": { nome:"Pará", uf:"PA", logo:"https://upload.wikimedia.org/wikipedia/commons/0/02/Bandeira_do_Par%C3%A1.svg" },
        "16": { nome:"Amapá", uf:"AP", logo:"https://upload.wikimedia.org/wikipedia/commons/0/0c/Bandeira_do_Amap%C3%A1.svg" },
        "17": { nome:"Tocantins", uf:"TO", logo:"https://upload.wikimedia.org/wikipedia/commons/f/ff/Bandeira_do_Tocantins.svg" },
        "21": { nome:"Maranhão", uf:"MA", logo:"https://upload.wikimedia.org/wikipedia/commons/4/45/Bandeira_do_Maranh%C3%A3o.svg" },
        "22": { nome:"Piauí", uf:"PI", logo:"https://upload.wikimedia.org/wikipedia/commons/3/33/Bandeira_do_Piau%C3%AD.svg" },
        "23": { nome:"Ceará", uf:"CE", logo:"https://upload.wikimedia.org/wikipedia/commons/2/2e/Bandeira_do_Cear%C3%A1.svg" },
        "24": { nome:"Rio Grande do Norte", uf:"RN", logo:"https://upload.wikimedia.org/wikipedia/commons/3/30/Bandeira_do_Rio_Grande_do_Norte.svg" },
        "25": { nome:"Paraíba", uf:"PB", logo:"https://upload.wikimedia.org/wikipedia/commons/b/bb/Bandeira_da_Para%C3%ADba.svg" },
        "26": { nome:"Pernambuco", uf:"PE", logo:"https://upload.wikimedia.org/wikipedia/commons/5/59/Bandeira_de_Pernambuco.svg" },
        "27": { nome:"Alagoas", uf:"AL", logo:"https://upload.wikimedia.org/wikipedia/commons/8/88/Bandeira_de_Alagoas.svg" },
        "28": { nome:"Sergipe", uf:"SE", logo:"https://upload.wikimedia.org/wikipedia/commons/b/be/Bandeira_de_Sergipe.svg" },
        "29": { nome:"Bahia", uf:"BA", logo:"https://upload.wikimedia.org/wikipedia/commons/2/28/Bandeira_da_Bahia.svg" },
        "31": { nome:"Minas Gerais", uf:"MG", logo:"https://upload.wikimedia.org/wikipedia/commons/f/f4/Bandeira_de_Minas_Gerais.svg" },
        "32": { nome:"Espírito Santo", uf:"ES", logo:"https://upload.wikimedia.org/wikipedia/commons/4/43/Bandeira_do_Esp%C3%ADrito_Santo.svg" },
        "33": { nome:"Rio de Janeiro", uf:"RJ", logo:"https://upload.wikimedia.org/wikipedia/commons/7/73/Bandeira_do_estado_do_Rio_de_Janeiro.svg" },
        "35": { nome:"São Paulo", uf:"SP", logo:"https://upload.wikimedia.org/wikipedia/commons/2/2b/Bandeira_do_estado_de_S%C3%A3o_Paulo.svg" },
        "41": { nome:"Paraná", uf:"PR", logo:"https://upload.wikimedia.org/wikipedia/commons/9/93/Bandeira_do_Paran%C3%A1.svg" },
        "42": { nome:"Santa Catarina", uf:"SC", logo:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Bandeira_de_Santa_Catarina.svg" },
        "43": { nome:"Rio Grande do Sul", uf:"RS", logo:"https://upload.wikimedia.org/wikipedia/commons/6/63/Bandeira_do_Rio_Grande_do_Sul.svg" },
        "50": { nome:"Mato Grosso do Sul", uf:"MS", logo:"https://upload.wikimedia.org/wikipedia/commons/6/64/Bandeira_de_Mato_Grosso_do_Sul.svg" },
        "51": { nome:"Mato Grosso", uf:"MT", logo:"https://upload.wikimedia.org/wikipedia/commons/0/0b/Bandeira_de_Mato_Grosso.svg" },
        "52": { nome:"Goiás", uf:"GO", logo:"https://upload.wikimedia.org/wikipedia/commons/b/be/Flag_of_Goi%C3%A1s.svg" },
        "53": { nome:"Distrito Federal", uf:"DF", logo:"https://upload.wikimedia.org/wikipedia/commons/3/3c/Bandeira_do_Distrito_Federal_%28Brasil%29.svg" }
    };
const urlsNfcePorUF = {
        "11":"https://nfce.sefin.ro.gov.br/home.jsp",
        "12":"http://sefaznet.ac.gov.br/nfce/consulta.xhtml",
        "13":"https://www.sefaz.am.gov.br/nfce/formConsulta.do",
        "14":"https://portalweb.sefaz.rr.gov.br/nfce/servlet/wp_consulta_nfce",
        "15":"https://app.sefa.pa.gov.br/consulta-nfce/#/consulta",
        "16":"https://www.sefaz.ap.gov.br/sate/seg/SEGf_AcessarFuncao.jsp?cdFuncao=FIS_1261",
        "17":"https://www.sefaz.to.gov.br/nfce/consulta",
        "21":"http://www.nfce.sefaz.ma.gov.br/portal/consultarnfce.jsp",
        "22":"https://webas.sefaz.pi.gov.br/nfceweb/consultarNFCe.jsf",
        "23":"https://nfce.sefaz.ce.gov.br/pages/consultaNota.jsf",
        "24":"https://nfce.sefaz.rn.gov.br/portalDFE/NFCe/ConsultaNFCe.aspx",
        "25":"https://www.sefaz.pb.gov.br/nfce",
        "26":"https://nfce.sefaz.pe.gov.br/nfce-web/consultarNFCe",
        "27":"https://nfce.sefaz.al.gov.br/consultaNFCe.htm",
        "28":"https://www.sefaz.se.gov.br/portal/portalInternet.jsp",
        "29":"https://nfe.sefaz.ba.gov.br/servicos/nfce/default.aspx",
        "31":"https://portalsped.fazenda.mg.gov.br/portalnfce/sistema/consultaarg.xhtml",
        "32":"https://app.sefaz.es.gov.br/ConsultaNFCe",
        "33":"https://consultadfe.fazenda.rj.gov.br/consultaDFe/paginas/consultaChaveAcesso.faces",
        "35":"https://www.nfce.fazenda.sp.gov.br/consulta",
        "41":"https://www.fazenda.pr.gov.br/nfce/qrcode",
        "42":"https://sat.sef.sc.gov.br/tax.NET/Sat.Dfe.NFCe.Web/ConsultaNfce.aspx",
        "43":"https://www.sefaz.rs.gov.br/NFCE/NFCE-COM.aspx",
        "50":"https://www.dfe.ms.gov.br/nfce",
        "51":"https://www.sefaz.mt.gov.br/nfce/consultanfce",
        "52":"http://nfe.sefaz.go.gov.br/nfeweb/sites/nfe/consulta-completa",
        "53":"https://dec.fazenda.df.gov.br/ConsultarNFCe.aspx"
    };
const portalNfe = "https://www.nfe.fazenda.gov.br/portal/consultaRecaptcha.aspx?tipoConsulta=resumo&tipoConteudo=d09fwabTnLk=";
const campo = document.getElementById('chave');
const resultado = document.getElementById('resultado');
const byId = id => document.getElementById(id);
function mostrar(tipo, focus=false) {
  const nota = tipo === 'nota';
  byId('consulta-nota').hidden = !nota;
  byId('consulta-cnpj').hidden = nota;
  byId('tab-nota').setAttribute('aria-pressed', String(nota));
  byId('tab-cnpj').setAttribute('aria-pressed', String(!nota));
  if (focus) byId(nota ? 'chave' : 'cnpj').focus();
}
byId('tab-nota').addEventListener('click', () => mostrar('nota',true));
byId('tab-cnpj').addEventListener('click', () => mostrar('cnpj',true));
function erro(mensagem) {
  const div = document.createElement('div'); div.className='erro'; div.textContent=mensagem; resultado.replaceChildren(div);
}
function consultarNota() {
  const chave = campo.value.replace(/\D/g,'');
  resultado.replaceChildren();
  if (chave.length !== 44) return erro('A chave precisa ter 44 dígitos.');
  const estado = estados[chave.slice(0,2)];
  if (!estado) return erro('Estado não identificado pela chave.');
  const modelo = chave.slice(20,22);
  if (!['55','65'].includes(modelo)) return erro('Modelo não suportado. Informe uma chave de NF-e (55) ou NFC-e (65).');
  const nfe = modelo === '55';
  const url = nfe ? portalNfe : urlsNfcePorUF[chave.slice(0,2)];
  if (!url) return erro('Link de consulta não encontrado para este estado.');
  const serie = chave.slice(22,25), numero = chave.slice(25,34), cnpj = chave.slice(6,20);
  const visual = s => s.replace(/^0+/, '') || '0';
  // Campos interpolados são apenas dígitos verificados e constantes locais.
  resultado.innerHTML = `<div class="card">
    <div class="logo-area" id="bandeira-uf">${estado.uf} · SEFAZ</div>
    <div class="alerta">UF identificada pela chave</div>
    <h2>${estado.nome} (${estado.uf})</h2><h3>${nfe?'NF-e':'NFC-e'}</h3>
    <div class="dados-nota"><div class="dado-nota"><span>Série</span><strong>${visual(serie)}</strong><small>Na chave: ${serie}</small></div><div class="dado-nota"><span>Número da nota</span><strong>${visual(numero)}</strong><small>Na chave: ${numero}</small></div></div>
    <p><strong>CNPJ do emitente (na chave):</strong> ${cnpj}</p>
    <p><strong>Chave:</strong> ${chave}</p>
    <p class="nota-aviso">A identificação não confirma a existência, autorização ou situação fiscal da nota. Abra o portal oficial e informe a chave para consultar.</p>
    <div class="linha-botoes"><a class="botao-link" href="${url}" target="_blank" rel="noopener noreferrer">${nfe?'Abrir Portal NF-e':'Abrir SEFAZ NFC-e'}</a><button id="copiar-chave" class="botao-secundario" type="button">Copiar chave</button></div>
    <p id="nota-feedback" role="status"></p></div>`;
  const logo = byId('bandeira-uf');
  const bandeira = document.createElement('img');
  bandeira.alt = `Bandeira de ${estado.nome}`;
  bandeira.referrerPolicy = 'no-referrer';
  bandeira.addEventListener('load', () => logo.replaceChildren(bandeira), {once:true});
  bandeira.addEventListener('error', () => {logo.textContent = `${estado.uf} · SEFAZ`;}, {once:true});
  bandeira.src = estado.logo;
  byId('copiar-chave').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(chave); byId('nota-feedback').textContent='Chave copiada.'; }
    catch { campo.focus(); campo.select(); byId('nota-feedback').textContent='Chave selecionada. Pressione Ctrl+C para copiar.'; }
  });
}
campo.removeAttribute('maxlength');
campo.addEventListener('input', () => { campo.value=campo.value.replace(/\D/g,''); resultado.replaceChildren(); if(campo.value.length===44) consultarNota(); });
campo.addEventListener('keydown', e => {if(e.key==='Enter'){e.preventDefault();consultarNota();}});
byId('consultar-nota').addEventListener('click', consultarNota);
byId('limpar-nota').addEventListener('click', () => {campo.value='';resultado.replaceChildren();campo.focus();});
if(location.hash==='#cnpj') mostrar('cnpj');
})();
