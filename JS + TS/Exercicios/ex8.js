function ePaisagem(largura,altura){
    if(largura >= 1900 && altura <= 1440 ){
         return true
    }
    return false
}

console.log(ePaisagem(1900,1560))

function paisagem(l,a){
    return l > a;
}

console.log(paisagem(1080,800))