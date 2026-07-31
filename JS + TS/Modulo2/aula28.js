function Conta(agencia, conta, saldo) {
    this.agencia = agencia;
    this.conta = conta;
    this.saldo = saldo;
}

Conta.prototype.sacar = function(valor){
    if(this.saldo < valor){
        console.log(`Saldo insuficiente: R$${this.saldo.toFixed(2)}`)
        return;
    }

    this.saldo -= valor
    this.verSaldo()
};
Conta.prototype.depositar = function(valor){
    this.saldo += valor;
    this.verSaldo();
};
Conta.prototype.verSaldo = function(){
    console.log(`Ag/c: ${this.agencia}/${this.conta}| Saldo: R$${this.saldo.toFixed(2)}`)
};


function ContaCorrente(agencia, conta, saldo, limite){
    Conta.call(this, agencia, conta, saldo);
    this.limite = limite;
}
ContaCorrente.prototype = Object.create(Conta.prototype);
ContaCorrente.constructor = ContaCorrente;
ContaCorrente.prototype.sacar = function(valor){
    if(valor > (this.saldo + this.limite)){
        console.log(`Saldo insuficiente: R$${this.saldo.toFixed(2)}`)
        return;
    }

    this.saldo -= valor
    this.verSaldo()
};

function ContaPolpança(agencia, conta, saldo){
    Conta.call(this, agencia, conta, saldo);
}
ContaPolpança.prototype = Object.create(Conta.prototype);
ContaPolpança.constructor = ContaPolpança;

const contaCorrente = new ContaCorrente(11,22,0,100);
contaCorrente.depositar(10)
contaCorrente.sacar(110)
contaCorrente.sacar(1)

console.log()

const cp = new ContaPolpança(12,33,0)
cp.depositar(10)
cp.sacar(110)
cp.sacar(1)




