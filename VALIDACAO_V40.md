# Validação da V4.0 — Império Financeiro

99 testes anteriores preservados (assertivas de versão/cache atualizadas) e 14 novos. `node --test`: 113 aprovados. Teste real em Chromium bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR; o modo offline foi simulado, não validado no Safari nesta entrega.

- Antes: exportar backup completo V3.0 (foto opcional). Não publicar dados reais.
- Em localhost:8095, conferir abertura, pular abertura, navegação, modo de movimento reduzido e retrato pessoal no início, duelo e perfil. Alternar para retrato clássico e testar chapéu.
- Registrar R$ 50,25 no cofre fictício: HP deve cair exatamente 50,25. Testar vitória aos R$ 10.000 e exclusão; cartas e adversários devem recalcular.
- Em Cofre → Império financeiro, criar uma meta de R$ 2.000. Registrar receita R$ 3.000,25, despesa R$ 1.100,10, reserva R$ 1.000 e resgate R$ 200. Resultado mensal R$ 1.900,15; fluxo após reservas extras R$ 1.100,15; meta R$ 800; cofre original inalterado. Tentar resgate acima de R$ 800: rejeitar. Testar filtro mensal, CSV, excluir movimentações, datas e patrimônio (ativo R$ 5.000, dívida R$ 2.000 = R$ 3.000).
- Em Perfil → Coleção lendária, inspecionar cartas desbloqueadas, resolver casos e conferir novas cartas. Testar exclusão de um depósito e bloqueio correspondente.
- Exportar backup completo V4.0, restaurar, recarregar e conferir livro, perfil, HQ, escritório, arquivos, casos e cofre. Restaurar backup V3.0 não apaga o livro novo. Testar backup inválido e não sobrescrever outro armazenamento.
- Abrir em duas abas: alterar o livro em uma, tentar salvar na outra; deve mostrar aviso de conflito. Recarregar antes de novos registros.
- Testar em tela estreita e iPhone: menu inferior, subtelas, botões, valores, teclado, alertas, opção de atualizar. Com o cache preparado, fechar, desligar rede, reabrir, conferir cartas, livro e depósitos; restabelecer conexão antes de publicar.
- Publicar somente a edição GITHUB, conferir testes e implantação. A edição pessoal contém a foto original e nunca deve ser enviada ao repositório público.
