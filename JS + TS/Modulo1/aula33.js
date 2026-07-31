// fi=or in -> lê os índices ou chaves do objeto

const pessoa = {
    nome: 'Cauã',
    sobrenome: 'Otavio',
    idade: 34,
}

for (let chave in pessoa){
    console.log(chave, pessoa[chave])
}





//                0        1        2        3
/*const frutas = ["maçã", "banana", "uva", "morango"];

for (let i = 0; i < frutas.length; i++){
    console.log(frutas[i])
}


for(let i in frutas){
    console.log()
}*/