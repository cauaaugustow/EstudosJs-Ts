const integrantes = [
    {nome: 'João', numero: 2},
    {nome: 'Lucas', numero: 4},
    {nome: 'Felipe', numero: 2},
    {nome: 'Vini', numero: 3},
    {nome: 'Marcos', numero: 1}
]
const aleatorio = Math.round(Math.random() * (4 - 1) + 1);
let acertos = 0;


//pecorre a lista de integrantes e os numeros
for(let i = 0; i < integrantes.length; i++){
    console.log(`O integrante ${integrantes[i].nome} escolheu o numero ${integrantes[i].numero}`)

    if(integrantes[i].numero === aleatorio){
        acertos++;
    }
}

console.log(`O chá é o numero ${aleatorio}`)
console.log(`${acertos}`)


