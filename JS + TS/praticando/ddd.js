function media(n1, n2){
    const resultado = (n1 + n2)/2
    return resultado
}

console.log(media(34, 45))


function validarAcesso(usuario,senha){
    return usuario === 'Admin' && senha === 123;

}

console.log(validarAcesso('Admin', 123))

function buscarMaiorNumero() {
    const numeros = [1, 43, 23, 654, 23, 54, 12, 65];
    let maior = numeros[0]; 

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i]; 
        }
    }

    return maior; 
}

console.log(buscarMaiorNumero()); 