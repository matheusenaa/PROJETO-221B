# Validação V2.8.0 — A Rede de Moriarty

Use depósitos fictícios em uma origem separada, `http://127.0.0.1:8092`. Exporte um backup real antes de atualizar qualquer instalação pública. Não use um backup real nos testes se for zerar o progresso.

```powershell
node --test
npx --yes http-server . -a 127.0.0.1 -p 8092 -c-1
```

- [ ] 86 testes passam.
- [ ] Equipar o chapéu nos três rostos e nos três trajes (use R$ 5.000 fictícios para liberar todos). Olhos, nariz e boca não devem ser cobertos; guardar retorna ao retrato normal.
- [ ] Nome do agente aparece também no painel Rede de Moriarty.
- [ ] Zerar registros de teste ou começar do zero. O Corvo começa com 1.000 HP.
- [ ] Depositar R$ 999,75: faltam 0,25 HP para neutralizar o Corvo.
- [ ] Depositar R$ 1.500,50: Corvo e Arquivista neutralizados; Corretor com 2.499,75 HP.
- [ ] Atingir R$ 5.000 e R$ 7.500: novos adversários e títulos, saldo do cofre não duplicado.
- [ ] Atingir R$ 10.000: rede completa, Moriarty derrotado, condecoração da Ordem no perfil.
- [ ] Excluir último depósito: rede, títulos e HP devem voltar ao estado correspondente ao saldo.
- [ ] Abrir dossiês anteriores; não deve haver cobranças nem ganho adicional de moedas.
- [ ] Importar JSON de versão anterior e comparar saldo.
- [ ] Abrir todas as telas anteriores, incluindo HQ, escritório e roleta.
- [ ] Abrir pela PWA, confirmar status offline, fechar servidor, reabrir e conferir os dossiês e o chapéu. No iPhone, testar novamente após implantação HTTPS.

## Publicação
A versão está separada da V2.7; o GitHub não foi alterado. Após validar, copiar os arquivos do pacote para branch `dev/v2.8-rede-moriarty`, executar `node --test`, conferir `git status`, criar commit e publicar. Se a V2.7 ainda não tiver sido publicada, preservar primeiro sua própria tag. Não enviar backups JSON, CSV de depósitos ou registros pessoais. O `.gitignore` contém os padrões usuais de exportação. Manter a licença existente do repositório.

## Limites verificados no ambiente de desenvolvimento
Testes de regras, simulação de interface, cache e geometria do chapéu executados. Prévia composta dos nove retratos conferida; Chromium retornou ERR_BLOCKED_BY_ADMINISTRATOR no localhost, portanto o teste real da interface e da instalação PWA permanece pendente. O combate secundário usa retratos ilustrados derivados de arte existente, não animações faciais independentes. As missões são sugestões de orçamento, não tarefas obrigatórias. O backup financeiro permanece schema 1 e as preferências pessoais continuam locais.
