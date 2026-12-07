# 221B — O Caso dos 10 Mil | Sherlock vs. Moriarty

**Versão 2.9.0 — Os Arquivos Perdidos** · Temporada 2027 · Meta R$ 10.000 · HTML, CSS e JavaScript puro. Sem bibliotecas externas, anúncios, integrações bancárias ou serviços pagos necessários.

## Executar e preservar seus dados

1. Extraia toda a pasta. Abra `index.html` no Chrome ou Edge para testar localmente. Não abra o HTML dentro do ZIP.
2. Para testar PWA e offline, execute `npx --yes http-server . -a 127.0.0.1 -p 8093 -c-1` dentro da pasta e acesse `http://127.0.0.1:8093` (Node.js/NPM gratuitos), ou publique no GitHub Pages HTTPS.
3. Antes de atualizar, exporte um backup JSON na versão anterior. A V2.9 usa a mesma chave `221b.game.v1` e o mesmo esquema `schema: 1`. No mesmo navegador e endereço, o saldo permanece; se mudar de endereço, pasta ou aparelho, importe o backup.
4. O JSON exportado pela V2.9 também pode ser lido pela V1.0. Preferências de som, meta mensal, leitura, investigações e decoração ficam em uma chave local separada e não fazem parte do backup financeiro.

## V2.9 — Os Arquivos Perdidos

- Retrato exclusivo realista do Guardião (WebP, quadrado, sem recorte de quadrinhos).
- Três salas sequenciais com sete evidências: cifra de deslocamento, ordenação cronológica e combinação fictícia de cofre.
- Dicas opcionais de Watson, tentativas ilimitadas e três relíquias na galeria própria; título Guardião dos Arquivos Perdidos ao concluir.
- Progresso local `221b.archives.v1`, independente dos depósitos e das moedas virtuais. As relíquias não são equipáveis no escritório nesta versão.
- Cache PWA 2.9.0. Mantém a chave financeira `221b.game.v1` e o esquema de backup anteriores.
- Testes: `node --test` (92 testes). Veja `VALIDACAO_V29.md`.

## V2.8 — A Rede de Moriarty

- Cinco adversários secundários originais com dossiês ilustrados (recortes de artes da biblioteca), vida própria, efeitos CSS de impacto e carimbo de neutralização.
- Marcos acumulados de R$ 1.000, R$ 2.500, R$ 5.000, R$ 7.500 e R$ 10.000. Cada real guardado corresponde a um HP, com transição automática entre adversários e precisão de centavos. O combate principal mantém os mesmos cálculos.
- Cinco missões opcionais e cinco títulos virtuais, com condecoração adicional na identidade ao finalizar a rede. Sem moedas adicionais nem exigência de depósitos.
- Nome do investigador no dossiê e recompensas recalculadas após excluir ou importar depósitos.
- Chapéu redesenhado, sem a aba inferior que cobria o rosto, com encaixe proporcional por aparência e margem superior.
- Cache offline 2.8.0, com limpeza do cache 2.7.0; formato do backup financeiro inalterado.
- Para testar: `node --test` (86 testes), depois siga `VALIDACAO_V28.md`.

## V2.7 — O Investigador

- Três aparências e três trajes cinematográficos por aparência (nove retratos locais).
- Nome/codinome, carteira fictícia, patente e experiência; guarda-roupa desbloqueado por saldo real.
- Três acessórios virtuais compráveis com a mesma carteira do empório; relíquias gratuitas dos casos.
- Habilidades e condecorações derivadas dos registros existentes, sem impacto no saldo ou HP.
- Leitura automática com 6, 12, 18 ou 30 segundos, contagem regressiva e reinício.
- Perfil e velocidade salvos localmente, separados do backup financeiro; recursos no cache offline 2.7.0.

## V2.6 — The Strand Magazine

- Três adaptações condensadas em português: Boêmia (6 quadros), Ruivos (3) e Carbúnculo Azul (3).
- Capas, seleção de edição, selos literários, desafios e progresso independente.
- O marcador original `221b.library.v1` é preservado; as novas edições possuem chaves próprias.
- Arte gerada para o projeto, diálogos adaptados. Sem impacto financeiro; nove contos ainda no catálogo.
- Novos recursos no cache offline 2.6.0. A leitura completa dos textos originais é externa e requer internet.

## V2.5 — As Ruas de Londres

