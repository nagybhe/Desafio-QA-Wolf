const TOTAL_ARTIGOS = 100;
const URL_ARTIGOS_RECENTES = 'https://news.ycombinator.com/newest';

function converterTimestamp(tituloTimestamp, idArtigo) {
  const valor = String(tituloTimestamp).trim();
  let milissegundos;

  if (/^\d+(?:\.\d+)?$/.test(valor)) {
    const epoch = Number(valor);
    // O Hacker News pode fornecer epoch em segundos ou milissegundos.
    milissegundos = epoch < 1e12 ? epoch * 1000 : epoch;
  } else {
    milissegundos = Date.parse(valor);
  }

  if (!Number.isFinite(milissegundos)) {
    throw new Error(
      `Timestamp inválido no artigo ${idArtigo}: ${JSON.stringify(tituloTimestamp)}`
    );
  }

  return milissegundos;
}

async function lerArtigosDaPagina(pagina) {
  return pagina.locator('.athing').evaluateAll((linhas) =>
    linhas.map((linha) => {
      const link = linha.querySelector('.titleline > a');
      const idade = linha.nextElementSibling?.querySelector('.age');

      return {
        id: linha.id,
        title: link?.textContent?.trim() ?? '',
        url: link?.href ?? '',
        timestampTitle: idade?.getAttribute('title') ?? '',
      };
    })
  );
}

async function coletarArtigos(pagina) {
  const artigosPorId = new Map();

  while (artigosPorId.size < TOTAL_ARTIGOS) {
    const artigosDaPagina = await lerArtigosDaPagina(pagina);

    for (const artigo of artigosDaPagina) {
      if (!artigo.id || artigosPorId.has(artigo.id)) continue;

      artigo.timestamp = converterTimestamp(artigo.timestampTitle, artigo.id);
      artigosPorId.set(artigo.id, artigo);
    }

    console.log(
      `[progresso] Coletados ${Math.min(artigosPorId.size, TOTAL_ARTIGOS)}/${TOTAL_ARTIGOS} artigos únicos.`
    );

    if (artigosPorId.size >= TOTAL_ARTIGOS) break;

    const linkMais = pagina.locator('.morelink');
    if ((await linkMais.count()) === 0) {
      throw new Error(
        `A paginação terminou com ${artigosPorId.size}/${TOTAL_ARTIGOS} artigos únicos.`
      );
    }

    await Promise.all([
      pagina.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      linkMais.click(),
    ]);
  }

  return Array.from(artigosPorId.values()).slice(0, TOTAL_ARTIGOS);
}

module.exports = {
  TOTAL_ARTIGOS,
  URL_ARTIGOS_RECENTES,
  coletarArtigos,
  converterTimestamp,
};
