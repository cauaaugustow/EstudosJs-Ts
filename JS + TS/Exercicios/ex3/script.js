const numero = Number(prompt('Digite um numero: '));
const numeroTitulo = document.getElementById('numero-titulo');
const numeroInteiro = document.getElementById('inteiro');
const raizQuadrada = document.getElementById('raiz');
const notAnumber = document.getElementById('nan')
const paraBaixo = document.getElementById('para-baixo')
const paraCima = document.getElementById('para-cima')
const numeroDecimal = document.getElementById('decimais')

numeroTitulo.innerHTML = numero;

raizQuadrada.innerHTML = `<h2> A raiz quadrada: ${numero ** 0,5}`;
numeroInteiro.innerHTML = `<h2> ${numero} é inteiro ${Number.isInteger(numero)}`;
notAnumber.innerHTML = `<h2> ${numero} é NaN ${Number.isNaN(numero)}`;
paraBaixo.innerHTML = `<h2> Arredondado para cima: ${Math.ceil(numero)}`;
paraCima.innerHTML = `<h2> Arredondado para baixo: ${Math.floor(numero)}`;
numeroDecimal.innerHTML = `<h2> Com duas casas decimais ${numero.toFixed(2)}`;



