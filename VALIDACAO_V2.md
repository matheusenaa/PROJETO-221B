# Validação V2.0.1 — usar somente dados fictícios em ambiente separado

1. Exporte o backup financeiro da V1.1 antes de qualquer atualização.
2. Extraia o ZIP; na pasta 221B-V2.0.1 execute `node --test` (28 testes esperados).
3. Execute `npx --yes http-server . -a 127.0.0.1 -p 8002 -c-1` e abra http://localhost:8002. O endereço é separado do GitHub Pages; se já usou o localhost, exporte o backup antes de testar.
4. Importe um backup fictício anterior e confira o saldo. HP deve ser 10.000 menos o saldo em reais, limitado a zero.
5. Com saldo fictício zerado, registre R$ 50,25 avulso: HP 9.949,75. Confira aviso, animação e histórico. Ative/desative sons no controle da roleta.
6. Registre presente vinculado a uma pista e confira que reduz o HP uma única vez. Tente a mesma pista e confirme bloqueio.
7. Registre valores de teste até R$ 2.500, 5.000, 7.500 e 10.000: observe fases e capítulos. O último depósito revela a animação aprovada Caso Encerrado e vitória. Exclua um registro e confira a reversão.
8. Exporte JSON e importe de novo. Confira saldo, HP e itens. Não restaure dados fictícios na versão pública.
9. Instale a PWA após carregar online e confira o status de offline. Feche o servidor e teste a reabertura offline. Depois, na publicação real, valide Safari/iPhone e atualização do cache sem limpar dados.
10. Confira o loop do retrato e da vitória, e a imagem estática se a preferência de movimento reduzido estiver ligada.
11. Preserve o repositório main e a tag v1.1.0. Faça commit na branch dev/v2.0-moriarty; só publique após aprovação.
