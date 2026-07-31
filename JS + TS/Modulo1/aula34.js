const nome = ['luiz', 'otavio', 'João'];

// For clássico - Geralmente com interáveis (array ou string)
// For in - Retorna o índice ou chave (string, array ou objetos)
// For of - Retorna o valor em si (interaveis, arrays ou strings)


for (let i in nome){ // Vantagem: ele te retorna o índice
    console.log(nome[i]);
}

console.log('--------------------------')

for (let valor of nome){ // Vantagem: ele te retorna o valor
    console.log(valor);
}

console.log('--------------------------')

for(let i = 0; i < nome.length; i++ ){
    console.log(nome[i])
}

console.log('--------------------------')

nome.forEach(function(valor, indice, array){
    console.log(valor, indice, array)
})