---
name: design-com-conceito
description: Processo para desenhar telas e apps que não tenham cara de feitos por IA - conceito real antes de estilo, o nível (minimalista ou elaborado) decidido pelo conceito, três direções antes de uma, render no tamanho real do iPhone e um crítico separado que dá duas notas, experiência (a tela resolve o problema do jeito mais organizado e fácil) e interface (conceito, visual, fora da caixa), as duas com 8 ou mais, antes de mostrar. Use sempre que pedirem uma tela nova, um app novo, uma landing, um redesenho, "refaz essa tela", "tá com cara de IA", "tá genérico", "faz algo diferente", ou quando você for desenhar a tela principal de qualquer produto. Também serve para o teste de antes e depois (Claude sozinho contra Claude com a skill). Não use para ajuste pequeno numa tela que já tem direção aprovada.
---

# Design com conceito

A IA já faz tela bonita. O problema é que sai tudo igual: cartão arredondado,
gradiente suave, painel, nenhuma ideia. **Bonito não é diferente.** Esta skill
obriga a começar por uma ideia e a provar, com um crítico de fora, que o
resultado não parece feito por IA.

## A regra: experiência e interface juntas

Toda tela equilibra duas coisas, e uma não paga a outra:
- **Experiência:** resolver o problema que aquela tela existe para resolver,
  do jeito mais organizado e fácil possível. A pessoa entende onde está, acha
  o que veio buscar e faz a ação principal sem pensar.
- **Interface:** o conceito, o visual, o que sai da caixa.

Conceito forte com uso ruim é peça de portfólio, não produto. Uso perfeito sem
conceito é o app genérico de sempre. Na dúvida entre as duas, a experiência
decide a estrutura (o que aparece, em que ordem, quantos toques) e o conceito
decide a pele e os gestos. Por isso o crítico dá **duas notas** e a tela só
passa com **as duas em 8 ou mais**.

O fluxo: **briefing → conceito → nível e expressão → três direções → escolha → construir →
render → crítica → mais uma passada → mostrar.**

---

## 0. Antes de tudo

- Ler as regras que o projeto já tem: `CLAUDE.md`, `DESIGN_SYSTEM.md`, tokens,
  componentes. As regras da marca mandam mais que qualquer passo daqui.
- Pasta de trabalho: `conceito/<data>-<tela>/` dentro do projeto.

## 1. Briefing

Escrever, antes de desenhar, em quatro linhas:
1. **O que a tela faz** e qual é a única coisa que a pessoa veio fazer nela.
2. **Quem usa** (idade, contexto, o que já usa hoje).
3. **Em que momento** (correndo, à noite na cama, no trabalho, celebrando).
4. **O que a marca já decidiu**, ou "marca nova".

E a **lista do que a tela precisa mostrar**, tirada do pedido (por exemplo:
saldo do mês, valor por dia, gastos de hoje, se foi Pix ou cartão, a fatura).
O conceito veste essa lista; nunca corta item dela.

E as **tarefas da tela em ordem de frequência**, com o caminho de cada uma
(quantos toques, onde o polegar alcança). A primeira tarefa precisa ser a mais
visível e a mais curta; a estrutura nasce daqui, antes do conceito.

## 2. Conceito, não adjetivo

"Clean", "minimal", "premium", "moderno" e "elegante" não são direção. O
conceito é **uma coisa real do mundo do app, que dá para fotografar ou
tocar**: um objeto, um lugar, um ritual, um impresso, um esporte, uma mídia.

- Listar **seis candidatos**. O primeiro que vem à cabeça costuma ser o que
  toda IA escolheria: anotar e descartar se for óbvio.
- Procurar na cultura do público. Para brasileiros, por exemplo: caderneta de
  fiado, cartaz de feira, azulejo, placa de rua, letreiro de boteco, cordel,
  ingresso de jogo, extrato de banco antigo, embalagem de mercado.
- Escolher **três com a maior distância entre si**.
- Para cada um, uma linha do que ele decide: tipografia, par de cor, gesto de
  layout, ilustração ou textura, movimento, som e tato, tom do texto.
- **Teste do nome trocado:** se trocar o nome do app e a tela servir para outro
  produto, não há conceito.

## 3. O nível sai do conceito

Minimalista ou elaborado não é gosto. Escrever **uma linha** de conclusão
olhando:
- **O material do conceito** (cartaz pede cor e textura; papel de ofício pede
  contenção).
- **O público** (adolescente pede energia; quem decide dinheiro pede calma).
- **O momento de uso** (tela de foco calma; entrada, resultado e celebração com
  energia; um app pode ter os dois).
- **As regras da marca**, quando existem.

**A expressão: fantasia ou tradução.** Decidida junto com o nível, porque as
duas valem e quem escolhe é o direcionamento de quem pediu:
- **Fantasia:** o conceito aparece ao pé da letra (o papel, a caneta, o
  carimbo). Foge do óbvio na hora, tem personalidade forte, chama atenção.
  Serve a produto de entretenimento, campanha, marca jovem, primeira
  impressão. O risco é parecer fantasia de festa e cansar no uso diário.