- Mapa narrativo esquemático (não geográfico) com cinco locais clicáveis e lista acessível.
- Um caso original, cinco personagens e dez evidências; respostas fundamentadas desbloqueiam a próxima localização.
- Passaporte com cinco selos e título final. Sem depósito obrigatório, sem alteração do HP, saldo ou moedas.
- Progresso local separado (`221b.london.v1`); o backup financeiro continua no esquema anterior. Cenas reutilizam as artes existentes.
- Cache 2.5.0 inclui mapa e scripts. Teste manual visual e offline ainda necessário.

## V2.4 — A Sociedade Secreta

- Dois casos jogáveis: O enigma de Irene Adler (reconstituição livre do conto de 1891) e A Sociedade Secreta (mistério original fictício). Cada caso tem três cenas, duas evidências por cena, hipóteses com explicações e dica opcional de Watson.
- O segundo caso libera após a conclusão do primeiro; sem requisito financeiro. Respostas incorretas não penalizam e podem ser refeitas. A narrativa progride por dedução correta; não há finais alternativos nesta versão.
- Broche de Irene Adler e medalhão da Sociedade Secreta: relíquias cosméticas gratuitas, equipáveis e inspecionáveis no escritório. Nenhuma alteração no saldo, HP ou moedas.
- Progresso salvo em `221b.society.v1`, independente do backup financeiro `schema: 1`; os marcadores anteriores permanecem. As relíquias não acompanham o backup financeiro. Não há sincronização entre aparelhos.
- As cenas usam as ilustrações existentes da HQ e do escritório; os dois objetos têm novos SVGs. Transições CSS respeitam movimento reduzido. Sem novas HQs completas ou dublagem nesta versão.
- Cache atualizado; 58 testes Node.js, incluindo interface simulada. A navegação Chromium foi bloqueada pela política do ambiente; valide interface e offline no seu dispositivo. Para publicar, use uma branch `dev/v2.4-sociedade` e preserve as tags anteriores.

## V2.3 — Biblioteca de Baker Street

- Primeira edição: **Um escândalo na Boêmia**, adaptação livre e condensada em português do conto de Arthur Conan Doyle (publicado em 1891, reunido em *The Adventures of Sherlock Holmes*, 1892). Seis quadros com arte original gerada para o jogo e diálogos adaptados, não transcrições da obra.
- Leitor quadro a quadro, edição inteira, transições, zoom suave, balões, leitura automática a cada 18 segundos, pausa ao ocultar o aplicativo e controle de movimento. As imagens dos quadros são estáticas; as animações são CSS, não vídeo ou dublagem.
- Marcador local, desafio literário e catálogo dos 12 contos. Apenas a primeira HQ está disponível; os demais são planejados. Fonte e leitura integral em inglês: https://www.gutenberg.org/ebooks/1661 ; texto consultado: https://www.gutenberg.org/files/1661/1661-h/1661-h.htm . Obras originais de Doyle (1859–1930) em domínio público no Brasil; não foram copiadas traduções ou HQs modernas.
- Leitura independente da meta, sem alterar depósitos, HP, XP financeiro ou moedas. Preferências e marcador ficam na chave `221b.library.v1`, fora do backup financeiro schema 1.
- Seis novos testes (50 totais); todos os quadros e scripts no precache 2.3.0. Teste visual no Chromium bloqueado pela política do ambiente. Publicação e teste offline real pendentes.
- Para publicar, parta da main e utilize uma branch `dev/v2.3-biblioteca`; não sobrescreva a licença existente nem envie backups. A V2.3 incorpora as melhorias da V2.0 até a V2.2.

## V2.1 — Crônicas de Baker Street

- Seis dossiês narrativos originais; leitura e revisita dos capítulos desbloqueados pelo saldo.
- Reações textuais de Moriarty por fase e mensagem de Watson na vitória.
- Missões opcionais: uma economia no dia, três datas distintas na semana e duas modalidades na semana. Sem dinheiro virtual contabilizado no saldo, penalidades ou exigência de valor mínimo. Os períodos usam a data local e semanas de segunda a domingo.
- Galeria do escritório: seis temas cosméticos, selecionáveis sem gastar moedas. A apresentação usa a arte existente da porta e estilos de moldura, não um cenário 3D ou novas fotografias de cada objeto. A preferência é local e não entra no backup financeiro.
- Trilha instrumental original sintetizada via Web Audio, opt-in independente do som de efeitos; interrompida ao ocultar a página. Sem arquivos externos, sem dublagem.
- 36 testes automatizados. Preservados GIFs aprovados, HP, backups e os recursos da V2.0.1. Cache atualizado para 2.1.0. Validação visual e áudio reais pendentes.
- A V2.0.1 ainda não foi publicada no GitHub neste fluxo; depois de validar a V2.1, publique o pacote completo em branch separada partindo da main, preservando a licença MIT existente e as tags anteriores.

