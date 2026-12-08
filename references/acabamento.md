# Acabamento

O acabamento constante: vale em qualquer marca. Os princípios não mudam; a expressão (fonte, cor, raio, escala) é decidida por projeto.

## 1. Filosofia (o norte)

Minimalista, premium, **sóbrio de alto padrão**, "clean", editorial. Pouco
ornamento, muito ar. A confiança vem da **tipografia e do espaço**, não de
efeitos. Cada decisão deve parecer inevitável e calma. Se algo precisa "gritar"
pra funcionar, está errado.

Esse é o tom de partida, **não um teto**. Cada
produto acha o próprio nível pelas referências (SKILL.md): um portfólio fica
contido, um jogo musical pode ser clipe e mangá, um app de samba pode ser cartaz. Errado é
sair genérico, não sair elaborado.

---

## 2. Princípios constantes (valem em qualquer marca)

- **Tipografia é a ferramenta principal.** A hierarquia se faz por
  **tamanho / peso / tracking**, não por enfeite. Tamanhos de título **fixos no
  desktop** (sem `clamp`/fluido) — o mesmo px em qualquer tela grande; o tamanho
  de mobile entra por `@media`. Caixa normal (sentence case); caixa alta só em
  hero/rótulos.
- **Pesos sem exagero.** Evitar pesos pesados/black em títulos — a régua é leve
  a semibold, nunca "grosso". (O peso exato é decisão do projeto/contexto.)
- **Semântica ≠ tamanho visual.** O nível do heading (h1/h2…) é decisão de
  SEO/acessibilidade; o tamanho é decisão visual e separada. Um `h1` pode ter o
  tamanho de um `h2` de propósito. Documente qual tamanho cada tipo de herói
  usa, para páginas novas nascerem coerentes.
- **Hierarquia forte.** Tendência a **um herói grande** por tela/seção; o resto
  pequeno e discreto. Um único ponto de ênfase por vez.
- **Ninguém lê bloco de texto.** As pessoas
  escaneiam, em qualquer lugar: página, apresentação, handoff, documento,
  interface. Parágrafo seguido de parágrafo é entrega não terminada, mesmo que
  o conteúdo esteja certo. O teste: passar os olhos em dez segundos e sair
  sabendo do que se trata e o que se decide. Como aplicar, nesta ordem:
  **um marcador de palavra abrindo cada seção** (Problema, Ideia, Solução,
  Prova, Decisão), para o olho achar a quebra sem ler; **uma ideia por bloco**;
  **virar prosa em forma** (cartas lado a lado, tabela de duas colunas, número
  grande com uma linha de legenda, lista numerada curta); **imagem onde o
  parágrafo estava explicando**, porque uma comparação visual poupa três
  frases; **algo visual em toda seção** (20/11/2026): gráfico, matriz, barra
  de células, diagrama de fluxo, quadro de status ou fichas, nunca uma seção só
  de tópicos, e ao refazer um documento os visuais da versão anterior vão junto,
  conferidos seção por seção; **detalhe atrás de dobra** (`details`, aba, anexo), nunca no corpo; e
  **o que se pede do leitor no começo e no fim**, nunca no meio. Se o texto não
  couber nesse formato, ele é longo demais, não é o formato que está errado.
- **Widget: menos texto, menos interface, mais experiência.** Antes de desenhar qualquer widget ou card, a pergunta é:
  *como fazer isso de forma elegante, para o usuário entender com o mínimo de
  texto possível?* Como aplicar, nesta ordem: **um visual carrega o estado**
  (anel, preenchimento, marca, cor que acende) no lugar de linhas de status
  escritas; **o card inteiro é o alvo do toque** quando ele tem uma ação só,
  com uma pista pequena (→ no canto), nunca um botão que repete o que o card
  já diz ("Start your..."); **uma palavra grande e uma linha pequena**, nada
  de título + subtítulo + descrição; **o widget muda com o momento** (o mesmo
  card mostra antes, durante e depois) em vez de empilhar etapas; **a
  interação mora na tela de foco**, não dentro do card (perguntas, campos e
  opções não ficam no widget). Teste: cobrir o texto e ver se o estado ainda
  se entende. Caso de referência: um card de rotina do dia que foi de
  pergunta + 3 respostas + 2 links para um anel de duas metades (manhã e
  noite) com uma palavra no centro. **Sem levar ao extremo (25/11/2026):**
  aplicada a todos os cards da mesma tela, a regra deixou tudo "minimalista
  demais". Ela serve ao widget que tem **uma ação e um estado** (a rotina do
  dia); cards de informação (nível, ferramentas, lista, resumo da semana)
  mantêm os dados que o usuário veio ver. Uma tela pede um ou dois widgets
  nesse modo, não todos.
