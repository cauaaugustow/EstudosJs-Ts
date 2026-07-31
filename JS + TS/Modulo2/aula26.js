//Produto -> aumento, desconto
// Camiseta = cor, caneca = material

function Produto(nome, preco){
    this.nome = nome
    this.preco = preco
}


Produto.prototype.aumento = function(quantia){
    this.preco += quantia;
}
Produto.prototype.aumento = function(quantia){
    this.preco -= quantia
}

function Camiseta(nome, preco, cor){
    Produto.call(this, nome, preco);
    this.cor = cor
}

Camiseta.prototype = Object.create(Produto.prototype);
Camiseta.prototype.constructor = Camiseta;

Camiseta.prototype.aumento = function(percentual){
    this.preco = this.preco - (this.preco * (percentual / 100))
};

function Caneca(nome, preco, material, estoque){
    Produto.call(this, nome, preco)
    this.material = material
    this.estoque = estoque

    Object.defineProperty(this, 'estoque', {
        enumerable: true,
        configurable: true,
        get: function(valor){
            return estoque
        },

        set: function(valor){
            if(typeof valor != 'number')return
            estoque = valor;
        }
    })

}

Caneca.prototype = Object.create(Produto.prototype)
Caneca.prototype.constructor = Caneca;



const caneca = new Caneca('Girafa',32, 'jabulani');
const produto = new Produto('Gen', 111, 'Preta');
const camiseta = new Camiseta('Regata', 7.5, 'Preta', 6);
caneca.estoque = 100;

console.log(caneca.estoque)
console.log(caneca)
console.log(camiseta)
console.log(produto)