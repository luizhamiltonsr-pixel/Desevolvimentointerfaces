// Elementos da página
const nome = document.querySelector('#nome');
const nota1 = document.querySelector('#nota1');
const nota2 = document.querySelector('#nota2');
const nota3 = document.querySelector('#nota3');
const botao = document.querySelector('#calcular');
const resultado = document.querySelector('#resultado');

// Lógica
function calcularMedia(a, b, c) {
  return (a + b + c) / 3;
}

function classificar(media) {
  if (media >= 7) return 'Aprovado';
  if (media >= 5) return 'Recuperação';
  return 'Reprovado';
}

// Interface
botao.addEventListener('click', () => {
  const estudante = nome.value.trim();
  const campos = [nota1, nota2, nota3];

  // badInput: o navegador recebeu algo que não é um número
  if (campos.some(campo => campo.validity.badInput)) {
    resultado.textContent = 'Use notas entre 0 e 10.';
    return;
  }

  if (!estudante || campos.some(campo => campo.value === '')) {
    resultado.textContent = 'Preencha todos os campos.';
    return;
  }

  const valores = campos.map(campo => Number(campo.value));
  const invalida = valores.some(nota =>
    Number.isNaN(nota) || nota < 0 || nota > 10
  );

  if (invalida) {
    resultado.textContent = 'Use notas entre 0 e 10.';
    return;
  }

  const media = calcularMedia(...valores);
  const situacao = classificar(media);

  // Duas casas, sem arredondar para cima: 6,966... aparece como 6.96
  const exibida = (Math.floor(media * 100 + 1e-9) / 100).toFixed(2);

  resultado.textContent =
    `${estudante}: média ${exibida}. Situação: ${situacao}.`;
});
