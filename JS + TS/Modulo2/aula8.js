//Factory function (Fução Fabrica)
//Cosntructor function (função construtora)

/*function criaPessoa(nome, sobrenome){
    return{
        nome, sobrenome,
        fala(assunto){
            return `${nome} está ${assunto}.`
        },
        peso: 70,
        altura: 1.76,
        get imc(){
            const indice = this.peso / (this.altura **2);
            return indice.toFixed(2)
        }
    };
}

const p1 = criaPessoa('luiz', 'ricarsdo')
const p2 = criaPessoa('Maria', 'Joaquina')
console.log(p1.fala('está bem pesada'))
console.log(p1.nome, p2.sobrenome, p1.peso, p1.altura)
console.log(p2.nome,p1.sobrenome ,p1.peso, p1.altura)
console.log(p1.imc)*/

function nomesUsuario(nome,cargo){
    return{
        nome: nome,
        cargo: cargo,
        saudar(){
            console.log(`Olá meu amigo ${this.nome} que trabalha no ${this.cargo}`)
        }
    }
    
}

const user1 = nomesUsuario('Carol', 'FullStack');
const user2 = nomesUsuario('Fernando', 'BackEnd');

user1.saudar();


function meuSalario(salario){
    let saldo = salario

    return{
        verSaldo(){return saldo},
        depositar(valor) {saldo += valor}
    }
}

const salario = meuSalario(100)
console.log(salario.depositar(100))
console.log(salario.saldo)
console.log(salario.verSaldo())

