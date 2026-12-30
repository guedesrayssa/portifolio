# Direção visual e interações

Paleta exclusivamente monocromática: preto `#101010`, preto profundo `#090909`,
cinza `#242424`, prata `#bdbdbd` e papel `#e6e6e6`. A fonte original Cinzel
Decorative aparece no nome e nos títulos; Cinzel nas inscrições e Inter na leitura.
Cormorant Garamond fica nos subtítulos e legendas. Todas usam arquivos locais.

## Composição

- Abertura com tipografia estável e o movimento ASCII exato da gravação enviada.
  O trecho foi recortado, dessaturado, removido do áudio e comprimido para cerca
  de 416 KB. A reprodução pausa fora da tela e com movimento reduzido.
- A tela inicial curta mostra uma flor geométrica de sete pétalas em SVG e sai
  por CSS, sem esperar o carregamento completo da página.
- Retrato com moldura retangular fina, prata escurecida e passe-partout preto.
- Cabeçalho com marca, quatro destinos, contato e controles de idioma e efeitos.
- Fundamentos mantém as colunas clássicas, com títulos e itens estáveis no hover.
  A citação e o manifesto foram retirados, assim como o bloco isolado de máximas.
- O símbolo original da coluna foi destacado. Caveiras, louros, órbita, livro
  e correspondência voltaram à navegação, seções e rodapé, como ornamentos estáticos.
- Experiência prioriza empresa, função, período e entregas. Claro e Student Job
  foram removidos dos dados em português e inglês.
- O texto do perfil e a terceira coluna de habilidades destacam engenharia de
  software, agentes de IA, aprendizado de máquina e dados, com base no perfil
  público do LinkedIn.

## Livro de projetos

A estante de biblioteca aparece no título e na capa. As folhas têm orientação
vertical, inclusive no desktop: a demonstração ocupa a parte superior e o texto
fica abaixo. O livro é centralizado e sua largura acompanha a altura disponível.
Em 1280 × 800, cada página mede aproximadamente 479 × 581 px; a demonstração
ocupa cerca de 307 px de altura. Um índice lateral permite abrir diretamente
qualquer obra no desktop. Os resumos visíveis apresentam o propósito; o link de
código e detalhes abre a documentação completa.

A posição de rolagem nativa controla a abertura e a virada. A folha é uma cadeia
articulada de 22 segmentos em perspectiva CSS, com curvatura e sombra contínuas.
Os segmentos recortam cópias visuais do próprio conteúdo HTML/SVG, temporariamente
inertes e fora da árvore de acessibilidade. Não dependem de imagem, vídeo ou canvas.
A cópia é refeita quando muda a página, o idioma ou a dimensão do livro.

A animação funciona em painéis menores e no celular. A restrição anterior de
1000 × 720 foi retirada. Em movimento reduzido, efeitos desativados ou janelas
muito baixas (menos de 560 px), o livro oferece uma sequência legível de páginas.
As setas e, no desktop, o índice lateral permanecem como alternativas à roda,
ao trackpad e à rolagem por toque.

## Desempenho

- As fontes Cormorant foram reduzidas a subconjuntos WOFF2 de aproximadamente
  24 KB cada, preservando acentos de português e inglês.
- As revelações de rolagem usam IntersectionObserver e CSS. Framer Motion foi
  retirado do pacote, já que não havia outros usos da biblioteca.
- Os três campos de partículas em canvas saíram das seções. A animação ASCII é
  o único movimento contínuo da abertura e pausa quando sai da tela.

## Morcego

O ponto indica a posição real do cursor. O morcego persegue esse ponto com
aproximação amortecida e bate as asas somente enquanto se desloca. Ao chegar,
a animação de voo e o requestAnimationFrame param. Cliques continuam emitindo
pequenas revoadas de um pool limitado de 48 elementos. Movimento reduzido e o
controle de efeitos suspendem o acompanhamento e as revoadas.

## Pesquisa e fontes

- [MicroKit](https://microkit.co/): microinterações com resposta clara.
- [Lucas Michel](https://m4ichel.github.io/): demonstrações que explicam projetos.
- [Maria Clara Oliveira](https://mariaclaraoliveira.vercel.app/): interação como
  narrativa pessoal; o piano não foi reproduzido.
- [Codrops](https://github.com/codrops/TextCharacterAnimations): estudos de ritmo
  e entradas tipográficas.
- Bibliotecas pesquisadas: [Motion](https://motion.dev/docs/react),
  [GSAP](https://gsap.com/docs/v3/), [Anime.js](https://animejs.com/documentation/),
  [Rive](https://rive.app/docs/runtimes/react/react) e [Three.js](https://threejs.org/docs/).
  A implementação usa React, SVG, CSS 3D e Web Animations API. A abertura também
  usa a gravação enviada pela autora. Nenhuma nova biblioteca foi adicionada.

As cenas foram fundamentadas nos READMEs:
[View Show](https://github.com/guedesrayssa/viewshow-ai-observability/blob/main/README.md),
[PANorama](https://github.com/guedesrayssa/panorama-credit-optimization/blob/main/README.md),
[FireOFF](https://github.com/guedesrayssa/fire-off/blob/main/README.md) e
[Data SPYce](https://github.com/guedesrayssa/data-spyce/blob/main/README.md).
São simulações ilustrativas, com estados que podem ser explorados pelo visitante.

## Verificação

Executar lint, TypeScript e build. No navegador, conferir rolagem com roda real,
curvatura intermediária, navegação pelas quatro folhas, retorno, controles das
simulações, acompanhamento e repouso do morcego, troca de idioma, menu e Escape.
Conferir 1280 × 800, 980 × 700, 390 × 844 e 320 × 640, além de movimento reduzido.

Verificação realizada: build estático, TypeScript e lint aprovados. A roda do
mouse abriu o livro e produziu uma curvatura intermediária com 22 articulações;
as quatro páginas foram acessadas. A animação permaneceu ativa em 980 × 700 e
390 × 844, sem corte do conteúdo. Também foi conferido 320 × 640, sem excesso
horizontal. O morcego mudou de voo para repouso ao alcançar o ponto; o título
de Fundamentos não mudou de posição no hover. Movimento reduzido, controle de
efeitos, fechamento do menu por Escape e os três registros de experiência foram
conferidos na versão de produção, sem erros de console ou hidratação.
