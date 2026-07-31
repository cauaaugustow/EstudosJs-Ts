// Filter, map, reduce
// Filter: Sempre vai retornar um Array, com a mesma quantodade de elementos ou menos


const pessoas = [
    {nome: 'Luiz', idade: 86},
    {nome: 'Claudio', idade: 43},
    {nome: 'Fernando', idade: 12},
    {nome: 'Marcos', idade: 32},
    {nome: 'Ana', idade: 67},
    {nome: 'Maria', idade: 23},
];

const nomesFiltrados = pessoas.filter((obj)=>{
    return obj.nome.length >= 5;
});
console.log(nomesFiltrados)

const idadeFiltrados = pessoas.filter((obj)=>{
    return obj.idade >= 50
})
console.log(idadeFiltrados)

const aFiltrados = pessoas.filter((obj)=>{
    return obj.nome.toLocaleLowerCase(). endsWith('a')
})

console.log(aFiltrados)