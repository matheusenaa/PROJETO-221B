# Validação V1.1 — Operação Watson

## Ambiente e evidência

- 17 testes Node: regras V1.0, backup, novas métricas, turbo, manifesto, simulação de cache e conferência dos IDs HTML/JS.
- O Chromium iniciou, mas bloqueou a navegação localhost com ERR_BLOCKED_BY_ADMINISTRATOR. Portanto não houve teste visual, de interação real, instalação ou offline real neste ambiente.

## Testar em uma pasta separada, com dados fictícios

1. Exporte JSON da V1.0 antes de mexer no jogo. Abra a cópia V1.1 e importe o backup; confira saldo, pistas, XP, presentes e histórico.
2. Em uma cópia de teste vazia: registre pista de R$ 50, avulso de R$ 25,50 e presente de R$ 100. Saldo R$ 175,50. Confira calendário, origem e média (R$ 58,50).
3. Defina o limite da roleta em R$ 10. Gire cada modalidade; nenhum sorteio deve alterar o saldo. Clique Preparar registro e confira o tipo e valor; não confirme sem ter guardado dinheiro.
4. Abra um envelope, confira bloqueio dos demais, gere novo conjunto. Gere turbo: soma <= R$ 10, nenhuma pista duplicada, saldo intacto.
5. Altere meta mensal e som; recarregue e verifique persistência. Navegue no calendário e selecione uma data com depósito. Confira gráficos e conquistas.
6. Exporte JSON, importe na V1.0 em ambiente de teste separado. Teste restauração e exclusão de um registro.
7. PWA: em localhost ou site HTTPS, espere o status Modo offline preparado. Desative a rede, recarregue, registre um depósito fictício e confira persistência. No iPhone Safari, Compartilhar > Adicionar à Tela de Início; Android Chrome, menu > Instalar aplicativo. Confira ícone e lançamento.
8. Confira layout e som no computador e no celular. Se usar dois aparelhos, exporte/importar backup manualmente; não há sincronização. Não zere o progresso real para testar.

Somente depois de validar: merge para main e tag v1.1.0. Mantenha o backup original guardado.
