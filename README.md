# FiscalConsulta — NF-e, NFC-e e CNPJ / IE

Sistema web de acesso público para identificação de documentos fiscais eletrônicos pela chave de acesso e consulta de informações cadastrais de empresas pelo CNPJ.

## Funcionalidades

### NF-e / NFC-e

* Identificação de NF-e (modelo 55) e NFC-e (modelo 65).
* Identificação automática da UF emissora pela chave de acesso.
* Exibição da bandeira do estado ou do Distrito Federal, quando disponível.
* Identificação da série, número da nota e CNPJ do emitente.
* Redirecionamento ao Portal Nacional da NF-e ou ao portal estadual de NFC-e correspondente.
* Cópia rápida da chave de acesso.

### CNPJ / Inscrição Estadual

* Consulta de CNPJ numérico ou alfanumérico, com validação dos dígitos verificadores.
* Exibição da razão social e nome fantasia.
* Identificação de matriz ou filial.
* Consulta da situação cadastral federal.
* Consulta das inscrições estaduais e respectivas situações, quando disponíveis.
* Identificação automática da UF e do município.
* Exibição da data de abertura da empresa.
* Consulta do CNAE principal e atividade econômica.
* Informações sobre opção pelo Simples Nacional e MEI, quando disponíveis.
* Identificação da fonte dos dados e da data de atualização, quando informada.

### Recursos gerais

* Interface responsiva para computadores e dispositivos móveis.
* Acesso sem login ou instalação de programas.
* Navegação entre as consultas de notas fiscais e de CNPJ.

## Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript Vanilla
* CNPJ.ws — API pública utilizada como fonte principal.
* BrasilAPI — fonte alternativa para dados cadastrais de CNPJ.
* GitHub Pages — hospedagem estática do site.

## Como Utilizar

### Consulta de NF-e / NFC-e

1. Selecione a aba **NF-e / NFC-e**.
2. Digite ou cole a chave de acesso com 44 dígitos.
3. Clique em **Consultar** para identificar os dados contidos na chave.
4. Copie a chave e acesse o portal oficial pelo botão exibido para realizar a consulta fiscal.

### Consulta de CNPJ / IE

1. Selecione a aba **CNPJ / Inscrição Estadual**.
2. Informe o CNPJ da empresa.
3. Clique em **Consultar CNPJ**.
4. Confira os dados cadastrais e as inscrições estaduais retornadas pelas fontes disponíveis.

## Estrutura do Projeto

```text
/
├── index.html
├── style.css
├── notas.js
├── cnpj-api.js
├── app.js
├── .nojekyll
├── tests/
│   └── cnpj-api.test.cjs
└── README.md
```

## Observações

* A identificação da chave não confirma a existência, autorização ou situação fiscal da nota. A confirmação deve ser realizada no portal oficial.
* As consultas de CNPJ dependem da disponibilidade, cobertura e limites das APIs públicas, cujos dados podem apresentar defasagem.
* A ausência de inscrição estadual nas fontes consultadas não significa que a empresa esteja inativa ou isenta.
* Este projeto é independente e não representa um portal oficial do governo.

## Objetivo

Centralizar em uma única plataforma o acesso às consultas de documentos fiscais eletrônicos e às informações cadastrais de empresas brasileiras, facilitando a localização dos portais oficiais e dos dados fiscais disponíveis.

## Autor

Márcia Cristina Jaublot de Souza
