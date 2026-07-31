// IEEE 754-2008

let num1 = 0.7; //number
let num2 = 0.1; //number

num1 += num2; //0.7 + 0.1 = 0.8
num1 += num2; //0.8 + 0.1 = 0.9
num1 += num2; //0.9 + 0.1 = 1.0

num1 = num1.toFixed(2); //arredonda o número para 2 casas decimais, mas retorna uma string
console.log("Aula 14 - Exercício 1");
console.log(num1.toString(2));
console.log(num1.toFixed(2));
console.log(Number.isInteger(num1));
console.log(Number.isNaN(temp));
//let temp = num1 * '5';
//console.log(temp);

console.log(num1);
