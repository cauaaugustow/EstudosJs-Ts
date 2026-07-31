
const nome = "Maria"; // String
const sobrenome = "Silva"; // String
const idade = 34; // Number
const peso = 70; // Number
const altura = 1.70; // Number
const cidade = "João Pessoa";
let imc;
let anoNascimento

imc = peso / (altura * altura);

anoNascimento = 2026 - idade;

console.log("Aula 8 - Exercício 1");

console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso}kg e tem uma altura de ${altura}m `);
console.log(`${nome} tem uma massa corparal de ${imc}`);
console.log(`E nasceu na cidade de ${cidade} no ano de ${anoNascimento}`);