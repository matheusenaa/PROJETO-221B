# Validação — V2.1.0 Crônicas de Baker Street

1. Exporte backup da versão usada para economia real. Use registros fictícios para os testes.
2. Na pasta extraída, execute `node --test` (36 aprovados esperados) e `npx --yes http-server . -a 127.0.0.1 -p 8003 -c-1`. Acesse http://localhost:8003.
3. Confirme os GIFs, barra de vida, registro de depósito, som de ataque, calendário, sorteios e histórico da versão anterior.
4. Importe backup V1.0/V1.1/V2.0.1. Confirme saldo e HP. Dossiês liberam em R$ 0, 1.000, 2.500, 5.000, 7.500, 10.000. Abra os capítulos anteriores e confira que os lacrados não abrem.
5. Registre valores fictícios em datas válidas e observe diálogos por fase. Missões diárias e semanais contam datas distintas/modalidades, não valores mínimos. Excluir registros recalcula.
6. Abra o escritório, equipe um tema disponível, recarregue e confira escolha. Exclua o depósito que liberou o tema e confira retorno a um tema elegível.
7. Ative trilha original; desative, reative, troque de aba e confirme que a música para. Teste efeitos sonoros separadamente. Áudio depende de suporte Web Audio e autorização de reprodução do navegador.
8. Aguarde `Modo offline preparado`, instale pelo navegador, feche o servidor, reabra e confira as seções e os GIFs. Teste também no iPhone após publicação HTTPS. Não limpe dados do site.
9. Teste R$ 10.000: Watson anuncia vitória e o GIF aprovado aparece. Exclua registro: HP retorna. Exporte backup e confirme importação nas versões anteriores.
10. Publicação: somente depois da validação, criar branch `dev/v2.1-chronicles` a partir da main atualizada, copiar conteúdo completo desta pasta (inclusive arquivos ocultos), preservar LICENSE, executar testes e revisar git status. Não subir backups pessoais. Publicar branch, verificar Actions, depois merge/tag. Para o iPhone, abrir online e aplicar atualização ou fechar e reabrir após instalar o cache novo.

Testes automatizados não substituem teste visual, áudio ou PWA real.
