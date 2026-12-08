# Regras do olho

Correções reais de um designer, por assunto. Cada regra diz o que fazer, o
porquê e o caso em que nasceu. Regra nova entra aqui pelo treino
(`treino.md`), com data e caso. Regra de um produto só fica nas notas daquele
projeto; aqui entra o que vale para qualquer um.

---

## 1. Experiência

- **Experiência decide a estrutura, o visual decide a pele.** Uma não paga a
  outra. Por quê: uma tela com conceito forte e uso ruim foi preterida, em
  público, pela versão genérica que funcionava.
- **Um foco por tela.** Clean, objetivo, fácil, gostoso de usar. Elemento
  colado e tela cheia passam amadorismo. (App de música)
- **Controle antes do que muda.** Filtro e seletor ficam acima ou à esquerda do
  que alteram; mexer em algo nunca muda o que está antes. A leitura vai de cima
  para baixo e da esquerda para a direita: a mudança vai para frente. Dropdown
  só para escolha rara.
- **Progresso não é botão.** Progresso vira barra ou linha; o passo atual vira
  título; nunca dois grupos de controles no mesmo estilo, ou tudo parece
  clicável.
- **Erro que guia.** O que houve, em palavras do dia a dia; como resolver; um
  botão para o lugar certo. Texto cru da API só recolhido como detalhe
  técnico. Público que não é dev acha que o produto quebrou.
- **Ação rara ou destrutiva fica discreta:** só ícone, no canto, vermelha só
  no hover.
- **Estética em produto comum.** A estética da referência veste um produto que
  alguém usaria no dia a dia (números, gráficos, listas, filtros); o objeto da
  referência nunca vira a cena. Um bento com estética de rádio que virou um
  rádio foi reprovado: "não parece uma dashboard".
- **Não parecer SaaS sem motivo.** Menu lateral, título de página e painel de
  números foram reprovados num produto editorial. Testar antes de propor
  estrutura.

## 2. Escaneável: visual no lugar de texto

- **Ninguém lê, todo mundo escaneia.** Informação vira número grande, barra,
  linha, matriz, linha do tempo; texto só ao abrir um item.
- **Cada seção com algo visual,** e o peso distribuído: seções com imagem e
  seções leves se alternam. Seção só de texto é o que a IA faz.
- **A dobra quebra objeções em fragmentos,** não em frases: chip, número,
  rótulo (avaliação, horário, preço). Nada de frase embaixo do botão nem
  subtítulo que repete o título. Produto digital aparece como produto, numa
  cena com direção de arte (celular na mão com a tela real), nunca só clima.
- **Produto pronto antes de mostrar.** Logo de verdade, o produto visível e
  animado, logos de terceiros na cor original, imagem e movimento em toda
  dobra. Página só com texto e cartões cinza é "boring".
- **Widget: menos texto, mais experiência,** sem levar ao extremo (seção 2 do
  `acabamento.md`).

## 3. Superfície, linha e camada

- **Sem contorno** em cartão, janela, campo e chip; separar por superfície.
  Seleção por preenchimento. Foco: anel de 1 px por fora, na cor de destaque
  com transparência, nunca o contorno grosso dentro do campo.
- **Sombra de camada sutil:** preto a 8% no claro e 28% no escuro como
  referência; preto a 50% com 48 px de desfoque foi reprovado.
- **Contraste suave entre camadas,** nunca preto absoluto; linhas só onde
  organizam (seção 2 do `acabamento.md`).
- **Interface neutra, cor nos elementos.** Cor em ícone, barra, botão e
  contador; placas, fundos e enfeites nos tons de superfície.
- **Paleta sem monocromia.** Cores que conversam, com contraste entre os
  elementos; nunca tudo de uma cor só.
- **Composição tem volume, nunca flat.** Em peça de composição (print de
  loja, post, capa), cor chapada com recorte chapado foi reprovada: "tá muito
  flat". Luz com direção, sombra de camada, sobreposição de planos e textura;
  a peça que sai da tela ganha espessura e sombra. (08/12, prints de loja)
- **Nunca laranja de fundo com letra preta.** "Não tá ficando legal essa
  combinação." Título claro sobre fundo escuro ou foto; laranja como destaque.
  (08/12)

