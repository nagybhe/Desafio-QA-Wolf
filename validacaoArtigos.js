function validarOrdemArtigos(artigos) {
  const violacoes = [];

  for (let indice = 0; indice < artigos.length - 1; indice += 1) {
    const artigoAtual = artigos[indice];
    const proximoArtigo = artigos[indice + 1];

    if (artigoAtual.timestamp >= proximoArtigo.timestamp) continue;

    violacoes.push(
      `Posições ${indice + 1} e ${indice + 2}: ` +
        `#${artigoAtual.id} (${new Date(artigoAtual.timestamp).toISOString()}) vem antes de ` +
        `#${proximoArtigo.id} (${new Date(proximoArtigo.timestamp).toISOString()}), mas é mais antigo.`
    );
  }

  if (violacoes.length > 0) {
    throw new Error(
      `A ordenação dos artigos falhou (${violacoes.length} quebra(s)):\n` +
        violacoes.join('\n')
    );
  }
}

function exibirResumoArtigos(artigos) {
  const primeiroArtigo = artigos[0];
  const centesimoArtigo = artigos[artigos.length - 1];

  console.log('[sucesso] Os 100 artigos estão ordenados do mais novo para o mais antigo.');
  console.log(
    `[sucesso] Primeiro: #${primeiroArtigo.id} — ${primeiroArtigo.title} — ${new Date(primeiroArtigo.timestamp).toISOString()}`
  );
  console.log(
    `[sucesso] Centésimo: #${centesimoArtigo.id} — ${centesimoArtigo.title} — ${new Date(centesimoArtigo.timestamp).toISOString()}`
  );
}

module.exports = {
  exibirResumoArtigos,
  validarOrdemArtigos,
};
