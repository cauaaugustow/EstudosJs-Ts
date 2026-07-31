/**
 * Aula 10 - JavaScript: Operações Aritméticas e Precedência
 * Operadores Aritméticos:
 * + (Adição): Soma dois valores. Exemplo: 5 + 3 resulta em 8.
 * - (Subtração): Subtrai o primeiro valor pelo segundo. Exemplo: 5 - 3 resulta em 2.
 * * (Multiplicação): Multiplica os dois valores. Exemplo: 5 * 3 resulta em 15.
 * / (Divisão): Divide o primeiro valor pelo segundo. Exemplo: 10 / 2 resulta em 5.
 * % (Resto da Divisão): Retorna o resto da divisão entre os dois valores. Exemplo: 10 % 3 resulta em 1.
 * ** (Exponenciação): Eleva o primeiro valor à potência do segundo. Exemplo: 2 ** 3 resulta em 8.
 * Precedência dos Operadores:
 * A ordem de avaliação dos operadores é determinada pela precedência. Os operadores com maior precedência são avaliados primeiro. A ordem de precedência é a seguinte:
 * 1. Parenteses
 * 2. Potência (**)
 * 3. Multiplicação e Divisão (/ e *)
 * 4. Adição e Subtração (+ e -)
 * Exemplo de Precedência:
 * const resultado = 2 + 3 * 4; 
 * Neste exemplo, a multiplicação é avaliada primeiro, resultando em 2 + 12, e o resultado final é 14.
 * Para alterar a ordem de avaliação, podemos usar parênteses:
 * const resultado = (2 + 3) * 4; 
 * Neste caso, a adição é avaliada primeiro, resultando em 5 * 4, e o resultado final é 20.
 */

console.log("Aula 10 - Operações Aritméticas e Precedência");

const num1 = 10;
const num2 = 5;
const num3 = 2;

const soma = num1 + num2; // 10 + 5 = 15
const subtracao = num1 - num2; // 10 - 5 = 5
const multiplicacao = num1 * num2; // 10 * 5 = 50
const divisao = num1 / num2; // 10 / 5 = 2
const resto = num1 % num2; // 10 % 5 = 0
const exponenciacao = num1 ** num3; // 10 ** 2 = 100

console.log(`Soma: ${soma}`);
console.log(`Subtracao: ${subtracao}`);
console.log(`Multiplicacao: ${multiplicacao}`);
console.log(`Divisao: ${divisao}`);
console.log(`Resto: ${resto}`);
console.log(`Exponenciacao: ${exponenciacao}`);

const resultado1 = num1 + num2 * num3; // 10 + (5 * 2) = 10 + 10 = 20
const resultado2 = (num1 + num2) * num3; // (10 + 5) * 2 = 15 * 2 = 30

console.log(`Resultado sem parênteses: ${resultado1}`);
console.log(`Resultado com parênteses: ${resultado2}`);

let contador = 0;
contador++; // Incrementa o contador em 1 (contador = contador + 1)
console.log(`Contador após incremento: ${contador}`);

let contador1 = 1;
contador1--;// Decrementa o contador em 1 (contador1 = contador1 - 1)
console.log(`Contador após decremento: ${contador1}`);

let contador2 = 10;
contador2 += 5; // contador2 = contador2 + 5
console.log(`Contador após incremento composto: ${contador2}`);

let contador3 = 10;
contador3 -= 5; // contador3 = contador3 - 5
console.log(`Contador após decremento composto: ${contador3}`);

let contador4 = 10;
contador4 *= 2; // contador4 = contador4 * 2
console.log(`Contador após multiplicação composta: ${contador4}`);

let contador5 = 10;
contador5 /= 2; // contador5 = contador5 / 2
console.log(`Contador após divisão composta: ${contador5}`);