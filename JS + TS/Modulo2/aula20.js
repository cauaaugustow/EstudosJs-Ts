/*const pessoa1 = new Object();
pessoa1.nome = 'Luiz';
pessoa1.sobrenome= 'Otavio';
pessoa1.idade = 2;
pessoa1.falarNome = function(){
    console.log(`${this.nome} está falando seu nome.`);
};

pessoa1.getDataNascimento = function(){
    const dataAtual = new Date();
    return dataAtual.getFullYear() - this.idade;
};*/


// Factory Functions / Cosntructor Functions/ Classes
function Pessoa(nome,sobrenome){
    this.nome = nome;
    this.sobrenome = sobrenome
}
const p1 = new Pessoa('Luiz', 'Otavio');
console.log(p1)

const p2 = {};// new cria um novo objeto {} <- this -> this
p2.nome = 'luiz';