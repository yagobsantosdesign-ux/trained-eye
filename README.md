# Design com conceito

Uma skill para o Claude Code parar de fazer tela com cara de IA.

![Claude sozinho (nota 3) contra Claude com a skill (nota 8)](exemplos/sobra/antes-depois.jpg)

Sem ela, o Claude entrega o painel de sempre: card arredondado, gradiente
suave, saldo grande, barra de abas. Com ela, ele precisa achar uma ideia de
verdade antes de desenhar, mostrar três direções, renderizar no tamanho do
iPhone e passar por um crítico separado antes de te mostrar.

No exemplo acima, o mesmo app foi feito duas vezes e um crítico deu nota sem
saber qual era qual: **3 sem a skill, 8 com ela**.

## O que precisa

- **Claude Code**, no terminal, no app ou na extensão do editor.
- **Node 22 ou mais novo** (para o script de render). Confira com `node -v`.
- **Google Chrome ou Microsoft Edge** instalado. O script abre o navegador
  escondido só para tirar o print.

## Instalar

**Com git (mais fácil).** No Mac ou Linux:

```
git clone https://github.com/yagobsantosdesign-ux/design-com-conceito ~/.claude/skills/design-com-conceito
```

No Windows (PowerShell):

```
git clone https://github.com/yagobsantosdesign-ux/design-com-conceito "$env:USERPROFILE\.claude\skills\design-com-conceito"
```

**Sem git.** Clique em **Code → Download ZIP**, descompacte e **renomeie a
pasta para `design-com-conceito`** (o GitHub entrega como
`design-com-conceito-main`). Depois coloque a pasta em:

- **Windows:** `C:\Users\<seu usuário>\.claude\skills\`
- **Mac e Linux:** `~/.claude/skills/`

Fica assim: `.claude/skills/design-com-conceito/SKILL.md`. Abra uma conversa
nova no Claude Code e pronto.

## Usar

Peça normalmente, por exemplo:

- "Desenha a tela inicial do meu app de treino."
- "Essa tela tá com cara de IA, refaz."
- "Faz o antes e depois desse app com a skill de design com conceito."

O Claude vai seguir o processo sozinho:
1. briefing e lista do que a tela precisa mostrar;
2. seis conceitos, três escolhidos;
3. nível e expressão (fantasia ou tradução sóbria);
4. as três direções lado a lado, para você escolher;
5. a tela escolhida, construída;
6. o render no tamanho real;
7. duas notas do crítico, experiência (a tela resolve o problema do jeito mais fácil) e interface (sem cara de IA), e mais uma passada até as duas chegarem a 8.

Você escolhe a direção. O resto ele faz.

![As três direções do teste: caderneta de fiado, marcador de combustível e cartaz de feira](exemplos/sobra/tres-direcoes.jpg)

## O que tem aqui

- `SKILL.md`: o processo que o Claude segue.
- `critico.md`: a instrução do crítico, com os sinais de experiência ruim e de cara de IA.
- `scripts/render.mjs`: tira o print da tela no tamanho do iPhone.
- `scripts/lado-a-lado.html`: monta as direções lado a lado numa imagem só.
- `exemplos/sobra/`: o primeiro teste, com o antes e depois e as três direções.

## De onde veio

O método (conceito, três direções, render e crítica) é inspirado no que o
Tobi (@tobiadonadon_) publicou no X sobre a skill dele. Esta versão foi
escrita do zero por mim e pelo Claude: roda no Windows, tem o crítico às cegas
e as regras que o primeiro teste ensinou.

Licença MIT: use, mude e compartilhe à vontade.

Yago Bispo · [yagobispo.com](https://yagobispo.com)
