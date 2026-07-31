function returnFuncao(){
    const nome = ' luiz'
    return function (){ //função anonima
        return nome
    }
}


const funcao = returnFuncao();
console.log(funcao);