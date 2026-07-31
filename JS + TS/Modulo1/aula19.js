
/*function criaPessoa (nome, sobrenome, idade){
    return{
        nome,
        sobrenome,
        idade
    };
}


const pessoa1 = criaPessoa('Luiz', 'Otavio', 25); // Argumento que será passado para o parámentro inicial
const pessoa2 = criaPessoa('Ruan', 'Marrom', 34); // Argumento que será passado para o parámentro inicial
const pessoa3 = criaPessoa('Maria', 'Fernanda', 15); // Argumento que será passado para o parámentro inicial
const pessoa4 = criaPessoa('Carlos', 'Flavio', 53); // Argumento que será passado para o parámentro inicial
const pessoa5 = criaPessoa('Junin', 'Otavio', 12); // Argumento que será passado para o parámentro inicial
console.log(pessoa1.nome, pessoa2.nome)*/





const pessoa12 = {
    nome: 'Cauã',
    sobrenome: "Augusto",
    idade: 21,

    fala() {
        console.log(`O nome dele é ${this.nome} ${this.sobrenome} e a idade atual dele é ${this.idade}.`);
    },

    incrementaIdade(){
        this.idade++;
    }
};

pessoa12.fala();
pessoa12.incrementaIdade();
pessoa12.fala();
pessoa12.incrementaIdade();
pessoa12.fala();
pessoa12.incrementaIdade();
pessoa12.fala();


