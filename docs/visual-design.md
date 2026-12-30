# Direção visual e desempenho

A página alterna entre inglês e português. O conteúdo fica em `data/` e a ordem das seções em `app/page.tsx`.

## Identidade

- A assinatura combina a arte de Rayssa com Instrument Serif. Tektur identifica áreas técnicas, Inter é usada para leitura e DM Mono para detalhes.
- A escala compacta vem dos tamanhos de títulos, do cabeçalho e do espaçamento entre as seções. O zoom do navegador permanece livre.
- A arte das mãos se integra ao fundo com uma máscara e linhas de extensão. Verifique a transição nas duas bordas ao mudar a proporção da capa.
- Cada projeto apresenta uma simulação. Os dados são ilustrativos.

## Interação

- Em Skills, o título e os anéis acompanham as categorias com posicionamento sticky. A rolagem pertence à página inteira.
- O clique ou toque produz um efeito monocromático localizado. O efeito ignora ativações por teclado e a preferência por movimento reduzido o desativa.
- A animação dos anéis usa o tempo transcorrido entre quadros e pausa fora da área visível. As fontes locais usam WOFF2.

## Verificação antes de publicar

1. Execute `npm run lint` e `npm run build`.
2. Confira a capa e Skills em tela estreita, em orientação horizontal e no desktop. Verifique se há rolagem horizontal.
3. Alterne o idioma, percorra o menu com Tab, feche com Escape e confira o retorno do foco.
4. Teste o controle de animações e a preferência de movimento reduzido do sistema.
5. Abra os projetos e verifique os links de contato.
