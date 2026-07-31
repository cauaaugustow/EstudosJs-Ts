// new object -> Object.prototype
function Produto(nome,preco){
    this.nome = nome;
    this.preco = preco;
}

Produto.prototype.desconto = function(percentual){
    this.preco = this.preco - (this.preco * (percentual / 100));
}

Produto.prototype.aumento = function(percentual){
    this.preco = this.preco - (this.preco * (percentual / 100));
}

const p1 = new Produto('Camiseta', 50);
const p2 = {
    nome: 'caneca',
    preco: 15
}
const p3 = Object.create(Produto.prototype,{
    tamanho: {
        writable: true,
        configurable: true,
        enumerable: true,
        value: 132
    },
    tamanho2: {
        writable: true,
        configurable: true,
        enumerable: true,
        value: 432
    },
});

Object.setPrototypeOf(p2, Produto.prototype);
p2.aumento(10);
console.log(p1);
console.log(p2);
console.log(p3);