# Validação 2.9.0

1. Extraia o ZIP e execute `node --test` na pasta do projeto. Esperado: 92 testes, zero falhas.
2. Execute `npx --yes http-server . -a 127.0.0.1 -p 8093 -c-1` e abra http://127.0.0.1:8093.
3. Com dados fictícios, registre R$ 9.100. Confira que o Guardião aparece com retrato completo e 900 HP restantes. Confira o chapéu e os trajes da V2.8.
4. Abra Arquivos Perdidos. Confira que apenas a primeira sala está disponível. Examine as evidências; tente uma resposta errada, use a dica e resolva a cifra. Confira o desbloqueio da segunda sala.
5. Ordene os documentos na segunda sala; tente uma ordem incorreta e use Limpar sequência. Resolva a terceira sala com a combinação fictícia.
6. Confira as três relíquias e o título final. Reabra o aplicativo: a coleção deve permanecer e o saldo e HP não devem mudar durante as investigações.
7. Com a PWA instalada, carregue online e aguarde o cache; feche e reabra offline. Confira o retrato e as salas.
8. Para testar no iPhone após publicação em HTTPS, exporte o backup financeiro, abra o app online, aplique a atualização se oferecida e confirme V2.9.0. Não desinstale o app para atualizar. Ative modo avião depois do cache e teste novamente.

Limitações: os 92 testes automatizados passaram no Node 22.16.0, incluindo simulação DOM e cache. O navegador Chromium não permitiu acessar localhost neste ambiente (ERR_BLOCKED_BY_ADMINISTRATOR); teste visual e offline real pendentes. A arte dos cenários e os ícones das relíquias reutilizam recursos existentes; o retrato do Guardião é novo. O progresso das salas e demais preferências não integra o backup financeiro. Nenhuma alteração remota no GitHub foi feita.
