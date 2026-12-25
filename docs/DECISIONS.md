# Decisões de implementação da Alva Pratas

## Identidade e apresentação

Mantivemos a estrutura de seis páginas, tipografia serifada nos títulos e paleta de bege, carvão e off-white. O cabeçalho usa marca horizontal vetorial. O rodapé clareia o mesmo SVG por CSS. O favicon contém apenas o símbolo.

O banner preserva sua proporção natural porque o texto faz parte da foto. Uma única âncora atende à chamada e à área do banner. A fotografia institucional conserva a proporção vertical em todas as larguras. A regra global de hidden garante a ocultação de ofertas sem conteúdo e de elementos inativos da sacola.

## Catálogo

Os caminhos são relativos ao módulo de dados via import.meta.url. Isso permite servir o site na raiz ou em um subdiretório. Os destaques priorizam uma peça disponível por categoria e completam até quatro quando possível. Cada galeria reutiliza apenas a foto do próprio produto.

### Imagens públicas permitidas

Caminhos relativos a `assets/images/`. A lista é fechada para evitar exposição de arquivos de referência.

| Uso | Arquivo |
| --- | --- |
| Marca | `brand/alva-pratas.svg` |
| Ícone | `brand/favicon.svg` |
| Banner | `hero/colecao-alva.webp` |
| Anéis | `categories/aneis.webp` |
| Colares | `categories/colares.webp` |
| Brincos e brinco-prata-002 | `categories/brincos.webp` |
| Pulseiras | `categories/pulseiras.webp` |
| colar-prata-001 | `products/colar-cruz.webp` |
| colar-prata-002 | `products/colar-pingente.webp` |
| brinco-prata-001 | `products/argolas-huggie.webp` |
| pulseira-prata-001 | `products/pulseira-cubana.webp` |
| pulseira-prata-002 | `products/pulseira-minimalista.webp` |
| anel-prata-001 | `products/anel-elos.webp` |
| anel-prata-002 | `products/anel-solitario.webp` |
| Sobre | `brand/alva-pratas-institucional.webp` |

As fotos preservam as dimensões de origem. A compressão WebP mantém detalhes das pedras e texturas. Os PNGs originais, o WebP anterior de anéis, os materiais de entrada e as capturas de homologação ficam fora do artefato de publicação.

## Sacola e privacidade

A chave `alva-pratas-cart` separa os itens desta demonstração de outras aplicações no mesmo domínio. Os preços e estoques vêm do catálogo. Itens desconhecidos são descartados e as quantidades são limitadas ao estoque. A chave genérica anterior não é importada nem apagada.

Não há coleta de contatos, pedidos externos ou promoções ativas. Formulário e checkout apresentam confirmações locais. Links sem destino implementado foram removidos.

## Homologação

Validar em 1920 × 1080, 1366 × 768, 1024 × 768, 768 × 960, 390 × 844 e 320 × 640. Comparar scrollWidth e clientWidth do documento para excluir a barra vertical. Conferir foco por teclado, categorias, ordenação, URLs inválidas, limite de estoque, persistência, remoção do último item e simulações. Repetir no artefato publicado após autorização.
