
const lista = ['Jonas','Caio', 'Cleber', 'Maria']
//  variavel    condição      incremento
for(let i = 0; i < lista.length; i++ ){
    console.log(lista[i]);
}


for (let i = 0; i <=10; i++){
    const par = i % 2 === 0;
    console.log(i, par) // checando se o numero é par ou impar
}
for (let i = 0; i <=10; i++){
    const par = i % 2 === 0 ? 'par' :  'impar';
    console.log(i, par) 
}


/*for (let i = 1; i < 11; i++){
    for(let j = 1; i < 10; i++){
        let media = i + j;
        console.log(`A soma dos numero é ${media} `)
    }
}*/