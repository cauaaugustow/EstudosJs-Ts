/*
Primitivos (imutáveis) - string, number, boolean, undefined, null, symbol (ES2015)
Valores copiados
Referência (mutável) - array, object, functions- passados por referências
*/
//          01234

/*
console.log(`Aula 20 - Exercício 1`)
let a = [1,2,3];
let b = [...a];
let c = b;
console.log(a,b);


a.push(4);
console.log(a, b);

b.pop();
console.log(b,a)

a.push('Luiz');
console.log(a, c);
*/

const a ={
    nome: 'Luiza',
    sobrenome: 'Otavio'
};

const b = {...a};

a.nome ='Joloa';
console.log(b);
