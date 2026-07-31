// Bobre os números


/*const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27];
const numerosEmDobro = numeros.map((valor) =>{
    return valor * 2;
})*/


const pessoas = [
    {nome: 'Luiz', idade: 86},
    {nome: 'Claudio', idade: 43},
    {nome: 'Fernando', idade: 12},
    {nome: 'Marcos', idade: 32},
    {nome: 'Ana', idade: 67},
    {nome: 'Maria', idade: 23},
];

const nomeDaPessoa = pessoas.map(obj => obj.nome);
console.log(nomeDaPessoa);

const idades = pessoas.map(obj => ({idade: obj.idade}))
console.log(idades)

const comIds = pessoas.map((obj,indice) => {obj.id = indice 
    return obj;
} )
console.log(comIds)