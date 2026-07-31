

function maiorNumero(n1 ,n2,){
   
    
    if(n1> n2){
        console.log(`${n1} é o maior numero`)
    } else if(n1 < n2){
        console.log(`${n2} é o maior numero`)
    } else{
        console.log('Os numero são iguais')
    }
    
}

maiorNumero(23,25);

function max(x,y){
    if(x > y){
        return x
    }
    return y
}

console.log(max(23,45))

function uau(z,f){
    return z > f ? z : f
}

console.log(uau(2,3))