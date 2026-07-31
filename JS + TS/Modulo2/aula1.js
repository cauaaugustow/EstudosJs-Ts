// Declaração de Função (Function hoisting)
falaOi()
function falaOi(){
    console.log('Oi');
}

//First-class objects (Objetos de primeira classe)
// A função pode ser tradata em JS como dados

const souUmdado = function(){// Uma constante recebe uma função como dado
    console.log('Sou um dado.');
};

souUmdado();
//function expression
function executarFuncao(funcao){
    console.log('Vou executar o dado abaixo:')
    funcao();
}

executarFuncao(souUmdado);

//Arrow function

const funcaoArrow = () =>{
    console.log('Sou uma Arrow Function');
}
funcaoArrow();

//Dentro de um objeto

const obj = {
    falar(){
        console.log('Estou falando...')
    }
};

obj.falar();