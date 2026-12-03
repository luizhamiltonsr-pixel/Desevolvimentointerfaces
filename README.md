# Desenvolvimento de Interface: Módulo JavaScript

Repositório com as atividades práticas da disciplina Desenvolvimento de Interface.

- **Estudante:** Luiz Hamilton
- **Curso:** Análise e Desenvolvimento de Sistemas (CEUB)
- **Disciplina:** Desenvolvimento de Interface, Turma B
- **Professora:** Kadidja Valéria

## Sobre o projeto

O objetivo é construir interfaces web interativas usando HTML para a estrutura, CSS para a apresentação e JavaScript para o comportamento.

## Aula 01: Introdução, variáveis e operadores

### Conteúdos

- Papel do HTML, CSS e JavaScript
- Variáveis com `let` e `const`
- Tipos de dados: String, Number, Boolean, Undefined e Null
- Operadores aritméticos, de atribuição, de comparação e lógicos
- Uso de `console.log()` e `typeof`

### Atividades

- **Cadastro simples de usuário:** armazena e exibe dados no console.
- **Calculadora de operações:** soma, subtração, multiplicação e divisão, com bloqueio de divisão por zero.
- **Calculadora de média:** média de três notas, com validação de campos vazios e de notas entre 0 e 10.

## Aula 02: Entrada de dados, DOM e condicionais

### Conteúdos

- Localização de elementos com `getElementById()`
- Leitura de campos com `.value` e conversão com `Number()`
- Eventos de clique com `addEventListener()`
- Estruturas condicionais `if`, `else if` e `else`
- Operadores lógicos e validação de entradas

### Atividades

- **Verificador de idade:** valida a idade e informa se a pessoa é maior ou menor de idade.
- **Calculadora de média e situação:** média igual ou superior a 6 resulta em Aprovado; abaixo disso, Recuperação.
- **Exercícios de fixação:** par ou ímpar, desconto, acesso, saudação no DOM, classificação de temperatura e desafio de validação.

## Aula 03: DOM, eventos e projeto integrador

### Conteúdos

- Seleção de elementos com `querySelector()`
- Alteração de texto com `textContent`
- Eventos de clique
- Validação com `some()` e `Number.isNaN()`
- Organização do código em funções
- Testes e documentação

### Projeto: calculadora de média

A aplicação recebe o nome do estudante e três notas, valida os dados, calcula a média e mostra a situação na própria página.

| Média | Situação |
|---|---|
| 7 ou mais | Aprovado |
| De 5 até menos de 7 | Recuperação |
| Menos de 5 | Reprovado |

Os testes do projeto são registrados no arquivo `registro-de-testes.md`.

## Estrutura do repositório

```text
.
├── aula01-javascript/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── aula02-javascript/
│   ├── index.html
│   └── script.js
├── laboratorio-media/
│   ├── index.html
│   └── script.js
├── aula03-calculadora-media/
│   ├── index.html
│   ├── estilo.css
│   ├── script.js
│   └── registro-de-testes.md
└── README.md
```

## Tecnologias e ferramentas

- HTML5
- CSS3
- JavaScript
- Git e GitHub
- Visual Studio Code

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta da atividade desejada.
3. Abra o arquivo `index.html` no navegador ou use o Live Server.
4. Para acompanhar mensagens e erros, pressione F12 e acesse a aba Console.

## Aprendizados

Nestas aulas, o foco foi evoluir dos fundamentos da linguagem até uma aplicação que recebe dados, valida, calcula e responde ao usuário.
