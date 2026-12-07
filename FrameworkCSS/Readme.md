## Unidade 6 — Calculadora de média com Bootstrap e Vue

Calculadora que recebe duas notas de 0 a 10 e mostra a média e a situação.

| Responsabilidade | Ferramenta | Como |
|---|---|---|
| Aparência | Bootstrap | `form-control`, `form-label` e `btn btn-primary` |
| Layout | Bootstrap | `col-12 col-md-6`: um campo por linha no celular e dois lado a lado a partir de 768 px |
| Estado e eventos | Vue | `v-model.number` guarda as notas e `@submit.prevent` calcula sem recarregar a página |

| Média | Situação |
|---:|---|
| Maior ou igual a 7 | Aprovado |
| Menor que 7 | Em recuperação |

A página precisa de internet para carregar o Bootstrap e o Vue.
