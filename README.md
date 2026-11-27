# Projeto Adopet — Testes Automatizados com Cypress

Projeto de automação de testes para a aplicação **Adopet** (plataforma de adoção de pets), desenvolvido durante os estudos de QA com **Cypress**. Reúne testes de **interface (E2E)** e testes de **API**, com geração de relatório em HTML.

## Tecnologias

- [Cypress](https://www.cypress.io/) `^13.6.4`
- [Mochawesome](https://github.com/adamgruber/mochawesome) `^8.1.1` (relatórios HTML)
- Node.js / npm
- JavaScript

## O que é testado

- **Login**: cenários com dados incorretos
- **Cadastro**: cenários com dados incorretos
- **Interceptação de requisições** (`cy.intercept`) com stubs para simular respostas do back-end
- **Testes de API** com `cy.request`, usando token de autorização

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- npm (instalado junto com o Node.js)
- Aplicação **Adopet** (front-end e API) rodando localmente ou em um ambiente acessível

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre na pasta do projeto
cd projeto-adopet

# Instale as dependências
npm install
```

## Configuração

Os testes de API usam um token de autorização, que fica no arquivo `cypress.env.json` na raiz do projeto. Esse arquivo **não é versionado** (está no `.gitignore`), então você precisa criá-lo:

```json
{
  "authorization": "Bearer <seu-token-aqui>"
}
```

No código dos testes, acesse o valor com `Cypress.env('authorization')`.

> ⚠️ Nunca faça commit desse arquivo nem compartilhe seu token. Tokens expiram, então se os testes de API falharem com erro de autorização, gere um novo token e atualize o arquivo.

## Como executar

**Modo interativo** (abre a interface do Cypress):

```bash
npx cypress open
```

**Modo headless** (executa todos os testes no terminal):

```bash
npx cypress run
```

**Executar um arquivo específico:**

```bash
npx cypress run --spec "cypress/e2e/nome-do-teste.cy.js"
```

## Relatórios e vídeos

O projeto está configurado em `cypress.config.js` para:

- Gerar relatório **HTML** com Mochawesome na pasta `cypress/results`, com timestamp no nome do arquivo (os relatórios anteriores não são sobrescritos)
- Gravar **vídeo** da execução dos testes no modo headless

## Estrutura do projeto

```
projeto-adopet/
├── cypress/
│   ├── e2e/              # Arquivos de teste
│   └── results/          # Relatórios gerados (Mochawesome)
├── cypress.config.js     # Configuração do Cypress
├── cypress.env.json      # Variáveis de ambiente locais (não versionado)
├── package.json
├── .gitignore
├── LICENSE
└── README.md
```

## Autor

**Guilherme Moreira Revoredo**

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
