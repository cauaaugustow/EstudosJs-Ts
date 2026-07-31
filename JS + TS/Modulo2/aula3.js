// return
// Retorna um valor
// Termina a função

function soma(a,b){
    return a + b;
}

function soma2(a,b){
    console.log(a,b);
}

soma2( 5 + 2 ) // isso não é o retorno da função, e sim para saber o que a função está fazendo

function criaPessoa(nome, sobrenome){
    return{nome, sobrenome};
}

const p1 = criaPessoa('Luiz', 'Otavio');
const p2 = {
    nome: 'João',
    sobrenome: 'Oliveira'
}

console.log(p1)
console.log(p2)