## V2.0 — Sherlock vs. Moriarty

- Chefão de 10.000 HP. R$ 1 realmente guardado equivale a 1 HP; centavos equivalem a frações de HP. Vitória apenas ao atingir R$ 10.000, inclusive com depósitos anteriores, avulsos e presentes.
- Cinco fases visuais, retrato cinematográfico animado, animação de impacto, dano flutuante, aviso na tela e cena final animada com a placa Caso Encerrado — Missão Concluída. Som respeita a opção de Watson e animações respeitam movimento reduzido.
- Golpe crítico determinístico por identificador do depósito (aproximadamente 15%), com bônus de 25% dos HP de dano em XP, arredondado para baixo. Combo por dias consecutivos: a partir de três dias, 5 XP por dia da sequência, limitado a 35 XP, uma vez por data. Bônus são exclusivamente virtuais, nunca alteram saldo ou HP.
- Seis capítulos, mapa textual da campanha, inventário, baús de marcos e moedas virtuais acumuladas automaticamente. Não há loja de moedas nem chefões adicionais. A V2.1 adiciona uma galeria de escritório com temas desbloqueáveis.
- O RPG é recalculado dos registros financeiros, sem chave de dados extra. Importação, exclusão e reset recalculam HP, recompensas e histórico; a restauração não reproduz a animação dos ataques. O histórico visual mostra os últimos oito registros.
- A PWA inclui os dois GIFs aprovados e as duas imagens estáticas para movimento reduzido e os scripts no cache offline. A primeira abertura online prepara o cache; use Aplicar atualização quando disponível ou feche todas as janelas/abas da versão anterior e abra novamente conectado. Não apague os dados do site.
- Desenvolvimento: branch `dev/v2.1-chronicles`; publicação apenas após validação prática. Execute `node --test`.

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

Use a branch `dev/v2.1-chronicles`, copie a pasta extraída para a raiz do clone, preservando LICENSE e .git, execute os testes, commit e push. Abra PR para main somente após validar. As tags v1.0.0 e v1.1.0 continuam intactas. Após merge, GitHub Pages publica main automaticamente. Crie a tag v2.0.1 apenas após aprovação. Não altere a origem do site nem a chave de armazenamento.

Estrutura: `core.js` (regras originais), `app.js` (interface original), `watson-core.js` (cálculos), `watson.js` (interface Watson), `battle-core.js` (regras RPG), `battle.js` (interface RPG), `style.css`, `manifest.webmanifest`, `sw.js`, `assets/`, `tests/`, `.github/workflows/test.yml`.

Imagens: cartazes originais do projeto. Tema inspirado em Sherlock Holmes, sem afiliação oficial. Nenhuma dependência externa em tempo de execução.

## V2.2.0 — Universo 221B

A seção Escritório agora contém um cenário vitoriano animado (GIF local, com alternativa estática para movimento reduzido) e uma estante interativa. Os seis itens da campanha são liberados automaticamente nos marcos anteriores; cada item pode ser guardado, equipado e inspecionado individualmente. Os antigos temas continuam disponíveis e alteram a iluminação do mesmo cenário, além de equipar o item correspondente.

O empório oferece quatro acessórios cosméticos por moedas virtuais conquistadas nos capítulos (60, 140, 260 e 500 moedas). Não existem compras com dinheiro real, sorteios pagos ou efeitos sobre o HP. Se uma exclusão reduzir as moedas conquistadas, os itens que não couberem no saldo são suspensos na ordem de aquisição e voltam quando houver saldo suficiente. O saldo de moedas nunca fica negativo. Os baús gratuitos revelam as recompensas já desbloqueadas e não geram ganhos duplicados.

O backup financeiro permanece no formato schema 1; os temas, itens guardados, trocas virtuais e baús abertos são preferências locais deste navegador, não incluídas no backup financeiro. Os recursos novos fazem parte do cache PWA 2.2.0. Nenhuma dependência paga ou API externa.

