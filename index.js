const { chromium } = require('playwright');
const {
  TOTAL_ARTIGOS,
  URL_ARTIGOS_RECENTES,
  coletarArtigos,
  converterTimestamp,
} = require('./coletaArtigos');
const {
  exibirResumoArtigos,
  validarOrdemArtigos,
} = require('./validacaoArtigos');

async function getSortedArticles() {
  let navegador;

  try {
    navegador = await chromium.launch({ headless: false });
    const pagina = await navegador.newPage();

    console.log(`[navegação] Acessando ${URL_ARTIGOS_RECENTES}`);
    await pagina.goto(URL_ARTIGOS_RECENTES, { waitUntil: 'domcontentloaded' });
    await pagina.locator('.athing').first().waitFor();

    const artigos = await coletarArtigos(pagina);
    if (artigos.length !== TOTAL_ARTIGOS) {
      throw new Error(
        `Esperados ${TOTAL_ARTIGOS} artigos, mas foram coletados ${artigos.length}.`
      );
    }

    validarOrdemArtigos(artigos);
    exibirResumoArtigos(artigos);

    return { isSorted: true, articles: artigos };
  } finally {
    if (navegador) await navegador.close();
  }
}

async function main() {
  let sucesso = false;

  try {
    await getSortedArticles();
    sucesso = true;
  } catch (erro) {
    console.error(`[falha] ${erro.message}`);
  }

  process.exit(sucesso ? 0 : 1);
}

if (require.main === module) {
  main();
}

module.exports = {
  collectArticles: coletarArtigos,
  getSortedArticles,
  parseTimestamp: converterTimestamp,
  validateArticleOrder: validarOrdemArtigos,
};
