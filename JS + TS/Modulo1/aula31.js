const pessoa = {
    nome: 'Cauã',
    sobrenome: 'Augusto',
    idade: 21,
    endereco:{
        rua: 'Severino Massa',
        numero: 131
    }
};

// Atribuição via desestruturação
const { endereco: {rua, numero}, endereco} = pessoa;
console.log(rua, numero, endereco);