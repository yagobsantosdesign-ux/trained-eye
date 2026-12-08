# Trained eye

Uma skill de design para o Claude Code, escrita a partir das correções reais
de um designer. Ela não é um método genérico: é um olho treinado, e fica
melhor a cada semana em que você usa e corrige.

A IA já faz tela bonita. O que falta é saber o que fica, o que sai e quando
está pronto. Esta skill faz o Claude:

- **começar pelo problema da tela,** não pelo visual;
- **partir de referências muito boas** e separar design de verdade de amador,
  anotando o que levar e o que não levar de cada uma;
- **seguir regras concretas:** sem contorno em cartão, letra pequena com muito
  ar, título em duas linhas equilibradas, nada que muda de tamanho sozinho,
  algo vivo na tela, imagem no lugar de texto, movimento em mola;
- **conferir tudo sozinho antes de te mostrar,** em todos os tamanhos;
- **aprender com você:** cada correção sua vira regra.

A régua é a sua aprovação, não a nota de um crítico automático.

## O que tem dentro

- `SKILL.md`: como pensar, a conferência antes de mostrar e o treino semanal.
- `references/regras.md`: as regras do olho, por assunto (experiência, texto,
  superfície, tipografia, estabilidade, movimento, imagem, jeito de trabalhar).
- `references/acabamento.md`: o acabamento constante (tipografia, medidas na
  grade de 8, espaço, cor, molas com os números, posts e carrosséis,
  acessibilidade).
- `references/referencias.md`: onde buscar referências e como filtrar.
- `references/treino.md`: o diário do seu treino.

## Instalar

**Com git.** No Mac ou Linux:

```
git clone https://github.com/yagobsantosdesign-ux/trained-eye ~/.claude/skills/trained-eye
```

No Windows (PowerShell):

```
git clone https://github.com/yagobsantosdesign-ux/trained-eye "$env:USERPROFILE\.claude\skills\trained-eye"
```

**Sem git.** Clique em **Code → Download ZIP**, descompacte e **renomeie a
pasta para `trained-eye`** (o GitHub entrega como `trained-eye-main`). Depois
coloque a pasta em:

- **Windows:** `C:\Users\<seu usuário>\.claude\skills\`
- **Mac e Linux:** `~/.claude/skills/`

Fica assim: `.claude/skills/trained-eye/SKILL.md`. Abra uma conversa nova no
Claude Code e pronto.

## Usar

Peça normalmente:

- "Desenha a tela inicial do meu app de treino."
- "Essa tela tá com cara de IA, refaz."
- "Monta a landing desse produto."

## Treinar com o seu olho

Toda semana, crie algo novo com a skill e corrija o que não ficou bom. O
Claude anota cada correção em `references/treino.md`, com o antes e o depois,
e transforma em regra em `references/regras.md`. Correção que repete uma regra
que já existe vira sinal de que a regra precisa ficar mais firme.

Preferências só suas (o jeito de trabalhar com você, as ferramentas que você
usa) podem ir numa pasta `references/privado/`, que a skill lê se existir.

## Licença

MIT.