## 4. Tipografia e tamanho

- **Letra pequena, tudo no seu canto.** Base 12, título por volta de 24, muito
  espaço livre, informação ancorada nos cantos. Nada gigantesco.
- **Título com mais de três palavras em duas linhas equilibradas,** quebradas
  à mão com dois blocos (sem `<br>`); cartões irmãos com o mesmo número de
  linhas; conferir no desktop largo, onde o título cabe numa linha e a regra
  quebra.
- **Contraste de peso de verdade.** Fonte com o mesmo peso em todo lugar foi
  apontada como defeito.
- **Sem mono, sem `//`, sem `01 / Seção`.** Leem como coisa feita por IA.
- **Fonte boa de verdade,** não a serifa óbvia do setor.

## 5. Tamanho e estabilidade

- **Nada muda de tamanho sozinho.** Grade animada com `minmax(0, 1fr)`; bloco
  onde entra e sai elemento com altura fixa e espaço reservado; janela com
  tamanho fixo, e escolha extra abre outra janela por cima. Medir a largura e
  a altura por um laço inteiro da animação. "Esse resizing me incomoda muito."

## 6. Movimento

- **App sempre vivo.** Sempre algo animado, por menor que seja: sutil, em
  loop, em mola, sem disputar com o foco, respeitando reduzir movimento. Tela
  parada parece morta.
- **A moldura fica parada.** Movimento nos desenhos e no conteúdo; borda,
  linha e aba não piscam nem brilham correndo.
- **Toda animação é mola** (seção 9 do `acabamento.md`).

## 7. Imagem e ilustração

- **Imagem gerada com a nossa tela anexada.** Pedir primeiro a direção da tela
  inteira; depois as peças no mesmo estilo, na mesma conversa.
- **Traduzir a direção gerada, não transplantar.** Levar princípios para a
  nossa paleta; peça colada de outra paleta fica desconexa.
- **Imagem aspiracional.** O público quer ser essa pessoa ou estar nesse
  lugar? Roupa de agora, lugar cuidado; a origem entra num detalhe, nunca no
  cenário inteiro, ou vira estereótipo. "Não é algo que alguém compraria."
- **Pessoas em foto de verdade,** inteira, realista, com direção fotográfica.
  Ilustração de pessoa e colagem de recorte foram reprovadas como "AI slop".
  Conferir dedos e objetos com zoom; corrigir o amarelado da imagem gerada.
- **Ilustração com direção, não sticker.** Luz, sombra e textura; pictograma e
  boneco de palito soam preguiçosos, infantis e de IA.
- **Humanizar com personagem.** Rosto vazio (avatar, estado vazio, capa) ganha
  o personagem da marca, não iniciais. Capa vai inteira, sem texto por cima.
- **Ícone novo para significado novo,** gerado no mesmo estilo; nunca
  reaproveitar o ícone de outro destino. Personagem não repete pose.
- **Ícone nunca é caractere de texto.** SVG de um conjunto só.
- **Ruído leve** como textura natural, no lugar de grão de papel.
- **Foto própria para a peça.** Print de loja ou campanha não reaproveita a
  foto da interface: cada peça ganha a sua, com direção pensada para o layout
  (espaço para o título, luz e enquadramento iguais na série). (08/12)
- **Vetorização enxuta:** o mínimo de pontos e de cores.

## 8. Jeito de trabalhar

- **Olhar, corrigir, entregar.** "Eu quero que você olhe, corrija, entregue
  isso." Revisar todas as telas afetadas e os tamanhos, e interpretar o pedido
  pelo problema de fundo.
- **Planejar o formato com o porquê** antes de construir experiência nova.
- **Composição no Figma, nunca em HTML.** "O Figma é o seu Canva de edição."
  Print de loja, post, capa ou qualquer peça que precise de composição se
  monta no Figma, com efeitos, máscaras, blend e camadas; feita só em código,
  "vai ficar horrível". O código fica para a tela do produto. (08/12)
- **Entregar o produto inteiro,** não fatia de duas telas; dizer o tamanho
  antes.
- **A nota não é o aval.** Um crítico automático deu nota alta a telas que o
  designer reprovou. O que vale é o olho de quem treina a skill.
