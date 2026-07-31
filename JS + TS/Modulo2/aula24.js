


//Construtora -> molde (classes)
const Pessoa = (nome, sobrenome) =>{
    this.nome = nome
    this.sobrenome = sobrenome
    this.nomeCompleto = () => 'Original ',this.nome + '' + this.sobrenome;
}

Pessoa.prototype.nomeCompleto = function(){
    return this.nome + ' ' + this.sobrenome;
}

//Instancia
const pessoa1 = new Pessoa('luiz', 'O.');
const pessoa2 = new Pessoa('Maria', 'A.');

console.dir(pessoa1);
console.dir(pessoa2);