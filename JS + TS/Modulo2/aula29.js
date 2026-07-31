const pessoas = [
    {id: 3, nome: 'Maria'},
    {id: 2, nome: 'Marcos'},
    {id: 1, nome: 'Joao'},
];



/*for(const pessoa of pessoas){
    const {id} = pessoa
    novasPessoas[id] = {...pessoa};
}

console.log(novasPessoas)*/
const novasPessoas = new Map();
for(const pessoa of pessoas){
    const {id} = pessoa
    novasPessoas.set(id, {...pessoa});
}

console.log(novasPessoas.get(2))