# Registro de testes: Calculadora de Média

Testes executados no Chromium (automatizados com Playwright) em 03/12/2026.

| # | Caso | Entrada (nome; notas) | Esperado | Obtido | Status |
|---|------|-----------------------|----------|--------|--------|
| 1 | Campos vazios | vazio | Mensagem de preenchimento | Preencha todos os campos. | Passou |
| 2 | Nota fora do intervalo | Ana; 11, 7, 8 | Mensagem de nota inválida | Use notas entre 0 e 10. | Passou |
| 3 | Limite da recuperação | Ana; 5, 5, 5 | Média 5, Recuperação | Ana: média 5.00. Situação: Recuperação. | Passou |
| 4 | Limite da aprovação | Ana; 7, 7, 7 | Média 7, Aprovado | Ana: média 7.00. Situação: Aprovado. | Passou |
| 5 | Média abaixo de 5 | Ana; 3, 4, 2 | Média 3, Reprovado | Ana: média 3.00. Situação: Reprovado. | Passou |
