# Guia do projeto

Este repositório contém o desafio técnico da QA Wolf. O fluxo principal está em `index.js`: ele abre o Hacker News, coleta 100 artigos únicos da seção de itens mais recentes e verifica a ordem dos timestamps.

## Requisitos

- Node.js
- Dependências instaladas com `npm install`
- Chromium instalado para a versão do Playwright declarada no projeto

## Executar a validação

Na raiz do projeto, execute:

```bash
node index.js
```

O navegador abre em modo visível. O terminal informa o progresso da paginação e, ao final, exibe o primeiro e o centésimo artigo com seus timestamps. O processo termina com código `0` se a validação passar e `1` se ocorrer uma falha.

## Estrutura principal

```text
.
├── servidores/                # Servidores auxiliares Express e Hono
├── testes/                    # Cenário Gherkin e etapas do Cucumber
├── relatorios/                # Relatório JSON gerado pelo Cucumber
├── index.js                   # Orquestração e ciclo do navegador
├── coletaArtigos.js           # Extração, timestamps e paginação
├── validacaoArtigos.js        # Ordenação e resumo da validação
├── package.json               # Dependências e metadados do Node.js
├── playwright.config.js       # Configuração do Playwright Test
├── cucumber.js                # Configuração do Cucumber
├── README.md                  # Enunciado do desafio em português
├── GUIA_DO_PROJETO.md         # Este guia
```

Para executar o cenário Gherkin e gerar o relatório JSON em `relatorios/resultado_cucumber.json`, rode `npx cucumber-js testes/validar_artigos.feature`.

Os nomes `index.js`, `package.json`, `playwright.config.js` e `cucumber.js` são mantidos por serem usados pelo enunciado ou reconhecidos pelas ferramentas.
