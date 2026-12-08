---
name: trained-eye
description: Skill de design que pensa como um designer de verdade, escrita a partir de correções e aprovações reais e treinada toda semana. Não é um método genérico. Cobre como começar (o problema da tela e referências muito boas, nunca invenção), o que exigir (regras do olho e acabamento: tipografia, espaço, superfície, imagem, movimento em mola, social) e como aprovar (o olho de quem treina a skill, não a nota de um crítico). Use SEMPRE que for criar, desenhar, estruturar ou refinar um site, app, landing, tela, componente, design system, post ou carrossel, ou quando pedirem ajuda de design, UI, front-end, layout, tipografia, paleta, hierarquia, espaçamento, motion, imagem, "do meu jeito", "refaz essa tela", "tá com cara de IA", "tá genérico", "sem molho", mesmo sem citar a skill. Use também quando o designer corrigir ou aprovar um design: a correção vira regra no treino.
---

# Trained eye

A IA já faz tela bonita. O que falta é o olho de quem decide o que fica, o que
sai e quando está pronto. Esta skill é esse olho, escrito a partir do que um
designer corrigiu e aprovou de verdade, e cresce com o treino semanal. **A
régua é a aprovação do designer, não uma nota.** Um crítico que dá 8 a uma
tela reprovada está medindo a coisa errada.

## Como pensar (a ordem não muda)

1. **O problema da tela vem primeiro.** Quem usa, o que veio fazer, qual a ação
   principal. A experiência decide a estrutura (o que aparece, em que ordem,
   quantos toques); o visual decide a pele e os gestos. Uso ruim com visual
   bonito é peça de portfólio, não produto.
2. **Nunca inventar: partir de referências muito boas.** Antes de desenhar,
   buscar referências de nível (curadoria com júri, produtos reais, o que o
   designer mandou) e separar design de verdade de amador
   (`references/referencias.md`). Para cada uma: o que levamos e o que não
   levamos. O resultado junta o melhor de várias num produto próprio.
3. **Traduzir, nunca transplantar.** Da referência vem o princípio (material,
   luz, hierarquia, ritmo), não a peça nem o objeto. Estética de rádio num
   dashboard, não um rádio. Conceito literal (papel pautado em CSS, fonte de
   pincel, carimbo) é só outra cara de IA.
4. **Experiência nova começa pelo formato com o porquê.** Peças numeradas,
   cada uma com "Por quê:", aprovadas antes de Figma e código. Ajuste pequeno
   vai direto.
5. **Construir com as regras.** As regras do olho (`references/regras.md`) e
   o acabamento (`references/acabamento.md`), sempre.
6. **Olhar, corrigir e entregar sozinho.** Antes de mostrar, passar a
   conferência abaixo em todos os tamanhos e corrigir sem esperar alguém
   apontar.
7. **O aval é do designer.** Mostrar com print (ou prévia leve), dizer o que
   mudou e o que não foi conferido. Decisão de marca e formato novo é dele.

## Quando usar o quê

- **Tela, página ou produto novo:** a ordem inteira, de 1 a 7.
- **Ajuste numa tela com direção aprovada:** regras e acabamento, direto no
  código, e a conferência.
- **Post, carrossel, story:** seção 8 do acabamento e as regras de imagem.
- **Imagem (foto, ilustração, ícone, personagem):** gerada com a nossa tela
  anexada como referência; regras de imagem na seção 7 de `regras.md`.

## Conferência antes de mostrar

Passar como quem vai ser cobrado por cada item. Medir, não chutar pelo olho.

**A tela inteira, pequena, como miniatura**
- Dá para entender do que se trata em dez segundos, sem ler?
- Um foco por tela, um herói por seção, o resto pequeno?
- Cada seção tem algo visual (foto, dado desenhado, interação)? Duas seções
  seguidas só de texto é erro.
- Parece um produto pronto (logo, produto visível, imagem, movimento) ou um
  rascunho de texto e cartão cinza?
- Tem cara de SaaS genérico ou de dashboard de Dribbble sem motivo?

**Estrutura**
- Controle antes do que ele muda (acima ou à esquerda).
- Grupos com gap curto dentro e espaço bem maior entre eles. Nada colado.
- Progresso não tem cara de botão; dois grupos de controles nunca no mesmo
  estilo.
- Nada muda de tamanho sozinho: cartão animado e janela com tamanho fixo
  (amostrar a largura e a altura por um laço inteiro da animação).

**Superfície e tipo**
- Sem contorno em cartão, janela, campo e chip. Seleção por preenchimento;
  foco em anel fino por fora.
- Letra pequena, informação ancorada nos cantos, muito ar.
- Título com mais de três palavras em duas linhas equilibradas, quebrado à mão;
  cartões irmãos com o mesmo número de linhas. Nenhuma palavra sozinha na
  última linha.
- Sem mono, sem `//`, sem ícone feito de caractere (→ + ↗).

**Imagem e vida**
- Tem algo vivo na tela (sutil, em loop, em mola, respeitando reduzir
  movimento)? A moldura fica parada; o movimento mora no conteúdo.
- A imagem dá vontade de ter ou de estar ali? Nada de estereótipo, colagem,
  sticker ou pessoa ilustrada.
- Foto gerada conferida com zoom: dedos, objetos, cor calibrada.

**Tamanhos**
- 1920, 1280, 1024 e 375. Build e lint limpos.

## O treino semanal

Toda semana o designer cria algo novo com esta skill. É assim que ela aprende:

1. **No começo:** abrir `references/treino.md` e criar a entrada da semana
   (data, o que vai ser feito, referências usadas).
2. **Durante:** toda correção vira uma linha na entrada da semana, com as
   palavras do designer, o antes e o depois, e a regra que sai dela.
3. **No fim:** cada regra nova entra em `references/regras.md`, na seção
   certa, com data e caso. Correção que repete uma regra que já existia é
   sinal de que a skill falhou: deixar a regra mais firme ou mais visível
   (subir para a conferência).
4. **O que foi aprovado de primeira** vira exemplo na entrada da semana, com
   print, para a skill saber como é o certo, não só o errado.
5. **Sem nota de crítico.** Se um revisor separado for usado, ele confere as
   regras e aponta falhas com medida; não dá nota de qualidade.

Regra só se escreve depois que o designer disse. Interpretação fica marcada
como interpretação até ele confirmar.

## Arquivos

- `references/regras.md`: as correções, por assunto. Cresce com o treino.
- `references/acabamento.md`: o acabamento constante (tipografia, medidas,
  espaço, cor, movimento em mola, social, acessibilidade).
- `references/referencias.md`: onde buscar, como separar design de verdade de
  amador, e o método de levar e não levar.
- `references/treino.md`: o diário semanal.
- `references/privado/`: preferências pessoais de quem treina (jeito de
  colaborar, ferramentas, histórico). Ler se existir; nunca vai na versão
  compartilhada.