- **Polimento tipográfico é inegociável** (regra para *todo* projeto, não é
  design system). **Nunca `<br>`/`\n`** para quebrar linha — a quebra é sempre
  natural. **Balanceamento é obrigatório e tem critério fixo:** títulos com
  **mais de três palavras** ficam em **duas linhas equilibradas, quebradas à mão**
  (ver `regras.md`); subtítulos e texto corrido são
  **sempre** balanceados, independente do tamanho. Balancear = linhas de
  comprimento parecido, sem uma linha curta sobrando (na web: `text-balance` em
  títulos e subtítulos, `text-wrap: pretty` em parágrafos; no Figma: encolher a
  caixa em passos de 8 até o ponto em que uma linha a mais seria necessária,
  e medir). E **nunca uma palavra sozinha na última linha** (sem viúvas/órfãs).
  Evitar viúva não é balancear: uma última linha com duas palavras curtas
  ainda está errada se as outras estão cheias. Use `whitespace-nowrap` por
  frase quando precisar travar uma quebra específica — nunca `<br>`.
  **No Figma a regra é a mesma e se verifica medindo, não pelo olho:** para
  cada texto multilinha, clonar o texto sem a última palavra e comparar o número
  de linhas; se cair uma linha, era viúva. Corrigir ajustando a largura da caixa
  (em múltiplos de 8) até a última linha ter ≥ 2 palavras. Nenhum frame, print
  ou entrega sai com viúva — em projeto nenhum.
- **Medidas e unidades (constantes em todo projeto):**
  - **Tamanho de fonte sempre em `px`** — nunca `rem`/`em`/`%`.
  - **Entrelinha (line-height) em `%`, em passos de 10:** títulos ~100–110%,
    texto corrido ~120–160%. Nunca valores quebrados (ex.: 123%).
  - **Toda dimensão em múltiplos de 8** por preferência — espaços, raios e
    tamanhos de componentes (cards, botões, inputs, ícones). Quando 8 for
    demais, use um número **par**. **Nunca ímpar.**
- **Geometria com uma assinatura.** Escolha **um** motivo geométrico por marca e
  repita-o com consistência — o *ato* de escolher um motivo é constante; o motivo
  em si varia por projeto. Raios coerentes entre si.
- **Linhas com controle.**
  Linha só onde ela realmente organiza, e poucas. O caso padrão é **uma
  divisória entre o título de um bloco e o conteúdo** (no cartão: abaixo do
  cabeçalho, recuada até a margem do texto, no tom mais suave do tema). Fora
  disso, o que separa é **espaço** (gap) e **camada** (um tom de superfície
  acima do fundo): nada de borda em cartão, contorno em campo e botão, grade
  de gráfico ou hairline em toda parte. Lista vira linhas com respiro e um
  fundo suave no hover; total vira uma faixa de camada; gráfico fica com
  trilho translúcido atrás da barra. "Sem linhas" não é zero linhas: é
  nenhuma linha decorativa e as necessárias, organizadas.