- **Tradução:** o conceito vira lógica e comportamento (a conta fechada com
  um traço, a hora na margem, os risquinhos), em tipografia e acabamento
  sóbrios, sem imitar o material. Quem olha sente que é diferente sem
  saber dizer por quê. Serve a produto de uso diário, dinheiro, trabalho.

Na dúvida, perguntar. Se não der para perguntar, mostrar a direção escolhida
nos dois tratamentos. Na tradução, o que derruba é a fonte "temática" de
biblioteca e a textura imitando material.

## 4. Três direções, depois uma

- A tela principal em **três direções de verdade diferentes**, uma por
  conceito, nunca três variações de cor.
- **Mesmo conteúdo nas três** (mesmos dados, mesmo texto), para comparar só o
  design. Dados realistas, nada de "John Doe" ou lorem.
- **Mesma estrutura de tarefas nas três**: o conceito muda a pele e os
  gestos, não esconde a ação principal nem aumenta o caminho. Antes de
  mostrar, conferir cada direção contra a lista do briefing e as tarefas.
- Uma página HTML por direção (`direcoes/a.html`, `b.html`, `c.html`),
  renderizadas (passo 6) e montadas lado a lado.
- Mostrar as três, cada uma com o conceito em uma linha, e recomendar uma com o
  porquê. **Quem pediu escolhe.** Só escolha sozinho se a pessoa mandar seguir.

## 5. Construir a escolhida

- Tokens primeiro (cor, tipo, espaço, raio, movimento), depois a tela.
- Usar o repertório na dose do nível: luz com direção e sombra em mais de uma
  camada; material (papel, tecido, metal, vidro) com textura e grão leve;
  gradiente em malha ou em camadas, nunca um linear sozinho; tipografia com
  detalhe (contraste de peso, tamanho grande de verdade, palavra como imagem);
  ilustração com direção, nunca sticker; movimento em mola; som nos momentos
  que importam e tato no toque (anotar onde, mesmo que o protótipo não toque).
- **Dose do conceito para uso diário.** O conceito manda no herói, na
  estrutura e nos gestos; o que se lê toda hora (listas, valores, rótulos)
  precisa de leitura confortável. Numa caderneta, a letra à mão fica no valor
  grande e nos totais; os itens vão numa letra legível que ainda pertença ao
  papel. Contraste de texto acima de 4,5:1.
- Ícone sempre SVG de um conjunto só; nunca caractere de texto ou emoji.

## 6. Render no tamanho real

`node <pasta desta skill>/scripts/render.mjs <arquivo.html> <saida.png> [largura] [altura] [escala]`

- Padrão: iPhone, 393 × 852, escala 3x. Usa o Chrome (ou o Edge) instalado.
- Web: 1440 × 900 e 375 × 812.
- Para montar as direções lado a lado, copiar `scripts/lado-a-lado.html` para a
  pasta das imagens e renderizar com
  `"lado-a-lado.html?i=a.png,b.png,c.png&r=Nome%20A,Nome%20B,Nome%20C" tres.png 1600 1100 1`.
- Olhar o PNG antes de mandar para a crítica: texto cortado, sobreposição,
  fonte que não carregou.

## 7. Crítica separada

Quem desenhou não aprova. Abrir **um subagente novo** (ferramenta Agent, tipo
`general-purpose`) com:
- O conteúdo de `critico.md` (nesta pasta) como instrução.
- O caminho dos PNGs.
- O conceito, o nível e o briefing (a lista do que a tela mostra e as
  tarefas em ordem de frequência), em poucas linhas.
- Nada do seu raciocínio, para ele não sair ancorado.

Ele devolve **duas notas de 1 a 10**: **experiência** ("alguém que nunca viu
o app faz a tarefa principal de primeira, sem pensar?") e **interface** ("um
diretor de arte diria que uma IA fez isso?", 10 = ninguém diria), o que falta
do briefing e os sinais achados, com onde e como corrigir.

## 8. Mais uma passada

- **Qualquer uma das duas notas abaixo de 8**: corrigir o que ele apontou, renderizar e abrir **outro
  subagente novo** (nunca o mesmo, para não ficar condescendente).
- No máximo **três rodadas**. Se não chegou a 8, mostrar mesmo assim, dizendo a
  nota e o que travou.

## 9. Mostrar

Em poucas linhas: o print final, o conceito em uma linha, as duas notas da crítica e
o que ela pegou que foi corrigido.

---

## Teste de antes e depois

Para provar que funciona:
1. **Versão A:** um subagente novo recebe só o briefing ("faça a tela inicial
   deste app em um HTML, para iPhone") e nada desta skill.
2. **Versão B:** o fluxo inteiro desta skill.
3. Renderizar as duas no mesmo tamanho e montar lado a lado.
4. Um crítico novo dá as duas notas (experiência e interface) às duas versões **sem saber qual é qual** (ordem sorteada,
   nomes "X" e "Y").

O exemplo em `exemplos/sobra/` é o primeiro teste: um app de gastos. Sozinho,
o Claude fez o painel de sempre e levou nota 3. Com a skill, saiu uma
caderneta de fiado que levou 8. Na mesma rodada, o crítico disse que usaria a
versão A no dia a dia, porque a B tinha perdido informações do briefing. Daí
vieram as regras da lista do briefing e da dose do conceito.
