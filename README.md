# 221B — O Caso dos 10 Mil | Sherlock vs. Moriarty

**Versão 2.0.1** · Temporada 2027 · Meta R$ 10.000 · HTML, CSS e JavaScript puro. Sem bibliotecas externas, anúncios, integrações bancárias ou serviços pagos necessários.

## Executar e preservar seus dados

1. Extraia toda a pasta. Abra `index.html` no Chrome ou Edge para testar localmente. Não abra o HTML dentro do ZIP.
2. Para testar PWA e offline, execute `npx --yes http-server . -a 127.0.0.1 -p 8002 -c-1` dentro da pasta e acesse `http://localhost:8002` (Node.js/NPM gratuitos), ou publique no GitHub Pages HTTPS.
3. Antes de atualizar, exporte um backup JSON na versão anterior. A V2.0 usa a mesma chave `221b.game.v1` e o mesmo esquema `schema: 1`. No mesmo navegador e endereço, o saldo permanece; se mudar de endereço, pasta ou aparelho, importe o backup.
4. O JSON exportado pela V2.0 também pode ser lido pela V1.0. Preferências de som e meta mensal ficam em uma chave local separada e não fazem parte do backup financeiro.

## V2.0 — Sherlock vs. Moriarty

- Chefão de 10.000 HP. R$ 1 realmente guardado equivale a 1 HP; centavos equivalem a frações de HP. Vitória apenas ao atingir R$ 10.000, inclusive com depósitos anteriores, avulsos e presentes.
- Cinco fases visuais, retrato cinematográfico animado, animação de impacto, dano flutuante, aviso na tela e cena final animada com a placa Caso Encerrado — Missão Concluída. Som respeita a opção de Watson e animações respeitam movimento reduzido.
- Golpe crítico determinístico por identificador do depósito (aproximadamente 15%), com bônus de 25% dos HP de dano em XP, arredondado para baixo. Combo por dias consecutivos: a partir de três dias, 5 XP por dia da sequência, limitado a 35 XP, uma vez por data. Bônus são exclusivamente virtuais, nunca alteram saldo ou HP.
- Seis capítulos, mapa textual da campanha, inventário, baús de marcos e moedas virtuais acumuladas automaticamente. Não há loja, decoração do escritório nem chefões adicionais nesta versão.
- O RPG é recalculado dos registros financeiros, sem chave de dados extra. Importação, exclusão e reset recalculam HP, recompensas e histórico; a restauração não reproduz a animação dos ataques. O histórico visual mostra os últimos oito registros.
- A PWA inclui os dois GIFs aprovados e as duas imagens estáticas para movimento reduzido e os scripts no cache offline. A primeira abertura online prepara o cache; use Aplicar atualização quando disponível ou feche todas as janelas/abas da versão anterior e abra novamente conectado. Não apague os dados do site.
- Desenvolvimento: branch `dev/v2.0-moriarty`; publicação apenas após validação prática. Execute `node --test`.

## Novidades da Operação Watson

- Calendário mensal navegável, segunda a domingo, com detalhes e total de depósitos do dia e mês.
- Contagem regressiva para 2027, ou dias de campanha restantes até 31/12/2027.
- Metas diária, semanal e mensal (mensal ajustável, padrão R$ 833,34). Metas diária e semanal são arredondadas para cima a partir da meta anualizada.
- Relatório com média por depósito, dias ativos, melhor mês, sequência recente, últimos 12 meses e distribuição por tipo de registro. A projeção é linear, com o ritmo dos últimos 30 dias corridos ou desde o primeiro depósito se mais recente. Não inclui rendimentos nem é garantia. Valores que projetem mais de 100 anos não exibem data.
- Roleta animada com modalidade de pista, avulso e presente, respeitando o limite informado. Som opcional (desligado por padrão). A roda é ilustrativa, não representa valores fixos.
- Três envelopes com missões surpresa; escolha um, ou gere um novo conjunto. Não exigem dinheiro nem registram depósitos.
- Modo turbo: até três pistas abertas distintas, com soma dentro do limite da roleta. Cada registro precisa ser confirmado individualmente.
- Cinco conquistas secretas adicionais; recalculadas com o histórico, sem pagamento ou bônus financeiro fictício.
- PWA: manifesto, ícones, service worker e cache dos recursos locais. Requer primeira visita online, HTTPS ou localhost. Sem sincronização entre aparelhos.

## Regras financeiras (preservadas da V1.0)

Cada pista de 1 a 140 é um valor em reais único. Soma: R$ 9.870, mais missão final independente de R$ 130. Avulsos e presentes contam para a mesma meta. Um presente pode resolver uma pista de valor idêntico ainda aberta, mas conta apenas uma vez no saldo. O jogo não movimenta contas. Registre somente valores realmente guardados e não comprometa despesas essenciais. Sorteios são opcionais e não são promessas de presentes. 1 XP por real inteiro acumulado.

## Privacidade

Dados e preferências ficam em localStorage. Não há autenticação, sincronização, criptografia dedicada ou rastreamento. Importar JSON substitui os registros após confirmação. O CSV é destinado a planilhas. Não publique seus backups no GitHub. Faça backup antes de atualizar, trocar de aparelho ou limpar dados do navegador. A instalação em tela inicial pode ter armazenamento próprio, especialmente no iOS; use backup/importação se necessário.

## Testes

Node.js 22, gratuito, sem npm install:

```sh
node --test tests/*.test.js
```

O workflow GitHub Actions executa a mesma suíte. Consulte VALIDACAO_V2.md para testes manuais. Os testes PWA simulam o service worker e não substituem instalação/uso offline em navegador real.

## GitHub (repositório existente)

Use a branch `dev/v2.0-moriarty`, copie a pasta extraída para a raiz do clone, preservando LICENSE e .git, execute os testes, commit e push. Abra PR para main somente após validar. As tags v1.0.0 e v1.1.0 continuam intactas. Após merge, GitHub Pages publica main automaticamente. Crie a tag v2.0.1 apenas após aprovação. Não altere a origem do site nem a chave de armazenamento.

Estrutura: `core.js` (regras originais), `app.js` (interface original), `watson-core.js` (cálculos), `watson.js` (interface Watson), `battle-core.js` (regras RPG), `battle.js` (interface RPG), `style.css`, `manifest.webmanifest`, `sw.js`, `assets/`, `tests/`, `.github/workflows/test.yml`.

Imagens: cartazes originais do projeto. Tema inspirado em Sherlock Holmes, sem afiliação oficial. Nenhuma dependência externa em tempo de execução.
