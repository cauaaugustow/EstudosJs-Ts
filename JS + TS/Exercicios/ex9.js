/*function recebeNumero(numero){
    if(numero % 3 === 0){
        return 'fizz'
    } else if(numero % 5 === 0){
        return 'buzz'
    } else if(numero % 5 === 0 && numero % 3 === 0){
        return 'FizzBuzz'
    } else if(numero % 5 >= 1 && numero % 3 >= 1){
        return numero
    }
}*/

function recebeNumero(numero){
    if (typeof numero !== 'number') return numero;
    if (numero % 3 === 0 && numero % 5 === 0) return 'FizBuzz';
    if (numero % 3 === 0) return 'Fizz';    
    if (numero % 5 === 0) return 'Buzz';
    if(numero % 3 >= 1 && numero % 5 >= 1) return numero;

}



console.log(recebeNumero(1))