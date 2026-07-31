let num1 = 9.9349;
let num6 = 10;
let num2 = Math.floor(num1); // arredonda para baixo
let num3 = Math.ceil(num1); // arredonda para cima
let num4 = Math.round(num1); // arredonda para o número mais próximo
let num5 = Math.random(); // gera um número aleatório entre 0 e 1
const aleatorio = Math.round(Math.random() * (10 - 5) + 5);


console.log("Aula 15 - Exercício 1");
console.log(`Número original: ${num1}`);
console.log(`Arredondado para baixo: ${num2}`);
console.log(`Arredondado para cima: ${num3}`);
console.log(`Arredondado para o mais próximo: ${num4}`);
console.log(`Número aleatório entre 0 e 1: ${num5}`);
console.log(Math.max(1,2,3,4,5,6,-32,-34,23224));
console.log(Math.min(1,2,3,4,5,6,-32,-34,23224,));
console.log(Math.pow(2, 10)); // não é nescessario usar
console.log(2 ** 10);
console.log(num6 ** 0.5)
console.log(100 / 0);
console.log(aleatorio);