// [3, 0, 1, 5, 0, 8, 0] 
// [3,1,5,8,0,0,0]

/*let numeros = [3, 0, 1, 5, 0, 8, 0];
function moveZeros(numeros) {
    let contarZero = 0;
    let novlista = [];
    for(i= 0; i < numeros[i].length; i++){

        if(numeros[i] !== 0){
            novlista.push(numeros[i]);
        } else{
            contarZero++;
        }   
    }
    for(i=0; i < contarZero; i++ ){
        novlista.push(0);
    }

    return novlista;

}

console.log(moveZeros(numeros));*/

/*let numeros = [3, 0, 1, 5, 0, 8, 0];

function numeroDireita(numeros){
    let novlista = [];
    let conZeros = 0;
    for(i=0; i < numeros.length; i++){
        if(numeros[i] !== 0){
            novlista.push(numeros[i]);
        } else{
            conZeros++;
        }
    }
    for(i=0; i < conZeros; i++){
        novlista.push(0);
    }
    return novlista;

}

console.log(numeroDireita(numeros))*/

let numeros = [3, 0, 1, 5, 0, 8, 0];
function moverZeros(numeros){
    for(i=0; i < numeros.length; i++){
        /*console.log(numeros.length)*/
        console.log(numeros[i])
        if(numeros[i] == 0){
            numeros.splice(i,1);
            numeros.push(0)
            
        }

    }

    return numeros

}

console.log(moverZeros(numeros));

