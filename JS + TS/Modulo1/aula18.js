
const nome = 'Maria Fernanda'
const nome2 = 'Cauã'
function saudacao(nome){
    return `bom dia ${nome} e ${nome2}`;
}

console.log(saudacao(nome))

function soma(x,y){ //Área protegida, a variavel return não poderá ser execultada
    const resultado = x + y
    return resultado //tudo que esta abaixo de return, não será execultado
}

console.log(soma(2, 2));

const raiz = n => n ** 0.5; //ArrowFunction

console.log(raiz(9));
console.log(raiz(42))
console.log(raiz(25))

