# 221B — O Caso dos 10 Mil 🕵️

Jogo pessoal de economia para a temporada 2027. Objetivo: acumular R$ 10.000 reais, sem compras dentro do jogo e sem integrações bancárias.

**Versão:** 1.0.0 | HTML5, CSS3 e JavaScript puro | Sem bibliotecas, servidores, contas ou APIs pagas.

## Executar

1. Extraia toda a pasta do ZIP (não abra apenas o HTML dentro do ZIP).
2. Abra `index.html` no Chrome ou Edge. Mantenha os outros arquivos na mesma pasta.
3. Para desenvolvimento, opcionalmente instale o Python gratuito e execute `python -m http.server 8000` dentro da pasta; abra `http://localhost:8000`. Mantenha o mesmo endereço/porta entre sessões para acessar o mesmo armazenamento.

## Regras

- Cada pista de 1 a 140 corresponde ao valor em reais, uma única vez. Soma: R$ 9.870.
- A missão final é um depósito separado de R$ 130. Pode ser concluída a qualquer momento.
- Dinheiro avulso e presentes recebidos contam para a meta, mesmo sem pista. Um presente pode resolver uma pista de valor idêntico ainda aberta; é um único registro, não dois depósitos.
- Sorteios sugerem valores dentro de um limite definido pelo jogador. Não movimentam nem registram dinheiro. O presente sorteado é apenas uma sugestão opcional, não uma promessa de recebimento.
- 1 XP por real inteiro acumulado. Níveis e troféus são recalculados quando um registro é excluído.
- A meta pode ser alcançada sem concluir todo o tabuleiro se houver depósitos extras.

## Dados e segurança

O jogo não pede credenciais bancárias e funciona sem internet após extrair a pasta. Os registros ficam em `localStorage` no navegador. O comportamento de armazenamento de páginas `file://` depende do navegador; se necessário use o servidor local ou GitHub Pages. Não há sincronização entre dispositivos, autenticação, criptografia dedicada ou conexão bancária. Exportar JSON preserva os dados, CSV serve para planilhas. Importar JSON **substitui** o progresso após confirmação. Não publique seus backups ou anotações financeiras no GitHub. Não use o app como único registro financeiro.

## Estrutura

```text
221B-V1.0/
├── index.html
├── style.css
├── core.js
├── app.js
├── assets/
│   ├── icone.svg
│   ├── porta.webp
│   ├── tabuleiro.webp
│   └── missoes.webp
├── tests/core.test.js
├── .github/workflows/test.yml
├── .gitignore
├── .nojekyll
├── CHANGELOG.md
└── README.md
```

## Testes

Com Node.js 22 (gratuito), execute `node --test tests/core.test.js`. Os testes verificam regras financeiras, validação, sorteio e duplicidades. A ação GitHub verifica automaticamente os testes ao enviar commits.

## GitHub

Crie um repositório vazio com o nome sugerido `PROJETO-221B`, sem README inicial. Em PowerShell, dentro da pasta extraída, com Git instalado:

```powershell
git init
git add .
git commit -m "feat: primeira versão do Projeto 221B"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/PROJETO-221B.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo usuário do GitHub. Para publicar o jogo estático, use Settings → Pages → Deploy from a branch → main → / (root), em um repositório público elegível. O código ficará público; os dados locais não são enviados ao repositório. Não inclua backups no Git. Depois de publicar, importe o backup no novo endereço para migrar seu progresso. Nenhum serviço pago é necessário para execução local.

## Roadmap

- V1.1: calendário de depósitos, metas mensais, desafios semanais persistentes.
- V2.0: campanha narrativa, Moriarty, conquistas adicionais e efeitos opcionais.
- V3.0: PWA instalável e experiência offline com service worker.
- Futuro: orçamento pessoal e múltiplas metas; sincronização somente se decidida e com privacidade adequada.

Imagens: cartazes originais gerados para este projeto, convertidos para WebP. Não usa fontes externas, rastreadores ou recursos de terceiros em tempo de execução. O tema é inspirado no universo de Sherlock Holmes, sem afiliação oficial.
