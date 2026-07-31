// Some todos os números (reduce)
// Retorne um com os pares (filter)
// Retorne um array com o dobro dos valores (map)

/*const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];
const total = numeros.reduce(function(acumulador, valor, indice, array){
    acumulador += valor;
    console.log(acumulador, valor)
    return acumulador;
},[]);
console.log(total)

const pares = numeros.reduce(function(acumulador, valor){
    if(valor % 2 === 0) acumulador.push(valor);
    return acumulador
     

},[]);
console.log(pares)

const dobro = numeros.reduce(function(acumulador, valor){
     acumulador.push(valor * 2);
    return acumulador
     

},[]);
console.log(dobro)
*/


const pessoas = [
    {nome: 'Luiz', idade: 86},
    {nome: 'Claudio', idade: 43},
    {nome: 'Fernando', idade: 12},
    {nome: 'Marcos', idade: 32},
    {nome: 'Ana', idade: 67},
    {nome: 'Maria', idade: 23},
];

const maisVelha = pessoas.reduce(function(acumulador, valor){
    if(acumulador.idade > valor.idade) return acumulador
},)

console.log(maisVelha)
