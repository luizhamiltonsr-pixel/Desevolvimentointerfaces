## Portfólio pessoal

Portfólio de TI de **Luiz Hamilton** com os projetos feitos na disciplina de Desenvolvimento de Interface (ADS, CEUB). A mesma página foi construída de duas formas, para comparar um framework com as tecnologias nativas do navegador.

| Arquivo | Como foi feito |
|---|---|
| [Portfolio_TI_Bootstrap_Vue.html](./Portfolio_TI_Bootstrap_Vue.html) | Bootstrap para a grade e Vue para a busca e os filtros |
| [Portfolio_TI_HTML_CSS_JS.html](./Portfolio_TI_HTML_CSS_JS.html) | HTML5, CSS Grid e JavaScript puro |

As duas versões têm o mesmo visual, os mesmos sete projetos e as mesmas funções: busca por palavra-chave, filtro por categoria, contagem de resultados e botão para limpar os filtros. A busca ignora acentos e letras maiúsculas.

### Como abrir

1. Baixe ou clone o repositório.
2. Abra um dos arquivos `.html` no navegador.

A versão Bootstrap + Vue precisa de internet para carregar as bibliotecas. A versão nativa funciona offline.

### Quem faz o quê

| Responsabilidade | Bootstrap + Vue | Tecnologias nativas |
|---|---|---|
| Estrutura | HTML define o cabeçalho, os filtros e a área de projetos. | HTML define os mesmos elementos e já contém os cartões. |
| Layout | Classes `row-cols-*` do Bootstrap organizam os cartões. | CSS Grid com `@media` organiza os cartões. |
| Interação | Vue liga os campos ao estado com `v-model` e recalcula a lista. | JavaScript escuta eventos e esconde cartões com `hidden`. |

As duas usam uma coluna abaixo de 768 px, duas a partir de 768 px e três a partir de 992 px.

### Testes

| Ação | Resultado esperado | Bootstrap + Vue | Nativo |
|---|---|---|---|
| Abrir a página | 7 projetos | _preencher_ | 7 projetos |
| Buscar `javascript` | 5 projetos | _preencher_ | 5 projetos |
| Buscar `pagina` (sem acento) | 2 projetos | _preencher_ | 2 projetos |
| Buscar `javascript` e selecionar Páginas | Nenhum projeto | _preencher_ | Nenhum projeto |
| Buscar `media` e selecionar Aplicações | 2 projetos | _preencher_ | 2 projetos |
| Clicar em Limpar filtros | Busca vazia, categoria Todas e 7 projetos | _preencher_ | Igual ao esperado |
| Largura de 360 / 800 / 1.024 px | 1 / 2 / 3 colunas | _preencher_ | 1 / 2 / 3 colunas |

### Fechamento

**1. Qual trecho organiza três cartões por linha em telas largas?**

- Bootstrap + Vue: a classe `row-cols-lg-3` no `div#lista`.
- Nativo: a regra `@media (min-width: 992px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }`.

**2. Se o usuário mudar de categoria, o que provoca a atualização?**

- Bootstrap + Vue: o `v-model` muda o **estado** `categoria`. A propriedade computada `projetosVisiveis` é recalculada e o `v-for` redesenha os cartões.
- Nativo: o **evento** `change` do `select` chama `atualizarProjetos()`, que percorre os cartões no **DOM**, altera o `hidden` de cada um e atualiza a contagem com `textContent`.

### Autor

Desenvolvido por Luiz Hamilton.
