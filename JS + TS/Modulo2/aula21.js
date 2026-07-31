// defineProperty -> Getter e Setters

function Produto(nome, preco, estoque){
    this.nome = nome;
    this.preco = preco;

    Object.defineProperty(this, 'estoque', {
        enumerable: true, //mostra a chave
        value: estoque,
        writable: true, //pode altera
        configurable: true //configuravel
    })

    Object.defineProperties(this, {
        nome: {
            enumerable: true, //mostra a chave
            value: nome,
            writable: true, //pode altera
            configurable: true
        },
        preco: {
            enumerable: true, //mostra a chave
            value: nome,
            writable: true, //pode altera
            configurable: true
        },
    });
}

const p1 = new Produto('Camiseta', 20, 3);
p1.estoque = 500000;
console.log(Object.keys(p1))
console.log(p1)