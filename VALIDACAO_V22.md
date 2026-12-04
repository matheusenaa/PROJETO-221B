# Validação V2.2 — Universo 221B

1. Execute `node --test`: 44 testes devem passar, sem falhas.
2. Inicie `npx --yes http-server . -a 127.0.0.1 -p 8086 -c-1` e abra http://localhost:8086. Use apenas depósitos fictícios.
3. Vá a Escritório. A lareira e a iluminação do cenário devem animar. A lupa inicial deve aparecer na estante. Clique nela e verifique a descrição.
4. Clique Guardar na lupa: deve desaparecer. Clique Equipar: deve reaparecer. Recarregue e confirme que a escolha persiste.
5. Registre R$ 1.000 fictícios. O mandado aparece e são concedidas 100 moedas virtuais. Troque 60 pela luminária; restam 40. A luminária deve aparecer na estante. O saldo financeiro deve continuar R$ 1.000, e Moriarty com 9.000 HP. A troca não deve duplicar ou permitir saldo negativo.
6. Abra o baú do mandado. A recompensa deve ser revelada. Reveja-a: não deve gerar moedas novas. Escolha o tema de Scotland Yard e confira a mudança de iluminação.
7. Alcance R$ 2.500, R$ 5.000, R$ 7.500 e R$ 10.000 fictícios. Confirme os desbloqueios. Exclua depósitos suficientes para baixar o saldo; objetos bloqueados devem desaparecer e cosméticos sem orçamento virtual devem ser suspensos.
8. Importe um backup financeiro antigo. O saldo e o HP devem ser recalculados. Preferências cosméticas permanecem locais; não são exportadas no backup financeiro.
9. Abra no Chrome com internet/servidor local ativo, recarregue, verifique o status offline e instale se desejado. Feche o servidor (Ctrl+C) e reabra o aplicativo para validar os recursos offline. Teste as mesmas ações sem rede.
10. Teste a apresentação mobile e o modo movimento reduzido. Preserve a V1.1 pública até decidir publicar esta versão.

Resultado interno: 44/44 testes Node aprovados, incluindo testes simulados de interface e cache; sintaxe JS conferida. O Chromium abriu, mas a política de execução bloqueou a navegação ao arquivo local, portanto o teste visual de navegador real ficou pendente.
