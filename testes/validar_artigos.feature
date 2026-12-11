# language: pt
Funcionalidade: Validar a ordem dos artigos mais recentes do Hacker News

  Cenário: Buscar e validar os artigos mais recentes
    Quando eu solicito os 100 artigos mais recentes
    Então os artigos devem estar ordenados do mais novo para o mais antigo
