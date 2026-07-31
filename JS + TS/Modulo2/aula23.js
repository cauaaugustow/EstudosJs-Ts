//Object.keys (retorna as chaves)
//Object.freeze (congela o objeto)
//Object.defineProperties (define varias propriedades)
//Object.defineProperty (define uma unica propriedade)
//Object.assign(des,any, copia o objeto)
//Object.getOwnPropertyDescriptor(o, 'prop', vai pegar as propriedades)



const produto = {nome: 'caneca', preco: 1.32, material: 'porcelana'};
Object.defineProperty(produto, 'nome',{
    writable: false,
    configurable:false,
    value: 'MASKANSJNAS'
})
for(let valor of Object.entries(produto)){
    console.log(valor[0], valor[1])
}
console.log(Object.getOwnPropertyDescriptor(produto,'nome'));
produto.nome = 'Ola meu fi';
delete produto.preco;
console.log(produto);
console.log(Object.values(produto))