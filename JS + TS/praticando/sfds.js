/*const carrinho = [
    { produto: "Camiseta", preco: 50 },
    { produto: "Calça Jeans", preco: 120 },
    { produto: "Meias", preco: 15 }
];

let valor = 0


for(let i = 0; i < carrinho.length; i++){
    if(carrinho[i].preco < 100 ){
        valor+= 10
    }
    valor += carrinho[i].preco
}

console.log(valor)
*/

/*const historico = [
    { titulo: "Batman", assistido: true },
    { titulo: "Duna", assistido: false },
    { titulo: "Aranhaverso", assistido: true },
    { titulo: "Matrix", assistido: false }
];

const listaVazia = []

for(let i = 0; i < historico.length; i++){
    if(historico[i].assistido === false){
        listaVazia.push(historico[i])
    }
}

console.log(listaVazia)
*/


let palavras = 'gato'
let palavraInvertida = palavras.split('').reverse().join('')

console.log(palavraInvertida)


const fizzBuzz = () =>{
    for(let i = 1; i < 102; i++){
        if(i % 3 === 0 && i % 5 === 0) console.log('FizzBuzz');
        if(i % 3 === 0) console.log('Fizz');
        if(i % 5 === 0) console.log('Buzz');
        if(i % 3 >= 1 && i % 5 >= 1) console.log(i)
    }    
}

fizzBuzz()




