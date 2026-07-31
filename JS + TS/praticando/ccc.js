/*const valorEprestimos = 10000;
const numeroParcelas = 37;
const salario = 100;
const media = valorEprestimos / numeroParcelas;

if(media > salario * 0.3){
    console.log('Emprestimo negado');
} else if(numeroParcelas > 36){
    let valorJuros = salario *  0.1;
    let valorTotal = salario + valorJuros;
    console.log(`Emprestimo aprovado, juros de R$ ${valorJuros} e o total com juros R$ ${valorTotal}`);
} else{
    console.log('EMPRESTIMO NEGADO, NUMERO DE PARCELAS BAIXO!!')
}*/


/*const velocidadeCarro = 300;
const limiteVia = 80;

if(velocidadeCarro <= limiteVia){
    console.log('Sem Multa');
} else if(velocidadeCarro > limiteVia * 1.5){
    console.log('Multa Gravissima');
} else if(velocidadeCarro > limiteVia * 1.2 && velocidadeCarro < limiteVia * 1.5){
    console.log('Multa Grave')
} else{
    console.log('Multa Leve');
}*/

/*const salarioBruto = 2900;

if(salarioBruto > 3752){
    let salarioLiquido = salarioBruto * 0.775;
    console.log(`${salarioLiquido}`);    
} else if(salarioBruto > 2827 && salarioBruto < 3752){
    let salarioLiquido = salarioBruto * 0.85;
    console.log(`${salarioLiquido}`)
} else if(salarioBruto > 2112 && salarioBruto < 2826){
    let salarioLiquido = salarioBruto * 0.93;
    console.log(`${salarioLiquido}`)
} else{
    console.log('Isento de 0%')
}*/


/*const temperatura = 27;
const estaChovendo = false;

if(temperatura > 30 && !estaChovendo){
    console.log('Use uma bermuda');
}else if(temperatura > 30 && estaChovendo){
    console.log('Use uma camiseta leve e guarda-chuva');
} else if(temperatura > 15 && temperatura < 30){
    console.log('Use calça e camiseta');
} else if(temperatura < 15){
    console.log('Use casaco pesado');
}*/

/*const n = 5;

for (let i = 1; i <= n; i++){
    console.log('*' .repeat(i))
}*/


/*const ladoA = 40;
const ladoB = 20;
const ladoC = 30;

if(ladoA + ladoB > ladoC){
    if(ladoA ** 2 === ladoB ** 2  + ladoC ** 2){
        console.log('é um triangulo retangulo')
    } else{
        console.log('é um trinagulo normal')
    }
}else{
    console.log('Não é um triangulo')
}*/


/*const numero = 20;

for(let i = 1; i <= numero ; i++){
    if(i % 2 === 0){
        console.log(`O numero ${i} é par`)
    } 
    if(i === 10){
        console.log('Metade alcançada!')
    }
    if(i === 20){
        console.log('Fim do loop')
    }
}*/


/*const frutas = ["maçã", "banana", "uva", "morango"];

for(let i = 0; i < frutas.length; i>=0; i--){
    console.log(frutas[i]);
}*/

const carrinho = [
    { nome: "Teclado Mecânico", preco: 150 },
    { nome: "Mouse Gamer", preco: 80 },
    { nome: "Monitor 24'", preco: 900 },
    { nome: "Fone de Ouvido", preco: 50 },
    { nome: "Mousepad XL", preco: 40 }
];
const temFreteGratis = false;
let totalBruto = 0;
for(let i = 0; i < carrinho.length; i++){
    totalBruto += carrinho[i].preco;
}

if(totalBruto > 1000){
     descontoTotal = totalBruto * 1.1;
} else if(totalBruto > 500 && totalBruto < 1000){
     descontoTotal = totalBruto * 0.5;
} else{
    console.log('Sem desconto')
}

let valorfrete = temFreteGratis ? 0 : 20;


console.log(`R$ ${totalBruto}`)
console.log(`R$ ${descontoTotal}`)
console.log(`R$ ${valorfrete}`)
console.log(`R$ ${descontoTotal + valorfrete}`)



