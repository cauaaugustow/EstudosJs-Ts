// ...rest, ...spread

//const numero = [1000,2000,3000,4000,5000,6000,7000,8000,9000];
//const [um, , três, , cinco , , sete] = numero;
//console.log(um, três,cinco,sete);
//console.log(resto);

const numeros = [
//     0       1       2
//   0 1 2   0 1 2   0 1 2
    [1,2,3],[4,5,6],[7,8,9]
];

const [,[,,seis]] = numeros
console.log(seis)
console.log(numeros);