Teste com `node --test` (44 testes) e `npx --yes http-server . -a 127.0.0.1 -p 8086 -c-1`. Abra http://localhost:8086. Se a porta estiver reservada, escolha outra porta livre. Consulte VALIDACAO_V22.md. A navegação real do Chromium neste ambiente foi bloqueada por política; interface visual, GIF, áudio e offline precisam da validação no aparelho do usuário.

## V3.0 — Baker Street Mobile

Execute `node --test` e `npx --yes http-server . -a 127.0.0.1 -p 8094 -c-1`. Abra http://127.0.0.1:8094. A navegação divide o conteúdo entre Início, Cofre, Batalha, Casos, Perfil e Ajustes. O retrato original do pacote pessoal está em `private/investigador.webp` (ignorado pelo Git); a primeira abertura em localhost importa a foto localmente, se disponível. No GitHub Pages, escolha Perfil > Escolher minha foto, ou restaure um backup completo que inclua a foto. A imagem não é enviada a servidores pelo jogo. O retrato pessoal não recebe sobreposições de chapéu; use Alternar retrato para equipar visualmente os itens clássicos. Os valores reais são calculados pelos módulos anteriores.

Ajustes > Exportar jogo completo inclui os dados persistidos dos módulos. Marque a opção de foto apenas se quiser transportá-la. Restauração substitui os dados do jogo, não os soma; exporte antes. Backups financeiros anteriores continuam aceitos em Cofre > Histórico. Não há sincronização automática. Não publique o diretório `private/`, backups ou dados reais. Utilize `git status` e `git check-ignore private/investigador.webp` antes de enviar. A V3.0 deve ser validada no navegador e no iPhone antes da publicação.

## V4.0 — Império Financeiro (versão candidata)
Consolida as expansões V3.1, V3.2, V3.3 e V4.0 sem substituir o tabuleiro original. Em **Cofre → Império financeiro**, registre receitas e despesas, crie metas com prazo, registre reservas e resgates, e cadastre posições de ativos e dívidas. O resultado mensal é receita menos despesa; o fluxo após reservas extras subtrai reservas e soma resgates. Nenhum desses valores altera o Caso dos 10 Mil. O fluxo não desconta o cofre original, mostrado separadamente; não some novamente metas e cofre ao patrimônio se já estiverem incluídos nos ativos. O patrimônio líquido é apenas ativos menos dívidas cadastrados; não há consulta bancária, rendimentos ou sincronização em nuvem. Atualize posições removendo a anterior; não registre duas posições do mesmo bem. Metas extras não possuem chefões próprios. O progresso das metas é cumulativo; o prazo não impede novas reservas. As cartas em **Perfil → Coleção lendária** são derivadas do progresso e não consomem moedas.

### Atualização segura
1. Na V3.0, exporte o backup completo, incluindo a foto somente se desejar transferi-la. Guarde-o fora do repositório.
2. Extraia o ZIP em uma pasta nova, rode `node --test` (113 testes esperados), depois `npx --yes http-server . -a 127.0.0.1 -p 8095 -c-1`. Abra `http://127.0.0.1:8095`.
3. Use apenas dados fictícios nos testes. Importe uma cópia de backup e verifique saldo, casos, HQ, acessórios, foto, metas e livro. O backup financeiro antigo (schema 1) permanece no Histórico. O backup completo V3.0 não apaga o livro novo; um backup V4.0 inclui o livro mesmo quando vazio.
4. Para publicar, use exclusivamente o ZIP **GITHUB**, sem `private/`; mantenha LICENSE e .git intactos. Não envie dados JSON ou CSV. Depois de GitHub Actions e Pages concluídos, abra o app do iPhone online e use o botão **Atualização disponível** se aparecer. Feche/reabra e confirme V4.0 antes de testar offline. Não desinstale o app sem backup.
5. Se duas abas modificarem o mesmo livro, a segunda gravação obsoleta é recusada; recarregue e confira os dados. Esta proteção não é sincronização entre dispositivos.

Limites: 3 HQs condensadas de 12, sem dublagem; retratos e arte existentes, sem ranking online. A abertura e os brilhos são efeitos CSS, não vídeos ou modelos 3D. Prévia ilustrativa não é captura real. Sem ferramentas pagas adicionais.
