const nome = "Maria"; // String
const nome1 =  'Silva'; // String
const nome2= `Silva`; // String
const num1 = 34; // Number
const num2 = 7.0; // Number

let nomeAluno; // Undefined = Não aponta para local nenhum na memoria
const sobrenomeAluno = null; // Null = Não aponta para local nenhum na memoria, mas é intencionalmente vazio

// undefined e null são tipos de dados primitivos e não são a mesma coisa, embora ambos representem a ausência de valor. Undefined é 
// o valor padrão para variáveis que foram declaradas mas 
// não inicializadas, enquanto null é um valor atribuído intencionalmente para indicar que uma variável não tem valor.

const boolean = true; // Boolean (logico)
const boolean2 = false; // Boolean (logico)

console.log("Aula 9 - Tipos de Dados");

console.log(typeof num1); // number
console.log(typeof nome); // string
console.log(typeof nome1); // string
console.log(typeof nome2 + num1);    
console.log( nome + num1); 
console.log( num1 + num2 - nome1); // NaN (Not a Number) - resultado de uma operação matemática inválida envolvendo strings e números