- **Contraste suave entre as camadas do tema.**
  Fundo, barra lateral, cartão, campo e hover ficam a poucos pontos de
  luminosidade um do outro: nunca "preto" e depois "cinza". No escuro, nunca
  preto absoluto (#000); o degrau entre camadas é quase imperceptível e a
  hierarquia vem da tipografia. Referência aprovada (tema escuro):
  lateral #141517 · fundo #161719 · cartão #1b1c1f · campo/hover #202125 ·
  selecionado #26272b. Os valores exatos são do projeto; o degrau suave, não.
- **Nunca fonte mono.** Nem em número, nem em
  rótulo, nem como "assinatura" de marca. Números alinham com `tabular-nums`
  na própria fonte do projeto. Mono lê como estética genérica de IA/dev.
- **Nunca `//`.** Em lugar nenhum da interface:
  rótulo, título, eyebrow, legenda, breadcrumb, post. Também nada de
  `01 / Seção` — as barras lêem como marca de coisa feita com IA. O rótulo se
  separa **por valor**: número no tom forte, nome no tom fraco, um vão entre
  eles, nenhum sinal.
- **Restrição cromática.** A interface é calma — a cor não se espalha. Usada com
  economia e intenção. (Onde a cor vive — UI, acento de CTA, ou só na
  imagem/hero — é decisão do projeto; ver Seção 3.)
- **Espaço generoso e ritmo consistente.** Whitespace é parte do design — o
  "ar" confortável entre elementos **facilita a leitura** de textos e blocos.
  Pequeno por padrão, muito respiro — errar para o lado **enxuto e arejado**.
  Espaçamento por escala/tokens (na grade de 8), não por números soltos.
- **Construção limpa: nunca spacer.** Espaço entre elementos é propriedade do
  container, não um elemento. No Figma, **zero frames "Spacer"**: o espaço sai
  do `gap` (item spacing) e do padding do auto layout. Quando dois elementos
  precisam de um espaço diferente do ritmo do pai, eles viram um **grupo com
  gap próprio** (ex.: número + subtítulo com gap 12 dentro de uma placa com gap
  40), nunca um retângulo vazio no meio. Preferir **um gap único por container**
  e poucos níveis de agrupamento, com nome semântico (`Headline`,
  `Participation`), não `Frame 12`. No código vale o mesmo: `gap` em flex/grid,
  nada de `<div>` vazio ou `margin` avulsa para empurrar elemento.
- **Agrupar antes de espaçar.** Informação que anda junta
  vira um grupo com gap curto, e os grupos se separam por um espaço bem maior:
  a hierarquia aparece no próprio espaço e a leitura ganha respiro. Num card:
  identidade e progresso num grupo, cada lista com o seu rótulo em outro, a ação
  no fim. Num card de nível no celular, ficou 16 dentro do grupo
  e 32 entre os grupos. Os números não são regra: dentro pode ser 8 ou 16, entre
  pode ser 24, 32 ou 40, conforme a densidade; o que vale é a diferença clara
  entre o espaço de dentro e o de fora. Sinal de erro: tudo com o mesmo gap e o
  mesmo padding, "tudo grudado". Vale igual no desktop e no celular. No código,
  um wrapper por grupo com o gap curto e o gap maior no container.
- **Movimento discreto.** Reveals curtos, parallax sutil, micro-interações de
  hover. Sempre respeitando `prefers-reduced-motion`. Animação serve à calma,
  não chama atenção pra si. Toda animação é **mola, nunca curva de easing**;
  as regras de movimento e interação estão na Seção 9 e valem em todo projeto.

---

## 3. Decisões que você toma por projeto (a expressão)

Estes são os **botões** que mudam a cada marca. O skill **não** prescreve os
valores — só lembra de decidi-los de forma consciente, tokenizá-los e mantê-los
coerentes. A cada projeto novo, redefina:

- **Par tipográfico.** Uma família, ou um par (ex.: um tipo de texto + um de
  título com outro caráter — **nunca mono**, ver Seção 2). Definir uma escala semântica
  (display / títulos / corpo / rótulo) e usar **só essas classes**, nunca
  tamanhos avulsos. Os *valores* da escala variam por marca; as **unidades e a
  grade são constantes** (px na fonte, % na entrelinha, múltiplos de 8 — Seção 2).
- **Estratégia de cor.** Onde a cor vive: na UI (um ou poucos acentos / CTA), ou
  fora dela — interface monocromática com a cor vindo de **imagem/hero**
  (gradiente quente, foto). Chapado ou gradiente, claro ou dark: decisão do
  projeto. Tudo via token; **zero hardcode** de cor fora da fonte de tokens.
- **Motivo geométrico.** O motivo de assinatura da marca e os raios.
- **Escala e densidade.** A régua de tamanhos e o nível de compactação — os
  *valores*, respeitando as convenções constantes de unidade/grade (Seção 2) e
  mantendo o respiro generoso relativo ao tamanho dos elementos.
- **Sistema estrutural.** Rótulos por valor (número + nome, sem pontuação) e
  separação por espaço e camada, com linhas só onde organizam (Seção 2).
- **Motion.** Qual preset da Seção 9 cada componente usa, os reveals de
  entrada e presets novos só para componentes próprios da marca.

A cada marca nova, a fonte, a cor, o motivo geométrico e os acentos **mudam** —
os princípios e o nível de polimento, não.

---

## 5. Método de trabalho

- **Planejar antes de executar.** Entender o pedido, olhar referências, propor um
  plano e confirmar a direção antes de escrever muito código. Tarefas grandes
  começam por um plano.
- **Conduzir por referência, mas traduzir.** O designer aponta referências (Figma,
  sites/apps que admira). **Nunca copie** — extraia o princípio e expresse no
  sistema da marca atual.
- **Design-system-first: token → componente → tela.** Tokens e primitivos antes
  de páginas. **Zero hardcode** de cor/tamanho/raio/sombra fora da fonte de
  tokens, para que **uma mudança propague** em todas as telas. Componha páginas a
  partir de primitivos reutilizáveis. **Documente as regras** (um
  `DESIGN_SYSTEM.md`) à medida que surgem.
- **Iterar cirúrgico e medir.** Mudar **um** elemento por vez. Antes de afirmar
  que algo "está certo/igual", **medir os valores computados de verdade**
  (inspetor / DOM) — não chutar pelo olho.
- **Padronizar em regra, não remendar.** Ao notar uma inconsistência, a resposta
  certa é **uma regra documentada** (com tiers/critério), não um ajuste pontual.
  Pensar em sistema.
- **Item novo numa família existente segue a família.** Por padrão, copie o
  tratamento medido dos irmãos (onde a imagem fica, a cor do botão, o selo que o
  produto já usa) em vez de inventar um. Quando achar que algo novo faria
  sentido, **pergunte ao designer antes**, mostrando o que existe e o que seria
  diferente: às vezes ele quer mesmo o novo, e decide pelo contexto. Conteúdo de
  uma marca colado dentro de um componente compartilhado (um logo, um nome) vira
  instância trocável, para o componente servir a todas.
- **Para app, prototipar no tamanho real do device** (com a device chrome
  fictícia quando for visualização), não numa moldura aproximada.
- **Fechar limpo.** `build` e `lint` sempre passando antes de publicar. Commits
  claros e em português. Pensar em manutenção e handoff (guias quando outra
  pessoa for editar).

---

## 6. Acessibilidade

- **Respeitar as preferências do sistema:** `prefers-reduced-motion` no motion.
  Em **app** (iOS/Flutter), suportar **Dynamic Type** (`clamp` ~1.0–1.3x) sem
  quebrar layout — não conflita com o `px` da web, é outro contexto.
- **Componentes com `minHeight`**, não altura fixa — crescem sem cortar quando o
  texto aumenta.
- **Áreas de toque confortáveis** (alvo ≥ ~44pt).
- Contraste suficiente mesmo na paleta calma — sobriedade não é texto ilegível.

---

## 8. Social: posts, carrosséis, stories

Vale para qualquer marca, em qualquer ferramenta, sempre que a peça for para
feed.

- **Ninguém lê, todo mundo escaneia.** O mínimo de texto possível. Cada slide
  carrega **uma** ideia, dita em uma frase curta; se precisa de parágrafo, é
  outro slide. Título + no máximo uma descrição curta (duas linhas, raramente
  três), que confirma a ideia em vez de explicar.
- **Cada slide empurra para o próximo.** Capa (gancho) → slides de uma ideia
  cada → fechamento com o próximo passo. Cada slide faz sentido sozinho, mas
  deixa vontade de ver o seguinte. Texto longo, lista grande, justificativa:
  vai para site, PDF ou legenda, nunca para o post.
- **Tamanhos mínimos em 1080 (testados):** corpo/descrição **≥ 26 px**
  (usar 28–32); título **≥ 40 px**; avisos legais, direitos e fonte de dado
  **~12 px** (única exceção, só para o que ninguém precisa ler no feed);
  rótulos 20–24 px em caixa alta com tracking aberto.
- **A imagem não engole o texto.** Se o bloco de texto ficou espremido, a
  imagem está grande demais: reduzir a imagem, não a fonte. Com título +
  descrição, o texto precisa de ~35–40% da altura.
- **Em post, nenhuma informação sobre foto.** Nem logo, nem texto, nem
  rótulo: a foto é um bloco e a informação fica fora dele, sobre papel ou cor
  da marca. Isso elimina a necessidade de overlay (sem overlay, sem gradiente).
  Se falta espaço para o logo completo, usar só o símbolo ou só a tipografia;
  os dois funcionam sozinhos e, sozinhos, levam o ®.
- **Grid de post salvo como estilo** (ex.: 1080×1440 → 8 colunas de 80, 12
  linhas de 70, gutter 40, margem 80; escolher a combinação que fecha em
  números inteiros e pares). Texto e imagem começam e terminam em coluna;
  blocos, em linha. Viúva se resolve tirando coluna do texto, nunca soltando a
  largura.
- **Logo não é obrigatório em post.** Pode ser o lockup completo, só o
  símbolo, ou nenhum. Num carrossel, logo só no primeiro e no último slide;
  os do meio ficam sem. Quando o logo aparece numa série, é sempre no mesmo
  canto e na mesma altura (padrão: superior esquerdo).
- **Composição fixa na série:** rótulo ou numeração no canto oposto ao do
  logo, no formato por valor da Seção 2 (sem barra nem traço); texto à
  esquerda, nunca centralizado. Formas de foto derivadas do símbolo da marca
  quando ele permitir, sempre proporcionais.
- **Grandiosidade calma:** imagem grande, um gesto gráfico por peça, muito
  respiro, tipografia calibrada dentro dos mínimos acima.
- **Bloco de texto ancorado embaixo, à esquerda.** Rótulo, título, descrição
  (e botão) vivem num único frame com auto layout vertical em hug, gap 24,
  constraints Left + Bottom, com a base travada na última linha do grid (ou
  uma linha acima quando há rodapé com logo). Assim, quando o texto muda de
  tamanho, o bloco cresce para cima e nada sai do lugar. Nunca textos soltos
  posicionados um a um.
- **Checklist do post:** entende em um segundo? · título ≥ 40, corpo ≥ 26,
  legal ~12? · nenhuma palavra sozinha na última linha? · logo e texto legíveis
  sem depender da foto? · tudo em coluna e linha? · o slide leva ao próximo?

---

## 9. Movimento e interação

Vale para qualquer marca. Vem do estudo da Apple (WWDC 2018 "Designing Fluid
Interfaces", WWDC 2023 "Animate with springs" e o HIG de ponteiro), mas só a
parte de **comportamento**: como as coisas se movem e respondem. O visual da
Apple (vidro, cantos, cápsulas, cor) não entra; isso é decisão de cada marca.

- **Mola, nunca curva de easing.** Toda animação é uma mola, descrita por
  **duração percebida** (d, em segundos) e **elasticidade** (b, de -1 a 1; 0
  não passa do ponto). Comece em 0; **0,15** é ágil; **0,3** é elástica e só
  vale depois de um gesto com velocidade. Acima de 0,4 exagera.
- **No código, a mola vira rigidez e amortecimento, com massa 1.** A conversão:
  - `rigidez = (2π / d)²`
  - `amortecimento = (1 − b) × 4π / d` quando b ≥ 0
  - `amortecimento = 4π / (d × (1 + b))` quando b < 0
  - Conferência: d = 0,5 e b = 0,3 dão 157,9 e 17,6, o exemplo da Apple.

  Na web, com Motion, só essa forma herda a velocidade quando a animação é
  interrompida.
- **Presets padrão, iguais em todo projeto.** O projeto só escolhe qual cada
  componente usa e cria presets novos para componentes próprios da marca.

  | Preset | Duração e elasticidade | Rigidez e amortecimento | Uso |
  |---|---|---|---|
  | suave | 0,50 s e 0 | 157,9 e 25,1 | Navegação, folhas e troca de tela. É o padrão. |
  | ágil | 0,50 s e 0,15 | 157,9 e 21,4 | Hover, seleção e abas |
  | elástica | 0,50 s e 0,30 | 157,9 e 17,6 | Só depois de um gesto com velocidade, como arrastar e soltar |
  | toque | 0,16 s e 0 | 1542 e 78,5 | Pressionar, com escala 0,96 |
  | soltar | 0,40 s e 0,20 | 246,7 e 25,1 | Volta do toque |
  | aproximação | 0,32 s e 0,12 | 385,5 e 34,6 | Hover por proximidade. Só com mouse. |

- **Interface fluida, em seis regras:**
  1. **Responde na hora:** o movimento começa no mesmo quadro do toque.
  2. **Pode ser interrompida:** mudar de ideia redireciona em vez de travar.
  3. **Segue o dedo 1:1** enquanto a pessoa arrasta.
  4. **Herda a velocidade:** ao soltar, a mola parte da velocidade do gesto.
  5. **Projeta a intenção:** um gesto rápido vai mais longe. A projeção é
     `(v / 1000) × r / (1 − r)`, com r = 0,99.
  6. **Limites elásticos:** na borda, o elemento resiste, com elástico de
     coeficiente 0,55.
- **Pressionar e soltar.** Ao pressionar, o elemento afunda para escala 0,96
  com o preset toque e volta com o soltar. É o retorno imediato, com mouse ou
  com o dedo.
- **Hover e ponteiro, como o ponteiro do iPad.** O hover usa o preset ágil e
  só existe com mouse (`@media (hover: hover) and (pointer: fine)`); no toque,
  o retorno é o pressionar.
  - **Destaque:** um fundo translúcido aparece atrás de elementos pequenos sem
    fundo, como botões de barra.
  - **Elevação:** elementos pequenos opacos sobem, com escala, sombra e brilho.
  - **Hover:** para elementos grandes, como cartões, com uma mudança leve de
    tom, sombra ou escala.
  - **Magnetismo:** o alvo atrai o ponteiro. Na web o cursor não se move; o
    equivalente é uma área de acerto maior que o desenho.
- **Hover por proximidade (efeito Dock).** Os itens crescem conforme o cursor
  se aproxima. Um `pointermove` no contêiner mede a distância de cada item ao
  ponteiro e a transforma em escala por uma curva gaussiana, suavizada com o
  preset aproximação. Meça as posições uma vez, não a cada quadro. Só com
  mouse.
- **Prefira animar `transform` e `opacity`.** Largura e altura só quando a
  escala deformaria a forma, como uma cápsula de seleção que muda de tamanho,
  e só em elemento pequeno. O raio de um desfoque, nunca.
- **Na web, com React e Motion:** `type: "spring"` com `stiffness`, `damping` e
  `mass: 1`, nunca `visualDuration` e `bounce` em algo interativo. Seleção que
  desliza entre itens: `layoutId` dentro de um `LayoutGroup` por barra.
  Transição simples de cor ou opacidade: CSS `linear()` gerado da mola.
- **Reduzir movimento.** Com `prefers-reduced-motion` (no Motion,
  `MotionConfig reducedMotion="user"`), elasticidade 0 e no máximo 0,25 s. O
  elástico some, mas o retorno de toque e de hover continua, mais curto.

---

## Checklist rápido

**Começando um projeto:** entender o problema → referências (levar e não levar) → formato com o porquê, aprovado → **decidir a expressão** (par tipográfico, estratégia
de cor, motivo geométrico, escala, motion) → tokens → primitivos → compor
páginas → documentar regras.

**Fechando uma mudança:** medir/verificar no preview → `build`+`lint` limpos →
commit claro → atualizar a doc se virou regra. Tela nova ou redesenho passam antes pela conferência do `SKILL.md`; o aval é do designer.
