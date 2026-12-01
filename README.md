# FiscalConsulta — versão estática para GitHub Pages

## Publicação
1. Crie um repositório público no GitHub (por exemplo, `fiscalconsulta`).
2. Extraia o ZIP e envie os arquivos para a raiz do repositório, incluindo `.nojekyll`. Não envie o ZIP inteiro.
3. Em Settings → Pages, escolha Deploy from a branch, `main` e `/ (root)`; clique em Save.
4. Abra o link exibido em Settings → Pages. Exemplo: `https://SEU-USUARIO.github.io/fiscalconsulta/`.
5. Teste uma chave NF-e/NFC-e e um CNPJ válido pelo endereço publicado.

## Funcionamento e limites
- Sem Python, sem instalação, sem credenciais. A consulta de notas identifica campos da chave e encaminha ao portal oficial; não confirma autorização.
- CNPJ.ws (preferencial, com inscrições quando disponíveis) e BrasilAPI (alternativa cadastral). O CNPJ é enviado do navegador às APIs. As respostas dependem da rede, disponibilidade, CORS e limites dos fornecedores. CNPJ.ws: 3 requisições/minuto/IP; o código também limita tentativas nessa fonte por aba e mantém cache em memória por 5 minutos. Isso não substitui controle central de acessos.
- Se CNPJ.ws bloquear a origem por CORS, BrasilAPI pode responder apenas com dados federais; ausência de IE não indica inatividade. Se ambas bloquearem/estiverem fora do ar, a consulta precisa de um backend HTTPS próprio. Não use proxies CORS públicos para contornar isso.
- Esta versão não inclui consultas SOAP diretas à SEFAZ, certificado digital ou base SQLite de MG. Para esses recursos, mantenha o projeto Python anterior e hospede-o num servidor apropriado. Nenhum certificado, senha ou token deve ser enviado ao repositório público.
- As 27 bandeiras e links estaduais foram preservados; dependem de disponibilidade externa. Teste após publicar.
- Confira os termos dos fornecedores e a adequação ao GitHub Pages: não destinado a operação de negócios online ou SaaS comercial. Para uso comercial, escolha hospedagem adequada conectada ao GitHub.
- Termos: https://www.cnpj.ws/termos-de-uso | https://brasilapi.com.br/#termos-de-uso | https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Teste local opcional
`python -m http.server 8095` nesta pasta; abra http://localhost:8095. Não necessário para o acesso ao site publicado.

Teste de JavaScript: `node --test tests/cnpj-api.test.cjs` (Node.js 18+), com respostas simuladas. As requisições reais devem ser validadas no domínio publicado.
