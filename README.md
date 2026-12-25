# Alva Pratas

**Seu brilho, do seu jeito.**

Vitrine fictícia de joias em Prata 925 desenvolvida para portfólio. O projeto demonstra uma jornada de compra em português, da descoberta de uma peça até a simulação de um pedido.

## Recursos

- Página inicial com quatro categorias e destaques por disponibilidade.
- Catálogo com filtro por URL e ordenação por relevância, nome ou preço.
- Oito páginas de detalhe geradas pelo mesmo HTML, com uma foto por modelo e controle de quantidade.
- Sacola persistente com limites de estoque, subtotal e resumo simulado.
- Apresentação da marca e formulário de contato com validação local.

## Tecnologias e estrutura

HTML semântico, CSS responsivo, JavaScript com módulos ES e localStorage. A aplicação dispensa compilação, frameworks e dependências de execução.

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Página inicial |
| `pages/` | Catálogo, produto, sacola, sobre e contato |
| `assets/css/` | Estilos globais e específicos |
| `assets/js/` | Interface, sacola, simulações e dados em `data/products.js` |
| `assets/images/` | Fotos WebP e identidade SVG utilizadas na aplicação |
| `docs/DECISIONS.md` | Decisões e critérios de publicação |

## Execução local

Abra a raiz do projeto no VS Code e inicie o Live Server pelo `index.html`. Use o endereço HTTP indicado pela extensão. Para testar com Python 3 instalado, execute na raiz:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [a página inicial](http://127.0.0.1:8000/). O uso de HTTP permite carregar os módulos ES. Abrir o HTML diretamente pelo sistema de arquivos pode bloquear esses módulos.

## Limitações e imagens

Use dados fictícios. Não há autenticação, backend, pagamento, frete ou envio de dados. A sacola armazena somente identificadores e quantidades no navegador. O módulo `whatsapp.js` mostra um resumo local e não abre canais externos.

As fotografias da coleção e da marca foram geradas por IA e ilustram produtos fictícios. Logo e favicon foram adaptados em SVG a partir da identidade aprovada. Preços, estoques e descrições são demonstrativos.

## Publicação futura no GitHub Pages

1. Após autorização, preparar uma pasta limpa com `index.html`, `LICENSE`, `pages/`, `assets/css/`, `assets/js/` e somente as imagens finais listadas em [DECISIONS.md](docs/DECISIONS.md).
2. Conferir a pasta sob um prefixo de URL, incluindo acesso direto a `pages/produto.html?id=anel-prata-002`. Verificar imagens, navegação e sacola.
3. Usar essa pasta como artefato do Pages por GitHub Actions ou como conteúdo de uma fonte de publicação dedicada. Selecionar a fonte correspondente em Settings → Pages. Não servir a raiz de trabalho com os originais.
4. Validar o endereço resultante e os links internos. A publicação do site e a visibilidade do repositório são decisões separadas.

Os originais foram arquivados fora da árvore de trabalho e continuam recuperáveis no commit inicial. Para uma entrega pública sem histórico desses arquivos, usar uma cópia limpa autorizada em destino separado.

## Licença

[MIT](LICENSE).
